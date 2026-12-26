(function () {
  "use strict";
  var ENDPOINT = "https://dpreader-feedback.dephia31.workers.dev/v1/event";
  var proto = location.protocol;
  var host = location.hostname;
  if (proto !== "https:" && proto !== "http:") return;
  if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return;

  function normPage(p) {
    var s = String(p || "/").split(/[?#]/)[0];
    if (s === "" || s === "/index.html") return "/";
    s = s.replace(/\.html$/i, "");
    if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
    return s;
  }

  function detectLang() {
    try {
      var q = new URLSearchParams(location.search).get("lang");
      if (q === "en" || q === "vi") return q;
      if (document.documentElement && document.documentElement.lang === "en") return "en";
      var stored = localStorage.getItem("dpreader-lang");
      if (stored === "en" || stored === "vi") return stored;
    } catch (_) {}
    return "vi";
  }

  function detectDevice() {
    try {
      if (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) return "mobile";
      if (/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent || "")) return "mobile";
    } catch (_) {}
    return "desktop";
  }

  function getRefHost() {
    try {
      if (!document.referrer) return "direct";
      var u = new URL(document.referrer);
      if (u.hostname === host) return "direct";
      return u.hostname.replace(/^www\./, "").toLowerCase();
    } catch (_) {
      return "direct";
    }
  }

  function send(payload) {
    try {
      var body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: "text/plain" });
        if (navigator.sendBeacon(ENDPOINT, blob)) return;
      }
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: body,
        keepalive: true,
        mode: "cors",
        credentials: "omit",
      }).catch(function () {});
    } catch (_) {}
  }

  var page = normPage(location.pathname);
  var isUnique = 0;
  try {
    if (!sessionStorage.getItem("dp_pv_seen")) {
      sessionStorage.setItem("dp_pv_seen", "1");
      isUnique = 1;
    }
  } catch (_) {}

  window.dpTrack = function (eventName, extra) {
    var payload = {
      t: String(eventName || ""),
      p: page,
      l: detectLang(),
      d: detectDevice(),
    };
    if (extra && typeof extra.ver === "string") {
      payload.ver = extra.ver.slice(0, 24);
    }
    if (extra && typeof extra.reason === "string" && /^[a-z0-9_]{1,32}$/.test(extra.reason)) {
      payload.reason = extra.reason;
    }
    send(payload);
  };

  send({
    t: "pv",
    p: page,
    u: isUnique,
    r: isUnique ? getRefHost() : "direct",
    l: detectLang(),
    d: detectDevice(),
  });

  document.addEventListener("click", function (ev) {
    try {
      var target = ev.target && ev.target.closest ? ev.target.closest("a,button") : null;
      if (!target) return;
      var id = target.id || "";
      var href = target.getAttribute("href") || "";

      if (id === "release-installer-download") {
        var m = /dpReader-metalio47-([0-9.]+(?:RC\d+)?(?:-(?:plus|love))?-vn)-USB\.zip/i.exec(href);
        window.dpTrack("dl_usb_zip", m ? { ver: m[1] } : undefined);
      } else if (/\.vtts(\?|$)/i.test(href) || href.indexOf("dpReader-voices-vtts.zip") !== -1) {
        window.dpTrack("dl_voices");
      } else if (page === "/epub-tools" && id === "btn-process-all") {
        window.dpTrack("tool_epub");
      } else if (page === "/font-mixer" && (id === "btn-download-zip" || id === "btn-send-fonts-sd")) {
        window.dpTrack("tool_font");
      } else if (
        page === "/lockscreen" &&
        (id === "btn-export-one" || id === "btn-send-one-sd" || id === "btn-send-all-sd" || id === "btn-export-zip")
      ) {
        window.dpTrack("tool_lockscreen");
      } else if (page === "/gdrive" && id === "sendBtn") {
        window.dpTrack("gdrive_pair");
      }
    } catch (_) {}
  }, true);
})();
