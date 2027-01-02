/* Cookie choice. Nothing below is requested until the visitor presses Allow.
   <script src="/consent.js" data-ga="G-XXXX" data-pixel="1234" data-privacy="/privacy/" data-name="Site name" defer></script>
   Any element with data-cookie-settings (or a link to #cookies) reopens the choice. */
(function () {
  var me = document.currentScript, d = me.dataset, KEY = "cookie_choice", w = window, box;
  w.dataLayer = w.dataLayer || [];
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function add(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function load() {
    if (w.__trackers) return; w.__trackers = true;
    if (d.ga) {
      w.gtag = function () { w.dataLayer.push(arguments); };
      w.gtag("js", new Date()); w.gtag("config", d.ga);
      add("https://www.googletagmanager.com/gtag/js?id=" + d.ga);
    }
    if (d.pixel) {
      var n = w.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      w._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      add("https://connect.facebook.net/en_US/fbevents.js");
      w.fbq("init", d.pixel); w.fbq("track", "PageView");
    }
  }
  function clear() {
    var h = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat|_fbp|_fbc)/.test(n)) ["", "; domain=" + h, "; domain=." + h].forEach(function (x) {
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + x;
      });
    });
  }
  function choose(v) {
    var was = w.__trackers; set(v); if (box) { box.remove(); box = null; }
    if (v === "yes") load(); else { clear(); if (was) location.reload(); }
  }
  function ask() {
    if (box) return;
    var st = document.createElement("style");
    st.textContent = ".ckc{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:440px;box-sizing:border-box;background:#fff;color:#171717;border:1px solid #e5e5e5;border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.16);padding:18px;font:400 15px/1.5 inherit;font-family:inherit}.ckc p{margin:0 0 14px;color:#262626;font-size:15px;line-height:1.5}.ckc a{color:inherit;text-decoration:underline}.ckc div{display:flex;gap:10px}.ckc button{flex:1;min-height:44px;border-radius:9px;border:1px solid #171717;background:#fff;color:#171717;font:500 15px/1 inherit;font-family:inherit;cursor:pointer}.ckc button:hover{background:#f5f5f5}.ckc button:focus-visible{outline:3px solid #0391fd;outline-offset:2px}";
    box = document.createElement("section"); box.className = "ckc"; box.setAttribute("aria-label", "Cookie choice");
    var what = d.ga && d.pixel ? "Google Analytics and the Meta Pixel" : d.ga ? "Google Analytics" : "the Meta Pixel";
    var p = document.createElement("p"), a = document.createElement("a");
    p.textContent = "Can we use cookies from " + what + " to see which pages and adverts bring people to " + (d.name || "this site") + "? The site works the same either way. ";
    a.href = d.privacy || "/privacy/"; a.textContent = "Privacy policy"; p.appendChild(a);
    var row = document.createElement("div");
    [["No thanks", "no"], ["Allow", "yes"]].forEach(function (b) {
      var x = document.createElement("button"); x.type = "button"; x.textContent = b[0]; x.onclick = function () { choose(b[1]); }; row.appendChild(x);
    });
    box.appendChild(st); box.appendChild(p); box.appendChild(row); document.body.appendChild(box);
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest('[data-cookie-settings],a[href="#cookies"]');
    if (t) { e.preventDefault(); ask(); }
  });
  var v = get();
  if (v === "yes") load();
  else if (v !== "no" && d.quiet === undefined) { if (document.body) ask(); else document.addEventListener("DOMContentLoaded", ask); }
})();
