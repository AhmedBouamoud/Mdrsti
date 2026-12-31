/* عدّاد زيارات مجهول لموقع ahmedbouamoud.com: لا اسم ولا عنوان ولا ملفات ارتباط. الأرقام تظهر في «لوحة دروسي» > «موقعي». */
(function () {
  "use strict";
  if (!/^(www\.)?ahmedbouamoud\.com$/.test(location.hostname) || !window.fetch) return;
  var URL_ = "https://xhyvwmhfhdsoxhiuepuy.supabase.co/rest/v1/rpc/durus_collect", KEY = "sb_publishable_7IbnRJCTiZViUEu89ey1bQ_pJqLC2ox";
  var OPT = "tatabbu3-off", SES = "tatabbu3-last", page = /madrasati/.test(location.pathname) ? "madrasati" : "home";
  var MAP = [[/^durus\.ahmedbouamoud\.com$/, "durus"], [/^rihla-mahali\.netlify\.app$/, "mahali"], [/^rihla\.hanane\.today$/, "jihawi"], [/^aloula\.hanane\.today$/, "aloula"], [/^bouamoud-ijtimaiyat\.netlify\.app$/, "platform"], [/(^|\.)youtube\.com$/, "youtube"]];
  var lastInput = Date.now(), lastTick = Date.now();
  function get(s, k) { try { return window[s].getItem(k); } catch (e) { return null; } }
  function set(s, k, v) { try { window[s].setItem(k, v); } catch (e) {} }
  function signal() { return navigator.globalPrivacyControl === true || navigator.doNotTrack === "1"; }
  function off() { return signal() || get("localStorage", OPT) === "1"; }
  function device() { var w = Math.min(screen.width || innerWidth, screen.height || innerHeight); return w < 600 ? "mobile" : w < 900 && navigator.maxTouchPoints > 0 ? "tablet" : "desktop"; }
  function send(event, content, sec) {
    if (off()) return;
    try { fetch(URL_, { method: "POST", credentials: "omit", keepalive: true, headers: { apikey: KEY, "Content-Type": "application/json" }, body: JSON.stringify({ p_event: event, p_level: "portal", p_content: content, p_device: device(), p_seconds: sec || 0 }) }).catch(function () {}); } catch (e) {}
  }
  function from() {
    var h = ""; try { h = new URL(document.referrer).hostname; } catch (e) { return "direct"; }
    return /(^|\.)google\./.test(h) ? "google" : /(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(h) ? "facebook" : /(^|\.)(youtube\.com|youtu\.be)$/.test(h) ? "youtube" : /(^|\.)(whatsapp\.com|wa\.me)$/.test(h) ? "whatsapp" : /(^|\.)instagram\.com$/.test(h) ? "instagram" : /(^|\.)(ahmedbouamoud\.com|hanane\.today)$|^(rihla-mahali|bouamoud-ijtimaiyat|moharibou-jihawi)\.netlify\.app$/.test(h) ? "mysites" : "other";
  }
  function session() {
    var now = Date.now(), prev = Number(get("sessionStorage", SES)) || 0;
    if (!prev || now - prev >= 1800000) { send("visit", page); send("source", "from-" + from()); }
    set("sessionStorage", SES, String(now));
  }
  function start() {
    var b = document.getElementById("tatabbu3-toggle");
    function label() { if (!b) return; b.hidden = false; b.disabled = signal(); b.textContent = signal() ? "إحصاءات الزيارة معطّلة بإعدادات المتصفح" : off() ? "تفعيل إحصاءات الزيارة المجهولة" : "تعطيل إحصاءات الزيارة المجهولة"; }
    if (b) b.onclick = function () { set("localStorage", OPT, off() ? "0" : "1"); label(); };
    label(); if (!off()) { session(); send("view", page); }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    if (/madrasati/.test(a.pathname) && a.hostname === location.hostname) { if (page !== "madrasati") send("click", "to-madrasati"); return; }
    for (var i = 0; i < MAP.length; i++) if (MAP[i][0].test(a.hostname)) { session(); send("click", "to-" + MAP[i][1]); return; }
  }, true);
  ["pointerdown", "keydown", "scroll", "touchstart"].forEach(function (t) { addEventListener(t, function () { lastInput = Date.now(); }, { passive: true }); });
  document.addEventListener("visibilitychange", function () { lastTick = Date.now(); });
  setInterval(function () {
    var now = Date.now(), el = now - lastTick; lastTick = now;
    if (off() || document.visibilityState !== "visible" || now - lastInput > 120000 || el > 45000 || el < 1000) return;
    session(); send("active", page, Math.min(30, Math.floor(el / 1000)));
  }, 30000);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
