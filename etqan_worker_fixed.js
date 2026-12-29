const ALLOWED_FILES = {
  "Etqan-arm64.apk": [
    "https://github.com/hotkas26/etqan-downloads/releases/latest/download/Etqan-arm64.apk",
    "https://github.com/hotkas26/etqan-downloads/releases/download/V1.0.0/Etqan-arm64.apk",
  ],
  "Etqan-arm32.apk": [
    "https://github.com/hotkas26/etqan-downloads/releases/latest/download/Etqan-arm32.apk",
    "https://github.com/hotkas26/etqan-downloads/releases/download/V1.0.0/Etqan-arm32.apk",
  ],
};

const HTML_PAGE = `<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#070b12">
  <title>إتقان | Etqan — تحميل التطبيق</title>
  <style>
    :root {
      --bg: #070b12;
      --panel: #0f1726;
      --panel2: #152034;
      --border: rgba(148, 163, 184, 0.16);
      --border-strong: rgba(148, 163, 184, 0.30);
      --text: #eef4fb;
      --text-soft: #cbd5e1;
      --muted: #879bb5;
      --primary: #2563eb;
      --emerald: #10b981;
      --cyan: #06b6d4;
    }
    * { box-sizing: border-box; }
    html { color-scheme: dark; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif;
      background:
        radial-gradient(820px 380px at 18% -6%, rgba(59, 130, 246, 0.18), transparent 60%),
        radial-gradient(680px 340px at 85% -10%, rgba(6, 182, 212, 0.13), transparent 60%),
        var(--bg);
      color: var(--text);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px 14px 36px;
      line-height: 1.55;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      width: 100%;
      max-width: 480px;
      background: rgba(15, 23, 38, 0.90);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 24px 20px 22px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
      backdrop-filter: blur(12px);
    }
    .top-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .logo {
      width: 48px; height: 48px; border-radius: 14px;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.28), rgba(6, 182, 212, 0.20));
      border: 1px solid rgba(59, 130, 246, 0.45);
      display: grid; place-items: center; flex-shrink: 0;
    }
    h1 { margin: 0; font-size: 21px; font-weight: 800; letter-spacing: -0.2px; }
    .subtitle { margin: 2px 0 0; font-size: 13px; color: var(--muted); }
    .lang-btn {
      background: var(--panel2); color: var(--text-soft);
      border: 1px solid var(--border-strong); border-radius: 10px;
      padding: 6px 12px; font-size: 12.5px; font-weight: 700;
      cursor: pointer; white-space: nowrap;
    }
    .lang-btn:hover { background: #1d2c47; color: #fff; }
    .badge-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
    .chip {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 4px 10px; border-radius: 999px; font-size: 11.5px; font-weight: 700;
      background: rgba(16, 185, 129, 0.13); color: #34d399;
      border: 1px solid rgba(16, 185, 129, 0.34);
    }
    .chip.blue {
      background: rgba(59, 130, 246, 0.14); color: #93c5fd;
      border-color: rgba(59, 130, 246, 0.34);
    }
    .dl-stack { display: flex; flex-direction: column; gap: 12px; }
    .dl-btn {
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; text-decoration: none; padding: 15px 16px; border-radius: 14px;
      transition: transform 0.14s ease, background 0.14s ease;
    }
    .dl-btn:active { transform: scale(0.985); }
    .dl-primary {
      background: linear-gradient(135deg, #2563eb, #1d4ed8); color: #ffffff;
      border: 1px solid rgba(147, 197, 253, 0.40);
      box-shadow: 0 10px 26px rgba(37, 99, 235, 0.34);
    }
    .dl-primary:hover { background: linear-gradient(135deg, #3b82f6, #2563eb); }
    .dl-secondary {
      background: var(--panel2); color: var(--text);
      border: 1px solid var(--border-strong);
    }
    .dl-secondary:hover { background: #1b2a44; border-color: rgba(147, 197, 253, 0.45); }
    .dl-info { display: flex; flex-direction: column; gap: 2px; }
    .dl-title {
      font-size: 15.5px; font-weight: 800;
      display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
    }
    .rec-tag {
      font-size: 10.5px; font-weight: 800; padding: 2px 7px;
      border-radius: 999px; background: rgba(255, 255, 255, 0.20); color: #fff;
    }
    .dl-desc { font-size: 12.5px; opacity: 0.85; }
    .dl-icon {
      width: 36px; height: 36px; border-radius: 10px;
      background: rgba(255, 255, 255, 0.12);
      display: grid; place-items: center; flex-shrink: 0;
    }
    .dl-secondary .dl-icon { background: rgba(148, 163, 184, 0.12); color: #93c5fd; }
    .info-box {
      margin-top: 18px; padding: 14px 15px; border-radius: 13px;
      background: rgba(7, 11, 18, 0.65); border: 1px solid var(--border);
      font-size: 12.5px; color: var(--text-soft);
    }
    .info-box h2 { margin: 0 0 8px; font-size: 13.5px; font-weight: 750; color: var(--text); }
    .info-box ol { margin: 0; padding-inline-start: 20px; }
    .info-box li { margin-bottom: 5px; }
    .info-box li:last-child { margin-bottom: 0; }
    .hint { margin-top: 12px; font-size: 12px; color: var(--muted); text-align: center; }
    .footer {
      margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--border);
      text-align: center; font-size: 11.5px; color: var(--muted);
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="top-row">
      <div class="brand">
        <div class="logo" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="3"></rect>
            <line x1="3" y1="11" x2="21" y2="11"></line>
            <line x1="12" y1="11" x2="12" y2="21"></line>
          </svg>
        </div>
        <div>
          <h1 id="appName">تطبيق إتقان</h1>
          <p class="subtitle" id="appSub">تحسين وتخطيط قص ألواح الزجاج</p>
        </div>
      </div>
      <button type="button" class="lang-btn" id="langToggle" aria-label="Switch language">English</button>
    </div>

    <div class="badge-row">
      <span class="chip" id="badgeLatest">أحدث إصدار متاح</span>
      <span class="chip blue" id="badgeAndroid">أندرويد (APK مباشر)</span>
    </div>

    <div class="dl-stack">
      <a class="dl-btn dl-primary" href="/download/Etqan-arm64.apk">
        <div class="dl-info">
          <span class="dl-title">
            <span id="arm64Title">تحميل للهواتف الحديثة</span>
            <span class="rec-tag" id="recTag">مُوصى به</span>
          </span>
          <span class="dl-desc" id="arm64Desc">معالجات 64-bit (ARM64) — معظم الهواتف</span>
        </div>
        <div class="dl-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
        </div>
      </a>

      <a class="dl-btn dl-secondary" href="/download/Etqan-arm32.apk">
        <div class="dl-info">
          <span class="dl-title" id="arm32Title">تحميل للهواتف القديمة</span>
          <span class="dl-desc" id="arm32Desc">معالجات 32-bit (ARM32) — في حال عدم تثبيت النسخة الأولى</span>
        </div>
        <div class="dl-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
        </div>
      </a>
    </div>

    <section class="info-box">
      <h2 id="howTitle">طريقة التثبيت</h2>
      <ol id="howList">
        <li>اضغط على زر التحميل المناسب لهاتفك لبدء تنزيل ملف APK مباشرة.</li>
        <li>افتح الملف بعد اكتمال التحميل من الإشعارات أو مجلد التنزيلات.</li>
        <li>في حال ظهور تنبيه الأمان، فعّل خيار «السماح من هذا المصدر» ثم اضغط تثبيت.</li>
      </ol>
    </section>

    <p class="hint" id="hintText">لست متأكداً أي نسخة تختار؟ جرّب نسخة الهواتف الحديثة أولاً، وإذا لم تُثبّت حمّل نسخة الهواتف القديمة.</p>
    <div class="footer" id="footerText">إتقان — التحميل الرسمي المباشر</div>
  </main>

  <script>
    const TEXT = {
      ar: {
        dir: "rtl",
        title: "إتقان | Etqan — تحميل التطبيق",
        appName: "تطبيق إتقان",
        appSub: "تحسين وتخطيط قص ألواح الزجاج",
        langBtn: "English",
        badgeLatest: "أحدث إصدار متاح",
        badgeAndroid: "أندرويد (APK مباشر)",
        arm64Title: "تحميل للهواتف الحديثة",
        recTag: "مُوصى به",
        arm64Desc: "معالجات 64-bit (ARM64) — معظم الهواتف",
        arm32Title: "تحميل للهواتف القديمة",
        arm32Desc: "معالجات 32-bit (ARM32) — في حال عدم تثبيت النسخة الأولى",
        howTitle: "طريقة التثبيت",
        howSteps: [
          "اضغط على زر التحميل المناسب لهاتفك لبدء تنزيل ملف APK مباشرة.",
          "افتح الملف بعد اكتمال التحميل من الإشعارات أو مجلد التنزيلات.",
          "في حال ظهور تنبيه الأمان، فعّل خيار «السماح من هذا المصدر» ثم اضغط تثبيت."
        ],
        hintText: "لست متأكداً أي نسخة تختار؟ جرّب نسخة الهواتف الحديثة أولاً، وإذا لم تُثبّت حمّل نسخة الهواتف القديمة.",
        footerText: "إتقان — التحميل الرسمي المباشر"
      },
      en: {
        dir: "ltr",
        title: "Etqan — Download App",
        appName: "Etqan",
        appSub: "Glass Sheet Cutting Optimizer",
        langBtn: "العربية",
        badgeLatest: "Latest Release",
        badgeAndroid: "Android Direct APK",
        arm64Title: "Download for Newer Phones",
        recTag: "Recommended",
        arm64Desc: "64-bit (ARM64) — most modern Android phones",
        arm32Title: "Download for Older Phones",
        arm32Desc: "32-bit (ARM32) — use if the 64-bit APK will not install",
        howTitle: "How to Install",
        howSteps: [
          "Tap the download button for your phone to download the APK directly.",
          "Open the downloaded file from your notifications or Downloads folder.",
          "If prompted, allow Install unknown apps for your browser, then tap Install."
        ],
        hintText: "Not sure which one to pick? Try Newer Phones (ARM64) first—if Android says App not installed, use Older Phones (ARM32).",
        footerText: "Etqan — Official Direct Download"
      }
    };

    let currentLang = "ar";

    function applyLang(lang) {
      currentLang = lang;
      const t = TEXT[lang];
      document.documentElement.lang = lang;
      document.documentElement.dir = t.dir;
      document.title = t.title;
      document.getElementById("appName").textContent = t.appName;
      document.getElementById("appSub").textContent = t.appSub;
      document.getElementById("langToggle").textContent = t.langBtn;
      document.getElementById("badgeLatest").textContent = t.badgeLatest;
      document.getElementById("badgeAndroid").textContent = t.badgeAndroid;
      document.getElementById("arm64Title").textContent = t.arm64Title;
      document.getElementById("recTag").textContent = t.recTag;
      document.getElementById("arm64Desc").textContent = t.arm64Desc;
      document.getElementById("arm32Title").textContent = t.arm32Title;
      document.getElementById("arm32Desc").textContent = t.arm32Desc;
      document.getElementById("howTitle").textContent = t.howTitle;
      document.getElementById("hintText").textContent = t.hintText;
      document.getElementById("footerText").textContent = t.footerText;
      const list = document.getElementById("howList");
      list.innerHTML = "";
      for (const step of t.howSteps) {
        const li = document.createElement("li");
        li.textContent = step;
        list.appendChild(li);
      }
    }

    document.getElementById("langToggle").addEventListener("click", () => {
      applyLang(currentLang === "ar" ? "en" : "ar");
    });

    applyLang(currentLang);
  </script>
</body>
</html>
`;

async function fetchFromGitHub(urls, method, rangeHeader) {
  const headers = new Headers({
    "User-Agent": "Etqan-Cloudflare-Proxy/1.0",
    "Accept": "*/*",
  });
  if (rangeHeader) headers.set("Range", rangeHeader);

  let lastResp = null;
  for (const targetUrl of urls) {
    try {
      const resp = await fetch(targetUrl, {
        method,
        headers,
        redirect: "follow",
      });
      if (resp.ok || resp.status === 206) {
        return resp;
      }
      lastResp = resp;
    } catch (err) {
      lastResp = null;
    }
  }
  return lastResp;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML_PAGE, {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=300",
        },
      });
    }

    if (url.pathname === "/health") {
      const results = {};
      for (const [name, urls] of Object.entries(ALLOWED_FILES)) {
        const resp = await fetchFromGitHub(urls, "HEAD", null);
        const bytes = resp ? Number(resp.headers.get("Content-Length") || 0) : 0;
        results[name] = {
          ok: Boolean(resp && resp.ok),
          status: resp ? resp.status : 0,
          sizeMB: bytes ? (bytes / (1024 * 1024)).toFixed(2) : "unknown",
        };
      }
      return new Response(JSON.stringify(results, null, 2), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }

    if (!url.pathname.startsWith("/download/")) {
      return new Response("Not Found", { status: 404 });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const fileName = decodeURIComponent(url.pathname.slice("/download/".length));
    const urls = ALLOWED_FILES[fileName];
    if (!urls) {
      return new Response("File Not Found", { status: 404 });
    }

    const upstream = await fetchFromGitHub(
      urls,
      request.method,
      request.headers.get("Range")
    );

    if (!upstream) {
      return new Response("Upstream GitHub server unreachable. Please retry.", {
        status: 502,
      });
    }

    if (!upstream.ok && upstream.status !== 206) {
      return new Response(`Download unavailable (GitHub status ${upstream.status}).`, {
        status: upstream.status === 404 ? 404 : 502,
      });
    }

    const responseHeaders = new Headers();
    responseHeaders.set("Content-Type", "application/vnd.android.package-archive");
    responseHeaders.set("Content-Disposition", `attachment; filename="${fileName}"`);
    responseHeaders.set("X-Content-Type-Options", "nosniff");
    responseHeaders.set("Cache-Control", "public, max-age=300");

    for (const h of ["Content-Length", "Content-Range", "Accept-Ranges", "ETag", "Last-Modified"]) {
      const val = upstream.headers.get(h);
      if (val) responseHeaders.set(h, val);
    }
    if (!responseHeaders.has("Accept-Ranges")) {
      responseHeaders.set("Accept-Ranges", "bytes");
    }

    return new Response(request.method === "HEAD" ? null : upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  },
};
