/* RAW ZONE – NEO NOIR 2030 – main.js (data lives in data.js) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var L = function (m) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m); };
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var G_ = !calm && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  var M_ = !calm && typeof Motion !== "undefined" && Motion.animate;
  if (G_) { gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add("gs"); }
  $("#wa").href = L("Hi RAW ZONE, I’d like to know more.");

  /* ---------- hero slideshow (PHOTOS) + founder portrait (FOUNDER) ---------- */
  var sl = $("#slides");
  if (PHOTOS.length) {
    sl.innerHTML = PHOTOS.map(function (p) { return '<div style="background-image:url(\'' + esc(p) + '\')"></div>'; }).join("");
    var si = 0, ss = $$("div", sl); ss[0].classList.add("on");
    setInterval(function () { ss[si].classList.remove("on"); si = (si + 1) % ss.length; ss[si].classList.add("on"); }, 6000);
  }
  if (typeof FOUNDER !== "undefined" && FOUNDER) $("#pt").innerHTML = '<img src="' + esc(FOUNDER) + '" alt="Kanchuka Chamod Amarasinghe">';

  /* ---------- editorial portfolio ---------- */
  var demo = [["Graduation Portraits", "graduation"], ["Wedding Stories", "wedding"], ["Brand Identity", "design"], ["Cinematic Preshoot", "wedding"], ["Web Experience", "digital"], ["Creative Gifts", "design"]];
  var items = GALLERY.length ? GALLERY : demo.map(function (d) { return { t: d[0], cat: d[1] }; });
  $("#ed").innerHTML = items.slice(0, 6).map(function (g, i) {
    return '<figure class="gi e' + (i + 1) + (g.src ? "" : " ph") + '" data-r><span class="ix">0' + (i + 1) + "</span>" + (g.src ? '<img loading="lazy" src="' + esc(g.src) + '" alt="' + esc(g.t) + '">' : "") + "<figcaption>" + esc(g.t) + "</figcaption></figure>";
  }).join("");
  if (!GALLERY.length) $("#ed").insertAdjacentHTML("afterend", '<p class="hint">Placeholder frames. Add your photos in js/data.js (GALLERY).</p>');
  var lb = $("#lb");
  $("#ed").addEventListener("click", function (e) {
    var im = e.target.closest(".gi") && $("img", e.target.closest(".gi")); if (!im) return;
    lb.innerHTML = '<img src="' + im.src + '" alt="' + esc(im.alt) + '">'; lb.classList.add("on");
  });
  lb.addEventListener("click", function () { lb.classList.remove("on"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("on"); });

  /* ---------- package pages ---------- */
  function pk(b, p) {
    return '<div class="pk" data-r><h3>' + esc(p[0]) + '</h3><div class="pr">' + p[1] + "</div><ul>" +
      p[2].split(";").map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
      '</ul><button class="bk" data-m="' + esc(b + ": " + p[0] + " (" + p[1] + ")") + '">Book this package</button></div>';
  }
  function groups(b, d) {
    return d.map(function (g) {
      return '<div class="band" data-r><h2>' + g[0] + '</h2><p class="note">' + g[1] + '</p></div><div class="pg">' + g[2].map(function (p) { return pk(b, p); }).join("") + "</div>";
    }).join("");
  }
  function tbl(t, r) {
    return '<div class="band" data-r><h2>' + t + '</h2></div><div class="tbl" data-r>' + r.map(function (x) { return "<div><span>" + x[0] + "</span><span>" + x[1] + "</span></div>"; }).join("") + "</div>";
  }
  function page(t, s, p, body) {
    return '<div class="w page"><a class="back" href="#home">← All brands</a><div class="ph1" data-r><h1>' + t + "</h1><p>" + s + (p ? "<br>" + p : "") + "</p></div>" + body + "</div>";
  }
  $("#shots").innerHTML = page("RAW SHOTS", "Milestones, Captured.", "Professional portraits for graduates, couples, friends and batches, with expert editing and fast online delivery.",
    groups("RAW SHOTS", G) + tbl("Extra add-ons", GA) +
    '<ul class="terms" data-r><li>Two-location sessions can be requested for any package.</li><li>Themed or concept shoots must be requested before confirming your booking.</li><li>Photos and video add-ons are delivered online within 4–5 days after the shoot.</li></ul>');
  $("#moments").innerHTML = page("RAW MOMENTS", "Every Moment, Timeless.", "Documented with care from the first preshoot to the final album. Every package can be customised. Transportation is not included, and extra charges apply outside Colombo.",
    groups("RAW MOMENTS", M) + tbl("Extra add-ons", MA) +
    '<ul class="terms" data-r><li>Booking: a LKR 5,000 non-refundable advance secures your date.</li><li>Payment: 80% on or before the wedding day, 20% on album layout approval, before printing.</li><li>Sneak peeks in 5 days, originals in an online gallery within 21 working days, album layout within 8 weeks with 2 revision rounds.</li><li>Date changes are free with 30 days’ notice, subject to availability.</li><li>Galleries stay active for 4 months. Bring a hard drive to collect original images.</li></ul>');
  Object.keys(S).forEach(function (k) {
    var s = S[k];
    $("#" + k).innerHTML = page(s[0], s[1], "", '<div class="svc">' + s[2].map(function (x) { return '<div data-r>' + x + "</div>"; }).join("") + '</div><button class="btn" data-m="' + s[0] + ': I’d like a quote">Get a quote on WhatsApp</button>');
  });

  /* ---------- WhatsApp booking ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-m]"); if (!b) return;
    window.open(L("Hi RAW ZONE, I’d like to book.\n" + b.dataset.m + "\nName:\nPreferred date:\nLocation:"), "_blank");
  });
  $("#f").addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(e.target), l = ["New enquiry – RAW ZONE", "Name: " + d.get("name"), "Phone: " + d.get("phone"), "Service: " + d.get("zone"), "Date: " + (d.get("date") || "Flexible")];
    if (d.get("budget")) l.push("Budget: " + d.get("budget"));
    if (d.get("msg")) l.push("Details: " + d.get("msg"));
    window.open(L(l.join("\n")), "_blank");
  });

  /* ---------- navigation ---------- */
  var hd = $("#hd"), bg = $("#burger");
  bg.addEventListener("click", function () { var o = hd.classList.toggle("open"); bg.setAttribute("aria-expanded", o); });
  $("#nav").addEventListener("click", function (e) { if (e.target.closest("a")) { hd.classList.remove("open"); bg.setAttribute("aria-expanded", false); } });
  addEventListener("scroll", function () { var m = document.documentElement.scrollHeight - innerHeight; $("#prog").style.setProperty("--p", m > 0 ? scrollY / m : 0); }, { passive: true });

  /* ---------- 3D tilt + spotlight (brand cards, hero mark) ---------- */
  function tilt(el, e, max) {
    var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", ((x - .5) * max).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((.5 - y) * max).toFixed(2) + "deg");
    el.style.setProperty("--mx", (x * r.width) + "px"); el.style.setProperty("--my", (y * r.height) + "px");
  }
  function untilt(el) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }
  if (!calm && matchMedia("(hover:hover)").matches) {
    $$(".cat").forEach(function (c) {
      c.addEventListener("pointermove", function (e) { tilt(c, e, 7); });
      c.addEventListener("pointerleave", function () { untilt(c); });
    });
  }

  /* ---------- hero logo: 3D glass with magnetic pointer pull ---------- */
  var mk = $(".mk"), mh = $(".hero");
  if (mk && !calm) {
    var t = { x: 0, y: 0, rx: 0, ry: 0, gx: 30, gy: 18 }, c = { x: 0, y: 0, rx: 0, ry: 0, gx: 30, gy: 18 }, live = false;
    var cl = function (v, a) { return Math.max(-a, Math.min(a, v)); };
    mh.addEventListener("pointermove", function (e) {
      var r = $(".mark").getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      var pull = Math.max(0, 1 - Math.hypot(dx, dy) / 700);
      t.ry = cl(dx / innerWidth * 36, 18); t.rx = cl(-dy / innerHeight * 30, 15);
      t.x = cl(dx * .09 * pull, 38); t.y = cl(dy * .09 * pull, 30);
      t.gx = 50 + cl(dx / innerWidth, 1) * 45; t.gy = 50 + cl(dy / innerHeight, 1) * 45; live = true;
    });
    mh.addEventListener("pointerleave", function () { live = false; });
    (function frame(now) {
      requestAnimationFrame(frame);
      if (document.hidden || !$("#home").classList.contains("on")) return;
      if (!live) { t.x = 0; t.y = 0; t.rx = Math.sin(now / 1900) * 4; t.ry = Math.cos(now / 2300) * 6; t.gx = 40 + Math.cos(now / 2300) * 14; t.gy = 24 + Math.sin(now / 1900) * 10; }
      for (var k in c) c[k] += (t[k] - c[k]) * .1;
      mk.style.setProperty("--tx", c.x.toFixed(2) + "px"); mk.style.setProperty("--ty", c.y.toFixed(2) + "px");
      mk.style.setProperty("--rx", c.rx.toFixed(2) + "deg"); mk.style.setProperty("--ry", c.ry.toFixed(2) + "deg");
      mk.style.setProperty("--gx", c.gx.toFixed(1) + "%"); mk.style.setProperty("--gy", c.gy.toFixed(1) + "%");
      mk.style.setProperty("--sx", (-c.ry * 1.2).toFixed(1) + "px"); mk.style.setProperty("--sy", (22 + c.rx * 1.2).toFixed(1) + "px");
    })(0);
  }

  /* ---------- Motion: magnetic buttons + press feedback ---------- */
  if (M_ && matchMedia("(hover:hover)").matches) {
    $$(".btn").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        Motion.animate(b, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .3 }, { type: "spring", stiffness: 260, damping: 18 });
      });
      b.addEventListener("pointerleave", function () { Motion.animate(b, { x: 0, y: 0 }, { type: "spring", stiffness: 300, damping: 20 }); });
      b.addEventListener("pointerdown", function () { Motion.animate(b, { scale: .96 }, { duration: .12 }); });
      b.addEventListener("pointerup", function () { Motion.animate(b, { scale: 1 }, { type: "spring", stiffness: 400, damping: 18 }); });
    });
    Motion.animate($(".hd .bar"), { opacity: [0, 1], y: [-30, 0] }, { duration: 1, ease: [.16, 1, .3, 1] });
  }

  /* ---------- GSAP: intro, reveals, parallax, timeline ---------- */
  var counted = false, doneInit = false;
  function counters() {
    if (counted) return; counted = true;
    $$("[data-count]").forEach(function (el) {
      var end = +el.dataset.count, suf = el.dataset.s || "", o = { v: 0 };
      if (!G_) { el.textContent = end + suf; return; }
      gsap.to(o, { v: end, duration: 1.8, ease: "power3.out", delay: .6, onUpdate: function () { el.textContent = Math.round(o.v) + suf; } });
    });
  }
  function reveal(root) {
    if (!G_) return;
    $$("[data-r]:not(.done)", root).forEach(function (el, i) {
      el.classList.add("done");
      ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: function () { gsap.fromTo(el, { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: (i % 3) * .08, clearProps: "transform" }); } });
    });
    ScrollTrigger.refresh();
  }
  function init() {
    if (doneInit) return; doneInit = true;
    counters();
    if (!G_) return;
    var tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to(".hero h1 .ln>span", { y: 0, duration: 1.3, stagger: .12, delay: .15 })
      .from("[data-h]", { opacity: 0, y: 28, duration: 1, stagger: .1 }, "-=.9");
    var bl = $$(".b");
    gsap.from(bl, { opacity: 0, yPercent: 60, duration: 1.8, ease: "power3.out", stagger: .12, delay: .3 });
    bl.forEach(function (b) {
      var s = +b.dataset.s;
      gsap.to(b, { y: s * 700, scale: 1 + Math.abs(s) * .55, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .6 } });
    });
    if (matchMedia("(hover:hover)").matches) {
      var qx = bl.map(function (b) { return gsap.quickTo(b, "x", { duration: 1, ease: "power3.out" }); });
      $(".hero").addEventListener("pointermove", function (e) {
        var nx = e.clientX / innerWidth - .5;
        bl.forEach(function (b, i) { qx[i](nx * -Math.abs(+b.dataset.s) * 140); });
      });
    }
    gsap.to("#glow", { yPercent: 35, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".hero .w", { opacity: .15, y: -50, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });
    var tlEl = $("#tl");
    gsap.fromTo(tlEl, { "--f": 0 }, { "--f": 1, ease: "none", scrollTrigger: { trigger: tlEl, start: "top 65%", end: "bottom 60%", scrub: .4 } });
    $$(".step").forEach(function (s) {
      ScrollTrigger.create({ trigger: s, start: "top 62%", onEnter: function () { s.classList.add("on"); }, onLeaveBack: function () { s.classList.remove("on"); } });
    });
  }
  if (!G_) $$(".step").forEach(function (s) { s.classList.add("on"); });

  /* ---------- router ---------- */
  function route() {
    var raw = (location.hash || "#home").slice(1), el = document.getElementById(raw);
    var h = el && el.classList.contains("view") ? raw : "home";
    $$(".view").forEach(function (v) { v.classList.toggle("on", v.id === h); });
    reveal($("#" + h));
    if (h === "home") init();
    if (h === "home" && raw !== "home" && el) el.scrollIntoView(); else scrollTo(0, 0);
    document.title = h === "home" ? "RAW ZONE – The Creative Hub" : "RAW ZONE – " + $("#" + h + " h1").textContent;
    if (G_) setTimeout(function () { ScrollTrigger.refresh(); }, 120);
  }
  addEventListener("hashchange", route); route();
})();
