/* =============================================================================
   RAW ZONE – js/main.js
   -----------------------------------------------------------------------------
   Behaviour and page building. Content comes from js/data.js (loaded first).

   CONTENTS (in file order)
     Setup + socials            helpers, feature detection, social icons
     Hero + gallery             slideshow, founder portrait, image grids
     Building blocks            cards, tables, brand cover, work gallery
     Batch photo day            RAW SHOTS student-count price tabs
     Brand pages                graphics, shots, moments, studio, digital, mart
     Enquiry form               fields that change with the chosen service
     Navigation + effects       menu, 3D tilt, logo magnet, magnetic buttons
     Cursor glow                soft light following the pointer
     GSAP animation             intro, reveals, parallax, process steps, footer
     Router                     #hash based page switching

   Libraries (optional, loaded from CDN in index.html): GSAP, ScrollTrigger, Motion.
   If they fail to load the site still works; only the animations are skipped.
   ============================================================================= */
/* RAW ZONE – main.js (data lives in data.js) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var L = function (m) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(m); };
  var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var G_ = !calm && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  var M_ = !calm && typeof Motion !== "undefined" && Motion.animate;
  if (G_) { gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add("gs"); }
  $("#wa").href = L("Hi RAW ZONE, I’d like to know more.");


  /* ===================================================================
     Socials
     =================================================================== */
  var ICO = {
    Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M24 12.07C24 5.45 18.63.07 12 .07S0 5.45 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.95h-1.52c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.03 24 18.06 24 12.07z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9h3.6v11H4zM5.8 3.5a2.1 2.1 0 110 4.2 2.1 2.1 0 010-4.2zM10 9h3.4v1.5c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.1 2.4 4.1 5.5V20h-3.6v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10z"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.8 15.5v-7l6 3.5z"/></svg>',
    Behance: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="17" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="800" fill="currentColor">Bē</text></svg>',
    WhatsApp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 2a8 8 0 11-4.2 14.8l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0112 4zm-3 3.4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.600-.7 1.800-1.300.2-.6.2-1.200.2-1.300-.1-.1-.2-.2-.5-.3l-1.700-.8c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.9-.4-2.100-1.100-2.900-2.600-.1-.2 0-.3.1-.5l.5-.6.2-.4v-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4z"/></svg>'
  };
  var ico = function (n) { var k = Object.keys(ICO).filter(function (x) { return n.indexOf(x) > -1; })[0]; return k ? ICO[k] : ""; };
  /** Social pill button: icon + label. n = label, u = URL. */
  var chip = function (n, u) { return '<a class="sc" href="' + u + '" target="_blank" rel="noopener">' + ico(n) + "<span>" + n + "</span></a>"; };
  var ownerSoc = SOC.map(function (s) { return chip(s[0], s[1]); }).join("");
  $("#fsoc").innerHTML = ownerSoc; $("#fdsoc").innerHTML = ownerSoc;
  $("#fbl").innerHTML = Object.keys(BR).filter(function (k) { return BR[k].fb; }).map(function (k) { return '<a href="' + BR[k].fb + '" target="_blank" rel="noopener">' + ICO.Facebook + BR[k].n + "</a>"; }).join("") + '<a href="' + RENT + '" target="_blank" rel="noopener">' + ICO.Facebook + "RAW RENT STUDIO</a>";

  /* ===================================================================
     Hero slideshow + founder portrait
     =================================================================== */
  var sl = $("#slides");
  if (PHOTOS.length) {
    sl.innerHTML = PHOTOS.map(function (p) { return '<div style="background-image:url(\'' + esc(p) + '\')"></div>'; }).join("");
    var si = 0, ss = $$("div", sl); ss[0].classList.add("on");
    setInterval(function () { ss[si].classList.remove("on"); si = (si + 1) % ss.length; ss[si].classList.add("on"); }, 6000);
  }
  if (FOUNDER) $("#pt").innerHTML = '<img src="' + esc(FOUNDER) + '" alt="Kanchuka Chamod Amarasinghe">';

  /* ===================================================================
     Editorial gallery (home + brand pages)
     =================================================================== */
  var lb = $("#lb");
  /** Editorial image grid. items = [{src,t}], labels = fallback captions, hint = data.js key shown in the tip. */
  function gal(items, labels, hint) {
    var list = items.length ? items : labels.map(function (t) { return { t: t }; });
    return '<div class="ed">' + list.slice(0, 6).map(function (g, i) {
      return '<figure class="gi e' + (i + 1) + (g.src ? "" : " ph") + '" data-r><span class="ix">0' + (i + 1) + "</span>" + (g.src ? '<img loading="lazy" src="' + esc(g.src) + '" alt="' + esc(g.t) + '">' : "") + "<figcaption>" + esc(g.t) + "</figcaption></figure>";
    }).join("") + "</div>" + (items.length ? "" : '<p class="hint">Sample frames. Add your photos in js/data.js (' + hint + ").</p>");
  }
  $("#ed").outerHTML = gal(GALLERY, ["Graduation Portraits", "Wedding Stories", "Brand Identity", "Cinematic Preshoot", "Web Experience", "Creative Gifts"], "GALLERY").replace('<div class="ed">', '<div class="ed" id="ed">');
  document.addEventListener("click", function (e) {
    var f = e.target.closest(".gi"), im = f && $("img", f); if (!im) return;
    lb.innerHTML = '<img src="' + im.src + '" alt="' + esc(im.alt) + '">'; lb.classList.add("on");
  });
  lb.addEventListener("click", function () { lb.classList.remove("on"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.classList.remove("on"); });

  /* ===================================================================
     Building blocks
     =================================================================== */
  /** Turns a list of strings into <li> items (HTML-escaped). */
  var li = function (a) { return a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join(""); };
  /** Package card. svc = brand, name, price, items = detail list. o = {top, hot, sub, tier, cta, rv}. First `top` items show, the rest expand. */
  function card(svc, name, price, items, o) {
    o = o || {}; var top = items.slice(0, o.top || 4), rest = items.slice(o.top || 4);
    return '<div class="pk' + (o.hot ? " hot" : "") + '"' + (o.rv === false ? "" : " data-r") + ">" + (o.hot ? '<span class="flag">Most popular</span>' : "") + "<h3>" + esc(name) + '</h3><div class="pr">' + esc(price) + "</div>" + (o.sub ? '<p class="sub">' + esc(o.sub) + "</p>" : "") + "<ul>" + li(top) + "</ul>" +
      (rest.length ? '<details class="more"><summary>View all details (+' + rest.length + ")</summary><ul>" + li(rest) + "</ul></details>" : "") +
      '<button class="bk" data-pick="' + esc(svc + "|" + name + (o.tier ? "|" + o.tier : "")) + '">' + (o.cta || "Book this package") + "</button></div>";
  }
  /** Renders package groups (heading + note + cards) for RAW SHOTS / RAW MOMENTS. */
  function groups(svc, d) {
    return d.map(function (g) {
      return '<div class="band" data-r><h2>' + g[0] + '</h2><p class="note">' + g[1] + '</p></div><div class="pg">' + g[2].map(function (p) { return card(svc, p[0], p[1], p[2].split(";")); }).join("") + "</div>";
    }).join("");
  }
  /** Simple two-column price table, e.g. add-ons. */
  function tbl(t, r) {
    return '<div class="band" data-r><h2>' + t + '</h2></div><div class="tbl" data-r>' + r.map(function (x) { return "<div><span>" + x[0] + "</span><span>" + x[1] + "</span></div>"; }).join("") + "</div>";
  }
  /** Cards for services priced on request (design list, web, mart…). */
  function quote(svc, rows, btn) {
    return '<div class="pg">' + rows.map(function (r) {
      return '<div class="pk" data-r><h3>' + r[0] + '</h3><div class="pr">' + r[1] + "</div>" + (r[2] ? '<p class="sub">' + r[2] + "</p>" : "") + '<button class="bk" data-pick="' + esc(svc + "|" + r[0]) + '">' + (btn || "Enquire") + "</button></div>";
    }).join("") + "</div>";
  }
  /** Dark cover header of a brand page: image, neon lines, title, buttons, social chips. */
  function cover(k) {
    var b = BR[k], img = COVERS[k];
    var s = (b.fb ? chip(b.n + " on Facebook", b.fb) : "") + ownerSoc;
    var path = '<svg class="cvl" viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 300 C 200 100, 400 380, 600 200 S 1000 60, 1200 180"/><path class="b2" d="M0 345 C 240 160, 480 410, 700 245 S 1040 120, 1200 235"/></svg>';
    return '<section class="cover"><div class="cvbg"' + (img ? ' style="background-image:url(\'' + esc(img) + '\')"' : "") + ">" + "</div>" + path + '<div class="w cvt"><a class="back" href="#home">← All brands</a><p class="kick">' + b.tag + "</p><h1>" + b.n + '</h1><p class="lead">' + b.d + '</p><div class="cta"><button class="btn" data-svc="' + b.n + '">Enquire now</button><button class="btn ghost" data-scroll="#pr-' + k + '">View prices</button><button class="btn ghost" data-scroll="#wk-' + k + '">See work</button></div><div class="socs">' + s + "</div></div></section>";
  }
  /** "Work samples" gallery section of a brand page (images from WORK[k]). */
  function work(k, labels) {
    return '<section class="w sec2" id="wk-' + k + '"><div class="band" data-r><h2>Work samples</h2></div>' + gal(WORK[k], labels, "WORK." + k) + "</section>";
  }
  /** Bulleted terms and conditions list. */
  function terms(a) { return '<ul class="terms" data-r>' + a.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; }
  /** Assembles a full brand page: cover, prices, work samples, closing call-to-action. */
  function pageOf(k, body, labels) {
    return cover(k) + '<section class="w sec2" id="pr-' + k + '">' + body + "</section>" + work(k, labels) + '<div class="w endcta" data-r><h2>Ready to start with <em>' + BR[k].n + "</em>?</h2><button class=\"btn\" data-svc=\"" + BR[k].n + '">Enquire now</button></div>';
  }

  /* ===================================================================
     Batch photo day
     =================================================================== */
  /** RAW SHOTS "Batch Photo Day": student-count tabs, package cards, add-ons and the OUSL special package. */
  function batch() {
    var tabs = BT.map(function (t, i) { return '<button class="chip" data-bt="' + t.k + '" aria-pressed="' + (i === 0) + '">' + t.t + "</button>"; }).join("") + '<button class="chip" data-bt="sp" aria-pressed="false">Special · OUSL</button>';
    var panels = BT.map(function (t, i) {
      var cards = BN.map(function (n, j) {
        if (t.p[j] == null) return "";
        var items = BC.concat(n[1] ? n[1].split("; ") : [], ["Delivery: " + n[2]]);
        return card("RAW SHOTS", n[0], "LKR " + t.p[j].toLocaleString("en-US") + " per person", items, { rv: false, tier: t.k, cta: "Book this package" });
      }).join("");
      return '<div class="bp" data-p="' + t.k + '"' + (i ? " hidden" : "") + '><div class="pg">' + cards + "</div>" + tbl("Extra add-ons", t.a).replace(/ data-r/g, "") + "</div>";
    }).join("") + '<div class="bp" data-p="sp" hidden><div class="pg one">' + card("RAW SHOTS", "SPECIAL PACKAGE · OUSL students", "LKR 2,000 per person", BSP, { rv: false, top: 6, tier: "sp" }) + "</div></div>";
    return '<div class="band" data-r><h2>Batch Photo Day</h2><p class="note">FREE highlight video + reels included in every package. Prices per person.</p></div><div class="filters" id="bt">' + tabs + "</div>" + panels;
  }

  /* ===================================================================
     Brand pages
     =================================================================== */
  $("#shots").innerHTML = pageOf("shots", groups("RAW SHOTS", G) + tbl("Graduation add-ons", GA) + batch() + terms(["Two-location sessions can be requested for any graduation package.", "Themed or concept shoots must be requested before confirming your booking.", "Graduation photos and video add-ons are delivered online within 4–5 days after the shoot.", "Batch photo hard copies, frames and prints are arranged on the same day."]), ["Graduation Portraits", "Couple Shoots", "Group Legends", "Batch Photo Day", "Convocation Day", "Signature Shoots"]);
  $("#moments").innerHTML = pageOf("moments", '<p class="lead note2" data-r>All packages can be customised. Transportation is not included, and extra charges apply outside Colombo.</p>' + groups("RAW MOMENTS", M) + tbl("Extra add-ons", MA) + terms(["Booking: a LKR 5,000 non-refundable advance secures your date.", "Payment: 80% on or before the wedding day, 20% on album layout approval, before printing.", "Sneak peeks in 5 days, originals in an online gallery within 21 working days, album layout within 8 weeks with 2 revision rounds.", "Date changes are free with 30 days’ notice, subject to availability.", "Galleries stay active for 4 months. Bring a hard drive to collect original images."]), ["Wedding Stories", "Cinematic Preshoot", "Engagements", "Homecoming", "Bridal Portraits", "Albums and Frames"]);
  $("#graphics").innerHTML = pageOf("graphics", '<div class="band" data-r><h2>Design prices</h2><p class="note">Starting prices in LKR. Final quotes depend on scope and revisions.</p></div>' + quote("RAW GRAPHICS", GR, "Enquire") + '<div class="band" data-r><h2>Web, POS and app development</h2><p class="note">Every project is quoted to your requirements.</p></div>' + quote("RAW GRAPHICS", TECH, "Request a quote"), ["Logo Design", "Brand Identity", "Posters and Flyers", "Social Media Posts", "Brochures", "Book Covers"]);
  $("#studio").innerHTML = pageOf("studio", '<div class="band" data-r><h2>Social media management</h2><p class="note">Show up. Stand out. Stay connected. Six monthly plans.</p></div><div class="incl panel" data-r><h3>Every plan includes</h3><ul>' + li(SPI) + "</ul></div>" + '<div class="pg">' + SP.map(function (p, i) { return card("RAW STUDIO PRO", p[0], p[1], p[3].split(";"), { sub: p[2], hot: i === 2, top: 8, cta: "Choose " + p[0] }); }).join("") + '</div><p class="foot" data-r>' + SPN + "</p>", ["Social Campaigns", "Reels and Video", "Story Designs", "Page Makeovers", "Ad Creatives", "Monthly Reports"]);
  $("#digital").innerHTML = pageOf("digital", '<div class="band" data-r><h2>Digital services</h2><p class="note">Tell us what you need and we’ll send a clear quote.</p></div>' + quote("RAW DIGITAL", DG, "Request a quote"), ["Business Websites", "Landing Pages", "E-commerce", "POS Systems", "Mobile Apps", "UI Design"]);
  $("#mart").innerHTML = pageOf("mart", '<div class="band" data-r><h2>Gifts and creative products</h2><p class="note">Made for the moments that matter.</p></div>' + quote("RAW MART", MT, "Enquire"), ["Personalised Gifts", "Gift Boxes", "Custom Frames", "Occasion Sets", "Keepsakes", "Corporate Gifts"]);
  $("#bt").addEventListener("click", function (e) {
    var b = e.target.closest("[data-bt]"); if (!b) return;
    $$("[data-bt]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    $$(".bp").forEach(function (p) { p.hidden = p.dataset.p !== b.dataset.bt; });
  });

  /* ===================================================================
     Enquiry form (adapts to the chosen service)
     =================================================================== */
  var SV = Object.keys(BR).map(function (k) { return BR[k].n; });
  var ST = { svc: "RAW SHOTS" };
  var flatG = [], flatM = [], gradOpts, momOpts;
  G.forEach(function (g) { g[2].forEach(function (p) { flatG.push([p[0], p[0] + " – " + p[1]]); }); });
  var wed = {};
  M.forEach(function (g, gi) { g[2].forEach(function (p) { flatM.push([p[0], p[0] + " – " + p[1]]); wed[p[0]] = gi >= 2; }); });
  /** <option> list. Items are strings or [value,label]. */
  function opt(list, sel) { return list.map(function (o) { var v = Array.isArray(o) ? o[0] : o, t = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (v === sel ? " selected" : "") + ">" + esc(t) + "</option>"; }).join(""); }
  /** Keeps the stored form choice valid for the current option list. */
  function ens(k, list) { var vals = list.map(function (o) { return Array.isArray(o) ? o[0] : o; }); if (vals.indexOf(ST[k]) < 0) ST[k] = vals[0]; }
  /** Labelled <select> field. rr = re-render the dynamic fields when it changes. */
  function sel(k, l, list, rr) { ens(k, list); return "<label>" + l + '<select name="' + k + '" data-l="' + l + '"' + (rr ? " data-rr" : "") + ">" + opt(list, ST[k]) + "</select></label>"; }
  /** Labelled number field. */
  function num(k, l, d) { return "<label>" + l + '<input type="number" min="0" name="' + k + '" data-l="' + l + '" value="' + (ST[k] != null ? ST[k] : d) + '"></label>'; }
  /** Labelled text field. */
  function txt(k, l, ph) { return "<label>" + l + '<input name="' + k + '" data-l="' + l + '" placeholder="' + (ph || "") + '" value="' + esc(ST[k] || "") + '"></label>'; }
  /** Checkbox group. */
  function chk(k, l, list) { return '<fieldset class="ck"><legend>' + l + "</legend>" + list.map(function (o) { return '<label class="c"><input type="checkbox" name="' + k + '" data-l="' + l + '" value="' + o + '"> ' + o + "</label>"; }).join("") + "</fieldset>"; }
  /** Builds the service-specific enquiry fields (packages, enlargements, albums, plans…) for the chosen service. */
  function dyn() {
    var s = ST.svc, h = "";
    if (s === "RAW SHOTS") {
      h += sel("shoot", "Shoot type", ["Graduation shoot", "Batch photo day"], 1);
      if (ST.shoot === "Batch photo day") {
        var tiers = BT.map(function (t) { return [t.k, t.t]; }).concat([["sp", "Special package (OUSL students)"]]);
        h += sel("tier", "Number of students", tiers, 1);
        var t = BT.filter(function (x) { return x.k === ST.tier; })[0];
        var bo = t ? BN.map(function (n, j) { return t.p[j] == null ? null : [n[0], n[0] + " – LKR " + t.p[j].toLocaleString("en-US") + " pp"]; }).filter(Boolean) : [["SPECIAL", "Special package – LKR 2,000 pp"]];
        h += sel("pkg", "Package", bo) + num("count", "Students (count)", "") + chk("extra", "Optional", ["6×8 white frame per person (special package)"]);
      } else h += sel("pkg", "Package", flatG);
    } else if (s === "RAW MOMENTS") {
      h += sel("pkg", "Package", flatM, 1) + txt("loc", "Event location");
      if (wed[ST.pkg]) {
        h += '<p class="dh">Wedding options</p><div class="row3">' + ENL.map(function (e, i) { return num("enl" + i, e + " (qty)", 0); }).join("") + "</div>";
        h += '<div class="row">' + num("cards", "Thank-you cards (qty)", "") + sel("album", "Album size", ALB) + "</div>";
      }
      h += chk("extra", "Add-ons", ["Video add-on", "Drone / aerial coverage", "Additional photographer"]);
    } else if (s === "RAW GRAPHICS") {
      h += sel("pkg", "Design type", GR.map(function (r) { return [r[0], r[0] + " – " + r[1]]; }).concat(TECH.map(function (r) { return r[0]; }))) + num("qty", "Quantity", 1);
    } else if (s === "RAW STUDIO PRO") {
      h += sel("pkg", "Plan", SP.map(function (p) { return [p[0], p[0] + " – " + p[1]]; })) + txt("biz", "Business / page name") + chk("plat", "Platforms", ["Facebook", "Instagram", "TikTok", "YouTube"]);
    } else if (s === "RAW DIGITAL") {
      h += sel("pkg", "Project type", DG.map(function (r) { return r[0]; })) + txt("budget", "Budget (LKR, optional)", "e.g. 100,000") + txt("site", "Existing website (optional)");
    } else {
      h += sel("pkg", "Item", MT.map(function (r) { return r[0]; })) + '<div class="row">' + num("qty", "Quantity", 1) + txt("occ", "Occasion") + "</div>" + txt("pers", "Personalisation text");
    }
    $("#dyn").innerHTML = h;
  }
  $("#svc").innerHTML = opt(SV, ST.svc);
  var fm = $("#f");
  fm.addEventListener("change", function (e) {
    var t = e.target, n = t.name; if (!n) return;
    if (n === "svc") { ST = { svc: t.value }; dyn(); return; }
    if (t.type !== "checkbox") ST[n] = t.value;
    if (t.hasAttribute("data-rr")) { if (n === "tier") delete ST.pkg; dyn(); }
  });
  /** Opens the enquiry form with a service (and optionally a package) preselected, then scrolls to it. */
  function enquire(svc, pick) {
    var p = (pick || "").split("|"); ST = { svc: svc };
    if (p[0]) {
      if (svc === "RAW SHOTS" && p[1]) { ST.shoot = "Batch photo day"; ST.tier = p[1]; ST.pkg = p[1] === "sp" ? "SPECIAL" : p[0]; }
      else ST.pkg = p[0];
    }
    $("#svc").value = svc; dyn();
    if (location.hash === "#enquire") { $("#enquire").scrollIntoView(); } else location.hash = "#enquire";
  }
  dyn();
  fm.addEventListener("submit", function (e) {
    e.preventDefault();
    var l = ["New enquiry – RAW ZONE"], seen = {};
    $$("[name]", fm).forEach(function (el) {
      var k = el.name, lab = el.dataset.l || k; if (seen[k]) return;
      if (el.type === "checkbox") { seen[k] = 1; var v = $$('[name="' + k + '"]:checked', fm).map(function (x) { return x.value; }); if (v.length) l.push(lab + ": " + v.join(", ")); }
      else if (el.value && el.value !== "0") l.push(lab + ": " + el.value);
    });
    window.open(L(l.join("\n")), "_blank");
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-pick],[data-svc],[data-m],[data-scroll]"); if (!b) return;
    if (b.dataset.pick) { var q = b.dataset.pick.split("|"); enquire(q[0], q.slice(1).join("|")); }
    else if (b.dataset.svc) enquire(b.dataset.svc, "");
    else if (b.dataset.scroll) { var t = $(b.dataset.scroll); if (t) t.scrollIntoView(); }
    else window.open(L("Hi RAW ZONE, I’d like to book.\n" + b.dataset.m), "_blank");
  });

  /* ===================================================================
     Navigation
     =================================================================== */
  var hd = $("#hd"), bg = $("#burger");
  bg.addEventListener("click", function () { var o = hd.classList.toggle("open"); bg.setAttribute("aria-expanded", o); });
  $("#nav").addEventListener("click", function (e) { if (e.target.closest("a")) { hd.classList.remove("open"); bg.setAttribute("aria-expanded", false); } });
  addEventListener("scroll", function () { var m = document.documentElement.scrollHeight - innerHeight; $("#prog").style.setProperty("--p", m > 0 ? scrollY / m : 0); }, { passive: true });

  /* ===================================================================
     3D tilt + spotlight (brand cards, hero mark)
     =================================================================== */
  /** 3D tilt + spotlight position from the pointer (brand cards). */
  function tilt(el, e, max) {
    var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", ((x - .5) * max).toFixed(2) + "deg");
    el.style.setProperty("--rx", ((.5 - y) * max).toFixed(2) + "deg");
    el.style.setProperty("--mx", (x * r.width) + "px"); el.style.setProperty("--my", (y * r.height) + "px");
  }
  /** Resets the tilt. */
  function untilt(el) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }
  if (!calm && matchMedia("(hover:hover)").matches) {
    $$(".cat").forEach(function (c) {
      c.addEventListener("pointermove", function (e) { tilt(c, e, 7); });
      c.addEventListener("pointerleave", function () { untilt(c); });
    });
  }

  /* ===================================================================
     Hero logo: 3D glass with magnetic pointer pull
     =================================================================== */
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

  /* ===================================================================
     Motion: magnetic buttons + press feedback
     =================================================================== */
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

  /* ===================================================================
     Cursor glow (desktop)
     =================================================================== */
  if (!calm && matchMedia("(hover:hover)").matches) {
    var cur = $("#cur"), cx = -999, cy = -999, tx = -999, ty = -999;
    addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; if (cx === -999) { cx = tx; cy = ty; } }, { passive: true });
    (function loop() {
      requestAnimationFrame(loop);
      cx += (tx - cx) * .12; cy += (ty - cy) * .12;
      cur.style.setProperty("--cx", cx.toFixed(1) + "px"); cur.style.setProperty("--cy", cy.toFixed(1) + "px");
    })();
  }

  /* ===================================================================
     GSAP: intro, reveals, parallax
     =================================================================== */
  var counted = false, doneInit = false;
  /** Counts the hero statistics up from zero. */
  function counters() {
    if (counted) return; counted = true;
    $$("[data-count]").forEach(function (el) {
      var end = +el.dataset.count, suf = el.dataset.s || "", o = { v: 0 };
      if (!G_) { el.textContent = end + suf; return; }
      gsap.to(o, { v: end, duration: 1.8, ease: "power3.out", delay: .6, onUpdate: function () { el.textContent = Math.round(o.v) + suf; } });
    });
  }
  /** Registers scroll-triggered fade/slide-in for every [data-r] element inside root. */
  function reveal(root) {
    if (!G_) return;
    $$("[data-r]:not(.done)", root).forEach(function (el, i) {
      el.classList.add("done");
      var big = el.classList.contains("title");
      ScrollTrigger.create({
        trigger: el, start: "top 92%", once: true,
        onEnter: function () {
          if (big) gsap.fromTo(el, { opacity: 0, y: 50, clipPath: "inset(0 0 100% 0)" }, { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "expo.out", clearProps: "transform,clipPath" });
          else gsap.fromTo(el, { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: (i % 3) * .08, clearProps: "transform" });
        }
      });
    });
    ScrollTrigger.refresh();
  }
  /** One-time GSAP setup for the home page: intro, rotating words, spheres, parallax, process steps, footer. */
  function init() {
    if (doneInit) return; doneInit = true;
    counters();
    if (!G_) return;
    var tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to(".hero h1 .ln>span", { y: 0, duration: 1.3, stagger: .12, delay: .15 })
      .from("[data-h]", { opacity: 0, y: 28, duration: 1, stagger: .1 }, "-=.9");
    /* rotating service words */
    var wds = $(".wds"), n = wds.children.length - 1, wi = 0;
    setInterval(function () {
      if (document.hidden || !$("#home").classList.contains("on")) return;
      wi++;
      gsap.to(wds, { yPercent: -100 / (n + 1) * wi, duration: .9, ease: "power4.inOut", onComplete: function () { if (wi === n) { wi = 0; gsap.set(wds, { yPercent: 0 }); } } });
    }, 2400);
    /* 3D balls */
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
    /* white how-it-works line + steps */
    var ls = $("#ls");
    gsap.fromTo(ls, { "--f": 0 }, { "--f": 1, ease: "none", scrollTrigger: { trigger: ls, start: "top 75%", end: "bottom 60%", scrub: .4 } });
    $$(".li").forEach(function (s) {
      ScrollTrigger.create({ trigger: s, start: "top 78%", onEnter: function () { s.classList.add("on"); }, onLeaveBack: function () { s.classList.remove("on"); } });
    });
    /* footer wordmark rise + scroll-velocity skew on titles */
    gsap.fromTo("#bigt", { yPercent: 28, opacity: .15 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: "footer", start: "top bottom", end: "top 35%", scrub: true } });
    var sk = { v: 0 }, setSk = gsap.quickSetter(".title", "skewY", "deg");
    ScrollTrigger.create({ onUpdate: function (self) {
      var v = Math.max(-5, Math.min(5, self.getVelocity() / -450));
      if (Math.abs(v) > Math.abs(sk.v)) { sk.v = v; gsap.to(sk, { v: 0, duration: .9, ease: "power3", overwrite: true, onUpdate: function () { setSk(sk.v); } }); }
    } });
  }
  if (!G_) $$(".li").forEach(function (s) { s.classList.add("on"); });

  /* ===================================================================
     Extras: WhatsApp icons, footer glass tilt, text split
     =================================================================== */
  $("#wa").insertAdjacentHTML("afterbegin", ICO.WhatsApp);
  $$("[data-m]").forEach(function (b) { b.insertAdjacentHTML("afterbegin", ICO.WhatsApp); });
  var big = $("#big"), ft = $("footer"), canHover = matchMedia("(hover:hover)").matches;
  if (big && !calm && canHover) {
    ft.addEventListener("pointermove", function (e) {
      var r = ft.getBoundingClientRect();
      big.style.setProperty("--by", ((e.clientX / innerWidth - .5) * 12).toFixed(2) + "deg");
      big.style.setProperty("--bx", (((e.clientY - r.top) / r.height - .5) * -8).toFixed(2) + "deg");
    });
    ft.addEventListener("pointerleave", function () { big.style.setProperty("--bx", "0deg"); big.style.setProperty("--by", "0deg"); });
  }
  /** Splits a title into word/letter spans for the card roll and cover rise animations. */
  function split(el, cls) {
    var t = el.dataset.t || (el.dataset.t = el.textContent), n = 0;
    el.setAttribute("aria-label", t);
    el.innerHTML = t.split(" ").map(function (w) {
      return '<span class="wd" aria-hidden="true">' + w.split("").map(function (c) {
        return '<span class="' + cls + '" style="--i:' + (n++) + '">' + (cls === "ch" ? '<i data-c="' + c + '">' + c + "</i>" : c) + "</span>";
      }).join("") + "</span>";
    }).join(" ");
  }
  if (!calm) { $$(".cat h3").forEach(function (h) { split(h, "ch"); }); $$(".cover h1").forEach(function (h) { split(h, "rl"); }); }

  /* ===================================================================
     Router
     =================================================================== */
  /** Hash router: shows the matching view (home or a brand page), scrolls, sets the title, replays animations. */
  function route() {
    var raw = (location.hash || "#home").slice(1), el = document.getElementById(raw);
    var h = el && el.classList.contains("view") ? raw : "home", v = $("#" + h);
    $$(".view").forEach(function (x) { x.classList.toggle("on", x.id === h); });
    reveal(v);
    if (h === "home") init();
    if (h === "home" && raw !== "home" && el) el.scrollIntoView(); else scrollTo(0, 0);
    var h1 = $("#" + h + " h1");
    document.title = h === "home" ? "RAW ZONE – The Creative Hub" : "RAW ZONE – " + (h1.dataset.t || h1.textContent);
    if (!calm && h !== "home") { h1.classList.remove("go"); void h1.offsetWidth; h1.classList.add("go"); }
    if (G_) {
      if (h !== "home") gsap.fromTo(v, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, ease: "power3.out", clearProps: "transform" });
      setTimeout(function () { ScrollTrigger.refresh(); }, 150);
    }
  }
  addEventListener("hashchange", route); route();
})();
