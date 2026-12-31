package app

import (
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"regexp"
	"strings"
	"testing"
)

var hiddenSKRegexp = regexp.MustCompile(`name="sk"\s+value="([^"]*)"`)
var hiddenReturnRegexp = regexp.MustCompile(`name="return"\s+value="([^"]*)"`)

func extractHiddenSK(html string) (string, bool) {
	m := hiddenSKRegexp.FindStringSubmatch(html)
	if len(m) < 2 {
		return "", false
	}
	return m[1], true
}

func TestHandleLogin_RedirectIfAuthenticated(t *testing.T) {
	env := setupTest(t)
	defer env.close()

	loginInfo := env.login(t)

	t.Run("Redirect to /admin/edit if authenticated and no return path", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/login", nil)
		req.Header.Set("Cookie", loginInfo.Cookie)
		rec := httptest.NewRecorder()

		env.server.ServeHTTP(rec, req)

		if rec.Code != http.StatusFound {
			t.Errorf("expected status 302, got %d", rec.Code)
		}
		location := rec.Header().Get("Location")
		if location != "/admin/edit" {
			t.Errorf("expected redirect to /admin/edit, got %s", location)
		}
	})

	t.Run("Redirect to return path if authenticated", func(t *testing.T) {
		returnPath := "/admin/edit"
		req := httptest.NewRequest(http.MethodGet, fmt.Sprintf("/login?return=%s", returnPath), nil)
		req.Header.Set("Cookie", loginInfo.Cookie)
		rec := httptest.NewRecorder()

		env.server.ServeHTTP(rec, req)

		if rec.Code != http.StatusFound {
			t.Errorf("expected status 302, got %d", rec.Code)
		}
		location := rec.Header().Get("Location")
		if location != returnPath {
			t.Errorf("expected redirect to %s, got %s", returnPath, location)
		}
	})

	t.Run("Show login form if not authenticated", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/login", nil)
		rec := httptest.NewRecorder()

		env.server.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Errorf("expected status 200, got %d", rec.Code)
		}
	})
}

func TestHandleLogin_CSRFTokenConsistency(t *testing.T) {
	env := setupTest(t)
	defer env.close()

	t.Run("GET /login should embed the same sk as Set-Cookie", func(t *testing.T) {
		req := httptest.NewRequest(http.MethodGet, "/login", nil)
		rec := httptest.NewRecorder()
		env.server.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("expected status 200, got %d", rec.Code)
		}

		var cookieSK string
		for _, cookie := range rec.Result().Cookies() {
			if cookie.Name == CSRFCookieName {
				cookieSK = cookie.Value
				break
			}
		}
		if cookieSK == "" {
			t.Fatal("expected CSRF cookie sk to be set")
		}

		formSK, ok := extractHiddenSK(rec.Body.String())
		if !ok {
			t.Fatal("expected hidden sk field in login form")
		}
		if formSK != cookieSK {
			t.Fatalf("hidden sk mismatch: form=%q cookie=%q", formSK, cookieSK)
		}
	})

	t.Run("failed login should re-render form with non-empty sk", func(t *testing.T) {
		// 1) GET /login で CSRF Cookie を取得
		getReq := httptest.NewRequest(http.MethodGet, "/login", nil)
		getRec := httptest.NewRecorder()
		env.server.ServeHTTP(getRec, getReq)
		if getRec.Code != http.StatusOK {
			t.Fatalf("expected status 200, got %d", getRec.Code)
		}

		var cookieSK string
		var cookies []string
		for _, cookie := range getRec.Result().Cookies() {
			if cookie.Name == CSRFCookieName {
				cookieSK = cookie.Value
			}
			cookies = append(cookies, fmt.Sprintf("%s=%s", cookie.Name, cookie.Value))
		}
		if cookieSK == "" {
			t.Fatal("expected CSRF cookie sk to be set")
		}

		// 2) 認証失敗を起こす（CSRF は通す）
		payload := fmt.Sprintf("username=testuser&password=wrongpass&sk=%s", cookieSK)
		postReq := httptest.NewRequest(http.MethodPost, "/login", strings.NewReader(payload))
		postReq.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		postReq.Header.Set("Cookie", strings.Join(cookies, "; "))
		postRec := httptest.NewRecorder()
		env.server.ServeHTTP(postRec, postReq)

		if postRec.Code != http.StatusOK {
			t.Fatalf("expected status 200 on auth failure page, got %d: %s", postRec.Code, postRec.Body.String())
		}

		formSK, ok := extractHiddenSK(postRec.Body.String())
		if !ok {
			t.Fatal("expected hidden sk field in login form after auth failure")
		}
		if formSK != cookieSK {
			t.Fatalf("hidden sk mismatch after auth failure: form=%q cookie=%q", formSK, cookieSK)
		}
	})
}

func TestSanitizeReturnPath(t *testing.T) {
	cases := []struct {
		input string
		want  string
	}{
		{"/", "/"},
		{"/admin/", "/admin/"},
		{"/admin/edit?id=123", "/admin/edit?id=123"},
		{"/2026/01/08/1#top", "/2026/01/08/1#top"},
		{"", "/"},
		{"https://evil.example/", "/"},
		{"http://evil.example/a", "/"},
		{"//evil.example/", "/"},
		{"///evil.example", "/"},
		{`/\evil.example`, "/"},
		{"/%2f/evil.example", "/"},
		{"javascript:alert(1)", "/"},
		{"evil.example/foo", "/"},
		{"/\t/evil.example", "/"},
		{"/\r\nSet-Cookie: a=b", "/"},
	}

	for _, tc := range cases {
		got := sanitizeReturnPath(tc.input)
		if got != tc.want {
			t.Errorf("sanitizeReturnPath(%q) = %q, want %q", tc.input, got, tc.want)
		}
	}
}

func TestHandleLogin_OpenRedirectProtection(t *testing.T) {
	t.Run("Authenticated GET rejects external return URLs", func(t *testing.T) {
		env := setupTest(t)
		defer env.close()
		loginInfo := env.login(t)

		for _, rawReturn := range []string{"https://evil.example/", "//evil.example/"} {
			req := httptest.NewRequest(http.MethodGet, "/login?return="+url.QueryEscape(rawReturn), nil)
			req.Header.Set("Cookie", loginInfo.Cookie)
			rec := httptest.NewRecorder()
			env.server.ServeHTTP(rec, req)

			if rec.Code != http.StatusFound {
				t.Errorf("return=%q: want status 302, got %d", rawReturn, rec.Code)
			}
			if loc := rec.Header().Get("Location"); loc != "/admin/edit" {
				t.Errorf("return=%q: want redirect to /admin/edit, got %q", rawReturn, loc)
			}
		}
	})

	t.Run("Unauthenticated GET sanitizes hidden return input", func(t *testing.T) {
		env := setupTest(t)
		defer env.close()

		req := httptest.NewRequest(http.MethodGet, "/login?return="+url.QueryEscape("https://evil.example/"), nil)
		rec := httptest.NewRecorder()
		env.server.ServeHTTP(rec, req)

		if rec.Code != http.StatusOK {
			t.Fatalf("want status 200, got %d", rec.Code)
		}
		m := hiddenReturnRegexp.FindStringSubmatch(rec.Body.String())
		if len(m) < 2 {
			t.Fatal("expected hidden return field in login form")
		}
		if m[1] != "/" {
			t.Errorf("want sanitized hidden return value %q, got %q", "/", m[1])
		}
	})

	postLoginWithReturn := func(t *testing.T, returnVal string) *httptest.ResponseRecorder {
		t.Helper()
		env := setupTest(t)
		defer env.close()

		getReq := httptest.NewRequest(http.MethodGet, "/login", nil)
		getRec := httptest.NewRecorder()
		env.server.ServeHTTP(getRec, getReq)

		var sk string
		var cookies []string
		for _, cookie := range getRec.Result().Cookies() {
			if cookie.Name == CSRFCookieName {
				sk = cookie.Value
			}
			cookies = append(cookies, fmt.Sprintf("%s=%s", cookie.Name, cookie.Value))
		}

		form := url.Values{}
		form.Set("username", "testuser")
		form.Set("password", "testpass")
		form.Set("sk", sk)
		form.Set("return", returnVal)

		postReq := httptest.NewRequest(http.MethodPost, "/login", strings.NewReader(form.Encode()))
		postReq.Header.Set("Content-Type", "application/x-www-form-urlencoded")
		postReq.Header.Set("Cookie", strings.Join(cookies, "; "))
		postRec := httptest.NewRecorder()
		env.server.ServeHTTP(postRec, postReq)
		return postRec
	}

	t.Run("POST with external return URL redirects to /admin/edit", func(t *testing.T) {
		rec := postLoginWithReturn(t, "https://evil.example/")
		if rec.Code != http.StatusFound {
			t.Fatalf("want status 302, got %d: %s", rec.Code, rec.Body.String())
		}
		if loc := rec.Header().Get("Location"); loc != "/admin/edit" {
			t.Errorf("want redirect to /admin/edit, got %q", loc)
		}
	})

	t.Run("POST with valid relative return URL preserves path and query", func(t *testing.T) {
		rec := postLoginWithReturn(t, "/admin/?status=draft")
		if rec.Code != http.StatusFound {
			t.Fatalf("want status 302, got %d: %s", rec.Code, rec.Body.String())
		}
		if loc := rec.Header().Get("Location"); loc != "/admin/?status=draft" {
			t.Errorf("want redirect to /admin/?status=draft, got %q", loc)
		}
	})
}
