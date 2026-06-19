/* ============================================================
   Yasin Karakus — portfolio interactions (Signal Desk)
   ============================================================ */
(function () {
  "use strict";
  document.documentElement.classList.add("reveal-on");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- top nav scrolled state (detail pages) ---- */
  var nav = document.querySelector("nav:not(.side-nav)");
  if (nav) {
    var onScroll = function(){ nav.classList.toggle("scrolled", window.scrollY > 16); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive:true });
  }

  /* ---- mobile menu toggles ---- */
  var sideToggle = document.querySelector(".side-bar-mobile");
  var sideNav = document.querySelector(".side-nav");
  if (sideToggle && sideNav) {
    sideToggle.addEventListener("click", function(){ sideNav.classList.toggle("open"); });
    sideNav.addEventListener("click", function(e){ if (e.target.tagName === "A") sideNav.classList.remove("open"); });
  }
  var navToggle = document.querySelector(".nav-toggle");
  var navList = document.querySelector(".nav-list");
  if (navToggle && navList) {
    navToggle.addEventListener("click", function(){ navList.classList.toggle("open"); });
    navList.addEventListener("click", function(e){ if (e.target.tagName === "A") navList.classList.remove("open"); });
  }

  /* ---- tabs ---- */
  document.querySelectorAll(".tab-btn").forEach(function(btn){
    btn.addEventListener("click", function(){
      var t = btn.getAttribute("data-tab");
      document.querySelectorAll(".tab-btn").forEach(function(b){ b.classList.remove("active"); });
      document.querySelectorAll(".tab-content").forEach(function(c){ c.classList.remove("active"); });
      btn.classList.add("active");
      var p = document.getElementById(t); if (p) p.classList.add("active");
    });
  });

  /* ---- scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold:0.1, rootMargin:"0px 0px -40px 0px" });
    reveals.forEach(function(el,i){ el.style.transitionDelay = (Math.min(i%3,2)*60)+"ms"; io.observe(el); });
  } else { reveals.forEach(function(el){ el.classList.add("in"); }); }

  /* ---- sidebar scrollspy ---- */
  var spyLinks = document.querySelectorAll(".side-nav a");
  if (spyLinks.length && "IntersectionObserver" in window) {
    var map = {};
    spyLinks.forEach(function(a){ var id = a.getAttribute("href").slice(1); map[id] = a; });
    var spy = new IntersectionObserver(function(es){
      es.forEach(function(en){
        if (en.isIntersecting){
          spyLinks.forEach(function(a){ a.classList.remove("active"); });
          if (map[en.target.id]) map[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin:"-45% 0px -50% 0px" });
    Object.keys(map).forEach(function(id){ var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---- decrypt headline ---- */
  var CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%$&/<>";
  document.querySelectorAll("[data-decrypt]").forEach(function(el){
    var final = el.getAttribute("data-decrypt");
    if (reduced){ el.textContent = final; return; }
    var frame = 0, total = 22;
    el.textContent = final;
    var iv = setInterval(function(){
      var out = "";
      for (var i=0;i<final.length;i++){
        if (i < (frame/total)*final.length) out += final[i];
        else out += CHARS[Math.floor(Math.random()*CHARS.length)];
      }
      el.textContent = out; frame++;
      if (frame > total){ clearInterval(iv); el.textContent = final; }
    }, 45);
  });

  /* ---- console typing signature ---- */
  var out = document.getElementById("console-out");
  if (out) {
    var lines = [
      {t:"> whoami", c:"cmd"},
      {t:"yasin karakus · BUT R&T", c:"out"},
      {t:"> focus --list", c:"cmd"},
      {t:"réseau · systèmes · cybersécurité", c:"out"},
      {t:"> status", c:"cmd"},
      {t:"alternance 2025–2027", c:"ok"},
      {t:"> stack", c:"cmd"},
      {t:"python · linux · windows server · proxmox", c:"tag"}
    ];
    if (reduced){
      out.innerHTML = lines.map(function(l){ return '<div class="'+l.c+'">'+l.t+'</div>'; }).join("") + '<span class="cursor"></span>';
    } else {
      var li = 0;
      function typeLine(){
        if (li >= lines.length){ out.insertAdjacentHTML("beforeend", '<span class="cursor"></span>'); return; }
        var l = lines[li], div = document.createElement("div");
        div.className = l.c; out.appendChild(div);
        var ci = 0;
        (function typeChar(){
          div.textContent = l.t.slice(0, ci);
          ci++;
          if (ci <= l.t.length){ setTimeout(typeChar, 18); }
          else { li++; setTimeout(typeLine, 240); }
        })();
      }
      setTimeout(typeLine, 500);
    }
  }

  /* ---- year ---- */
  document.querySelectorAll("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
