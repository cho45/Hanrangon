package app

import (
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestDevImagesEntryPathTraversal(t *testing.T) {
	env := setupTest(t)
	defer env.close()

	parentDir := t.TempDir()
	secretContent := "TOP_SECRET_DATA"
	if err := os.WriteFile(filepath.Join(parentDir, "secret.txt"), []byte(secretContent), 0600); err != nil {
		t.Fatalf("failed to write secret.txt: %v", err)
	}

	uploadDir := filepath.Join(parentDir, "uploads")
	subDir := filepath.Join(uploadDir, "sub")
	emptySubDir := filepath.Join(uploadDir, "subdir")
	if err := os.MkdirAll(subDir, 0755); err != nil {
		t.Fatalf("failed to create subDir: %v", err)
	}
	if err := os.MkdirAll(emptySubDir, 0755); err != nil {
		t.Fatalf("failed to create emptySubDir: %v", err)
	}

	validContent := "VALID_IMAGE_BYTES"
	nestedContent := "NESTED_IMAGE_BYTES"
	if err := os.WriteFile(filepath.Join(uploadDir, "valid.jpg"), []byte(validContent), 0644); err != nil {
		t.Fatalf("failed to write valid.jpg: %v", err)
	}
	if err := os.WriteFile(filepath.Join(subDir, "nested.jpg"), []byte(nestedContent), 0644); err != nil {
		t.Fatalf("failed to write nested.jpg: %v", err)
	}
	if err := os.Symlink(filepath.Join("..", "secret.txt"), filepath.Join(uploadDir, "escape.jpg")); err != nil {
		t.Fatalf("failed to create symlink: %v", err)
	}

	env.app.Config().Environment = "development"
	env.app.Config().UploadDir = uploadDir
	server := NewServer(env.app.(*AppImpl))

	cases := []struct {
		name     string
		target   string
		wantCode int
		wantBody string
	}{
		{"valid file", "/images/entry/valid.jpg", http.StatusOK, validContent},
		{"nested file", "/images/entry/sub/nested.jpg", http.StatusOK, nestedContent},
		{"dot dot traversal", "/images/entry/../secret.txt", http.StatusBadRequest, ""},
		{"encoded dot dot traversal", "/images/entry/%2e%2e/secret.txt", http.StatusBadRequest, ""},
		{"nested dot dot traversal", "/images/entry/sub/../../secret.txt", http.StatusBadRequest, ""},
		{"backslash traversal", "/images/entry/..%5csecret.txt", http.StatusBadRequest, ""},
		{"empty path", "/images/entry/", http.StatusBadRequest, ""},
		{"directory path", "/images/entry/subdir", http.StatusNotFound, ""},
		{"symlink escape", "/images/entry/escape.jpg", http.StatusForbidden, ""},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			req := httptest.NewRequest(http.MethodGet, tc.target, nil)
			rec := httptest.NewRecorder()
			server.ServeHTTP(rec, req)

			if rec.Code != tc.wantCode {
				t.Errorf("target %s: want status %d, got %d (body: %s)", tc.target, tc.wantCode, rec.Code, rec.Body.String())
			}
			if strings.Contains(rec.Body.String(), secretContent) {
				t.Errorf("target %s leaked secret content", tc.target)
			}
			if tc.wantBody != "" && rec.Body.String() != tc.wantBody {
				t.Errorf("target %s: want body %q, got %q", tc.target, tc.wantBody, rec.Body.String())
			}
		})
	}
}
