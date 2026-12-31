package app

import (
	"errors"
	"fmt"
	"io/fs"
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
	"os"
	"path/filepath"
	"strings"

	"github.com/cho45/hanrangon/backend/view"
	"github.com/gorilla/sessions"
	"github.com/labstack/echo-contrib/pprof"
	"github.com/labstack/echo-contrib/session"
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
)

func NewServer(app *AppImpl) *echo.Echo {
	config := app.Config()
	e := echo.New()
	e.HideBanner = true
	e.Debug = config.IsDevelopment()

	e.Pre(app.HeadToGetMiddleware)

	if os.Getenv("PPROF") == "true" {
		pprof.Register(e)
	}

	// Middleware
	e.Use(session.Middleware(sessions.NewCookieStore([]byte(config.SessionSecret))))

	// 開発環境のみ RequestLogger を有効化
	if config.IsDevelopment() {
		e.Use(middleware.RequestLoggerWithConfig(middleware.RequestLoggerConfig{
			LogStatus:   true,
			LogURI:      true,
			LogMethod:   true,
			LogLatency:  true,
			LogRemoteIP: true,
			LogError:    true,
			LogValuesFunc: func(c echo.Context, v middleware.RequestLoggerValues) error {
				if v.Error != nil {
					log.Printf("REQUEST ERROR: method=%s, uri=%s, status=%d, latency=%v, remote_ip=%s, error=%v",
						v.Method, v.URI, v.Status, v.Latency, v.RemoteIP, v.Error)
				} else {
					log.Printf("REQUEST: method=%s, uri=%s, status=%d, latency=%v, remote_ip=%s",
						v.Method, v.URI, v.Status, v.Latency, v.RemoteIP)
				}
				return nil
			},
		}))
	}

	// Custom HTTP Error Handler
	e.HTTPErrorHandler = func(err error, c echo.Context) {
		code, msg := http.StatusInternalServerError, "Internal Server Error"
		var internal error
		if he, ok := err.(*echo.HTTPError); ok {
			code = he.Code
			internal = he.Internal
			if s, ok := he.Message.(string); ok {
				msg = s
			} else {
				msg = fmt.Sprintf("%v", he.Message)
			}
		}

		if code >= 500 {
			log.Printf("[ERROR] HTTP %d: %v (internal: %v)", code, err, internal)
		}

		if !c.Response().Committed && c.Request().Method != http.MethodHead {
			if code == http.StatusNotFound && strings.Contains(c.Request().Header.Get("Accept"), "text/html") {
				c.Response().Header().Set(echo.HeaderContentType, echo.MIMETextHTMLCharsetUTF8)
				c.Response().WriteHeader(code)
				data := view.ErrorData{
					LayoutData: app.newLayoutData(c, "Not Found"),
					StatusCode: 404,
					Message:    "お探しのページは見つかりませんでした。",
				}
				if config.IsDevelopment() {
					data.Error = err.Error()
					if internal != nil {
						data.Internal = internal.Error()
					}
				}
				_ = app.Templates().RenderWithLayout(c, "layout.html", "error.html", data)
				return
			}

			res := map[string]interface{}{"message": msg}
			if config.IsDevelopment() {
				res["error"] = err.Error()
				if internal != nil {
					res["internal"] = internal.Error()
				}
			}
			_ = c.JSON(code, res)
		}
	}

	e.Use(middleware.Recover())
	e.Use(app.PageCacheMiddleware())
	e.Use(func(next echo.HandlerFunc) echo.HandlerFunc {
		return func(c echo.Context) error {
			c.Response().Before(func() {
				if app.IsAuth(c) {
					h := c.Response().Header()
					cc := h.Get("Cache-Control")
					if cc == "" {
						h.Set("Cache-Control", "private, no-cache")
					} else if !strings.Contains(cc, "private") {
						h.Set("Cache-Control", "private, no-cache, "+cc)
					} else if !strings.Contains(cc, "no-cache") {
						h.Set("Cache-Control", cc+", no-cache")
					}
				}
			})
			return next(c)
		}
	})
	e.Use(app.CSRF)

	// Static files
	// 本番環境ではフロントエンドの HTTP サーバー (h2o) が直接静的ファイルを配信するため、
	// これらの設定は主に開発環境や、フロントエンドサーバーを介さない直接実行時に利用される。
	e.Static("/css", filepath.Join(config.StaticDir, "css"))
	e.Static("/js", filepath.Join(config.StaticDir, "js"))
	e.Static("/static/admin", filepath.Join(config.StaticDir, "admin"))

	// 開発環境では、ローカルにない画像ファイルを本番環境（lowreal.net）からプロキシする。
	// 本番DBのダンプを開発環境で利用する際、記事中の画像（/images/entry/*）を
	// ローカルにコピーしていなくても本番に近い見た目で確認できるようにするため。
	if config.IsDevelopment() {
		target, _ := url.Parse("https://lowreal.net")
		proxy := httputil.NewSingleHostReverseProxy(target)
		e.GET("/images/entry/*", func(c echo.Context) error {
			relPath, ok := resolveSafeRelativePath(config.UploadDir, c.Param("*"))
			if !ok {
				return echo.NewHTTPError(http.StatusBadRequest, "Invalid path")
			}
			if root, err := os.OpenRoot(config.UploadDir); err == nil {
				defer func() { _ = root.Close() }()
				f, err := root.Open(relPath)
				if err == nil {
					defer f.Close()
					info, statErr := f.Stat()
					if statErr != nil {
						return echo.NewHTTPError(http.StatusInternalServerError, "Failed to stat file").SetInternal(statErr)
					}
					if info.IsDir() {
						return echo.NewHTTPError(http.StatusNotFound, "Not found")
					}
					http.ServeContent(c.Response(), c.Request(), info.Name(), info.ModTime(), f)
					return nil
				}
				if !errors.Is(err, fs.ErrNotExist) {
					return echo.NewHTTPError(http.StatusForbidden, "Forbidden")
				}
			}
			req := c.Request()
			req.URL.Host = target.Host
			req.URL.Scheme = target.Scheme
			req.Header.Set("X-Forwarded-Host", req.Header.Get("Host"))
			req.Host = target.Host
			proxy.ServeHTTP(c.Response(), req)
			return nil
		})
	} else {
		e.Static("/images/entry", config.UploadDir)
	}

	e.Static("/images", filepath.Join(config.StaticDir, "images"))

	// Public Routes
	e.GET("/", app.HandleIndex)
	e.GET("/.page/:date/:limit", app.HandleIndex)
	e.GET("/archive", app.HandleArchive)
	e.GET("/search", app.HandleSearch)

	// Date archives (order matters)
	e.GET("/:param/", app.HandleRootParam) // Year archive OR Category
	e.GET("/:yyyy/:mm/", app.HandleDateArchive)
	e.GET("/:yyyy/:mm/:dd/", app.HandleDateArchive)

	e.GET("/:category/.page/:date/:limit", app.HandleCategory)

	e.GET("/feed", app.HandleFeed)
	e.GET("/sitemap.xml", app.HandleSitemap)
	e.GET("/robots.txt", app.HandleRobotsTxt)

	e.GET("/api/search", app.HandleApiSearch)
	e.GET("/images/ogp/:id", app.HandleOGP)

	// Auth
	e.GET("/login", app.HandleLogin)
	// Rate limit login attempts to 1 request per second per IP
	e.POST("/login", app.HandleLoginPost, middleware.RateLimiter(middleware.NewRateLimiterMemoryStore(1)))
	e.GET("/logout", app.HandleLogout)

	// Admin
	e.GET("/admin/", app.HandleAdminIndex, app.RequireAuth)
	e.GET("/admin/edit", app.HandleAdminEdit, app.RequireAuth)
	e.GET("/admin/api/entries", app.HandleAdminApiEntries, app.RequireAuth)
	e.GET("/admin/api/entries/scheduled", app.HandleAdminApiScheduledEntries, app.RequireAuth)
	e.POST("/admin/api/entries/scheduled/postpone", app.HandleAdminApiPostponeScheduledEntries, app.RequireAuth)
	e.GET("/admin/api/entry/:id", app.HandleAdminApiEntry, app.RequireAuth)
	e.GET("/admin/api/jobs", app.HandleAdminApiJobs, app.RequireAuth)
	e.GET("/admin/api/images", app.HandleAdminApiImages, app.RequireAuth)
	e.GET("/admin/api/image/:id/similar", app.HandleAdminApiSimilarImages, app.RequireAuth)
	e.GET("/admin/api/info", app.HandleAdminApiInfo, app.RequireAuth)
	e.GET("/admin/api/r2/usage", app.HandleAdminApiR2Usage, app.RequireAuth)
	e.GET("/admin/api/cache/stats", app.HandleAdminApiCacheStats, app.RequireAuth)
	e.GET("/admin/api/cache/list", app.HandleAdminApiCacheList, app.RequireAuth)
	e.POST("/admin/api/cache/purge", app.HandleAdminApiCachePurge, app.RequireAuth)
	e.POST("/admin/api/edit", app.HandleAdminApiEdit, app.RequireAuth)
	e.POST("/admin/api/upload/image", app.HandleAdminApiUploadImage, app.RequireAuth)
	e.POST("/admin/api/preview", app.HandleAdminApiPreview, app.RequireAuth)
	e.GET("/admin/api/edit/progress", app.HandleAdminApiEditProgress, app.RequireAuth)

	// Admin SPA catch-all
	e.GET("/admin/*", app.HandleAdminIndex, app.RequireAuth)

	// Catch-all route for entries by path (must be last)
	e.GET("/*", app.HandlePath)

	return e
}

func resolveSafeRelativePath(baseDir, reqPath string) (string, bool) {
	if reqPath == "" || strings.ContainsRune(reqPath, '\x00') || strings.ContainsRune(reqPath, '\\') {
		return "", false
	}
	unescaped, err := url.PathUnescape(reqPath)
	if err != nil || unescaped == "" || strings.ContainsRune(unescaped, '\x00') || strings.ContainsRune(unescaped, '\\') {
		return "", false
	}
	absBase, err := filepath.Abs(baseDir)
	if err != nil {
		return "", false
	}
	var safeRel string
	for _, candidate := range []string{reqPath, unescaped} {
		absTarget := filepath.Join(absBase, candidate)
		rel, err := filepath.Rel(absBase, absTarget)
		if err != nil || rel == "." || rel == ".." || strings.HasPrefix(rel, ".."+string(filepath.Separator)) || filepath.IsAbs(rel) {
			return "", false
		}
		safeRel = rel
	}
	return filepath.ToSlash(safeRel), true
}
