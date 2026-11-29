(function () {
  var D = window.CAFE_DATA;
  if (!D) return;

  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  var page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");

  // ---- Drawn item art (inline SVG, no photos, no people) ----
  function itemArt(kind, label) {
    var bg = '<rect width="300" height="200" fill="#f6ead6"/>';
    var art = "";
    if (kind === "coffee") {
      art =
        '<path d="M95 70 q5 -12 10 0 q5 -12 10 0 q5 -12 10 0" fill="none" stroke="#a8a29e" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M90 95 L210 95 L195 165 Q150 180 105 165 Z" fill="#fff" stroke="#6f4e37" stroke-width="4"/>' +
        '<path d="M210 105 q30 5 0 35 q-15 8 -25 0" fill="none" stroke="#6f4e37" stroke-width="4"/>' +
        '<ellipse cx="150" cy="175" rx="70" ry="8" fill="#e7d6bd"/>' +
        '<rect x="90" y="95" width="120" height="14" fill="#6f4e37" opacity="0.85"/>';
    } else if (kind === "juice") {
      art =
        '<path d="M110 60 L190 60 L180 170 L120 170 Z" fill="#fff" stroke="#c2410c" stroke-width="4"/>' +
        '<path d="M114 95 L186 95 L180 165 L120 165 Z" fill="#fb923c"/>' +
        '<line x1="165" y1="40" x2="185" y2="85" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>' +
        '<circle cx="150" cy="80" r="12" fill="#fde68a" stroke="#f59e0b" stroke-width="3"/>' +
        '<ellipse cx="150" cy="175" rx="70" ry="8" fill="#e7d6bd"/>';
    } else if (kind === "ful") {
      art =
        '<ellipse cx="150" cy="172" rx="80" ry="8" fill="#e7d6bd"/>' +
        '<path d="M70 105 L230 105 Q225 165 150 170 Q75 165 70 105 Z" fill="#fff" stroke="#6f4e37" stroke-width="4"/>' +
        '<ellipse cx="150" cy="105" rx="80" ry="14" fill="#8a5a2b" stroke="#6f4e37" stroke-width="4"/>' +
        '<circle cx="120" cy="103" r="6" fill="#a97142"/><circle cx="150" cy="108" r="6" fill="#a97142"/><circle cx="178" cy="102" r="6" fill="#a97142"/>' +
        '<path d="M110 100 q40 -10 80 0" fill="none" stroke="#facc15" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="190" cy="98" r="5" fill="#dc2626"/>';
    } else if (kind === "taamia") {
      art =
        '<ellipse cx="150" cy="172" rx="85" ry="8" fill="#e7d6bd"/>' +
        '<circle cx="105" cy="140" r="28" fill="#a16207" stroke="#78350f" stroke-width="3"/>' +
        '<circle cx="195" cy="140" r="28" fill="#a16207" stroke="#78350f" stroke-width="3"/>' +
        '<circle cx="150" cy="105" r="30" fill="#b7791f" stroke="#78350f" stroke-width="3"/>' +
        '<circle cx="140" cy="98" r="3" fill="#fde68a"/><circle cx="160" cy="112" r="3" fill="#fde68a"/><circle cx="100" cy="135" r="3" fill="#fde68a"/><circle cx="202" cy="146" r="3" fill="#fde68a"/>';
    } else if (kind === "sandwich") {
      art =
        '<ellipse cx="150" cy="172" rx="85" ry="8" fill="#e7d6bd"/>' +
        '<path d="M70 120 Q150 50 230 120 Z" fill="#e9c78a" stroke="#a16207" stroke-width="4"/>' +
        '<path d="M75 125 Q110 140 150 125 Q190 140 225 125 L225 138 Q190 150 150 138 Q110 150 75 138 Z" fill="#4d7c0f"/>' +
        '<path d="M70 140 L230 140 Q225 168 150 168 Q75 168 70 140 Z" fill="#e9c78a" stroke="#a16207" stroke-width="4"/>';
    } else if (kind === "meal") {
      art =
        '<ellipse cx="150" cy="172" rx="95" ry="9" fill="#e7d6bd"/>' +
        '<ellipse cx="150" cy="130" rx="95" ry="38" fill="#fff" stroke="#6f4e37" stroke-width="4"/>' +
        '<ellipse cx="115" cy="128" rx="30" ry="16" fill="#8a5a2b"/>' +
        '<circle cx="180" cy="118" r="14" fill="#a16207"/><circle cx="196" cy="136" r="14" fill="#a16207"/><circle cx="170" cy="140" r="14" fill="#b7791f"/>' +
        '<path d="M80 150 q20 8 40 0" fill="none" stroke="#4d7c0f" stroke-width="6" stroke-linecap="round"/>';
    } else {
      art =
        '<ellipse cx="150" cy="165" rx="80" ry="10" fill="#e7d6bd"/>' +
        '<path d="M80 155 L220 155 L150 85 Z" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>' +
        '<path d="M150 85 L220 155 L220 138 L150 100 Z" fill="#f9a8d4" opacity="0.8"/>' +
        '<circle cx="185" cy="130" r="9" fill="#dc2626"/>' +
        '<circle cx="150" cy="145" r="9" fill="#dc2626"/>';
    }
    return '<svg viewBox="0 0 300 200" role="img" aria-label="رسم توضيحي: ' + (label || "صنف") + '">' + bg + art + "</svg>";
  }

  // ---- Shared header + footer ----
  var nav = [
    ["index.html", "الرئيسية"],
    ["menu.html", "المنيو"],
    ["about.html", "عن المطعم"],
    ["contact.html", "تواصل معنا"]
  ];
  var headerEl = $("[data-header]");
  if (headerEl) {
    var header = document.createElement("header");
    header.className = "site-header";
    var wrap = document.createElement("div");
    wrap.className = "wrap header-inner";
    var brand = document.createElement("a");
    brand.className = "brand";
    brand.href = "index.html";
    brand.textContent = D.cafe.name;
    var navEl = document.createElement("nav");
    navEl.className = "main-nav";
    navEl.setAttribute("aria-label", "التنقل الرئيسي");
    nav.forEach(function (n) {
      var a = document.createElement("a");
      a.href = n[0];
      a.textContent = n[1];
      if (n[0].replace(/\.html$/, "") === page) a.className = "active";
      navEl.appendChild(a);
    });
    var cta = document.createElement("a");
    cta.className = "btn btn-wa header-cta";
    cta.href = D.contact.whatsapp;
    cta.target = "_blank";
    cta.rel = "noopener";
    cta.textContent = "اطلب على واتساب";
    wrap.appendChild(brand);
    wrap.appendChild(navEl);
    wrap.appendChild(cta);
    header.appendChild(wrap);
    headerEl.replaceWith(header);
  }

  var footerEl = $("[data-footer]");
  if (footerEl) {
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    var fwrap = document.createElement("div");
    fwrap.className = "wrap";
    var b = document.createElement("p");
    b.className = "footer-brand";
    b.textContent = D.cafe.name;
    var ar = document.createElement("p");
    ar.className = "demo-line";
    ar.textContent = D.footerDemoAr;
    var en = document.createElement("p");
    en.className = "demo-line demo-en";
    en.dir = "ltr";
    en.textContent = D.footerDemoEn;
    fwrap.appendChild(b);
    fwrap.appendChild(ar);
    fwrap.appendChild(en);
    footer.appendChild(fwrap);
    footerEl.replaceWith(footer);
  }

  // ---- Copy fills ----
  function setText(sel, val) {
    var el = $(sel);
    if (el && val !== undefined) el.textContent = val;
  }
  setText("[data-cafe-tagline]", D.cafe.tagline);
  setText("[data-hero-title]", D.cafe.heroTitle);
  setText("[data-hero-sub]", D.cafe.heroSub);
  setText("[data-hero-cta-menu]", D.cafe.heroCtaMenu);
  setText("[data-hero-cta-order]", D.cafe.heroCtaOrder);
  setText("[data-about-title]", D.about.title);
  setText("[data-about-story]", D.about.story);
  setText("[data-address]", D.contact.address);
  setText("[data-map-note]", D.contact.mapNote);
  $all("[data-wa-order]").forEach(function (a) {
    a.href = D.contact.whatsapp;
  });
  var mapsLink = $("[data-maps-link]");
  if (mapsLink) mapsLink.href = D.contact.mapsLink;
  var heroArt = $("[data-hero-art]");
  if (heroArt) heroArt.innerHTML = itemArt("ful", "طبق فول");

  $all("[data-hours]").forEach(function (ul) {
    D.hours.forEach(function (h) {
      var li = document.createElement("li");
      var s = document.createElement("span");
      s.textContent = h.days;
      var t = document.createElement("strong");
      t.textContent = h.time;
      li.appendChild(s);
      li.appendChild(t);
      ul.appendChild(li);
    });
  });

  var contactWrap = $("[data-contact]");
  if (contactWrap) {
    [
      ["الهاتف:", D.contact.phone, D.contact.phoneHref],
      ["واتساب:", "اطلب من واتساب", D.contact.whatsapp],
      ["البريد الإلكتروني:", D.contact.email, "mailto:" + D.contact.email],
      ["العنوان:", D.contact.address, null],
      ["فيسبوك:", "بيت الفول (تجريبي)", D.contact.facebook],
      ["انستجرام:", "بيت الفول (تجريبي)", D.contact.instagram]
    ].forEach(function (row) {
      var li = document.createElement("li");
      var strong = document.createElement("strong");
      strong.textContent = row[0] + " ";
      li.appendChild(strong);
      if (row[2]) {
        var a = document.createElement("a");
        a.textContent = row[1];
        a.href = row[2];
        if (row[2].indexOf("http") === 0) { a.target = "_blank"; a.rel = "noopener"; }
        li.appendChild(a);
      } else {
        li.appendChild(document.createTextNode(row[1]));
      }
      contactWrap.appendChild(li);
    });
  }

  var valuesWrap = $("[data-values]");
  if (valuesWrap) {
    D.about.values.forEach(function (v) {
      var div = document.createElement("div");
      div.className = "value-card";
      var h = document.createElement("h3");
      h.textContent = v.title;
      var p = document.createElement("p");
      p.textContent = v.text;
      div.appendChild(h);
      div.appendChild(p);
      valuesWrap.appendChild(div);
    });
  }

  function orderLink(item) {
    var a = document.createElement("a");
    a.className = "btn btn-wa";
    a.textContent = "اطلب على واتساب";
    a.target = "_blank";
    a.rel = "noopener";
    a.href = D.contact.whatsapp + "?text=" + encodeURIComponent("مرحبًا، عايز أطلب: " + item.name + " — " + item.price + " ج.م");
    return a;
  }

  // ---- Featured (home) ----
  var featWrap = $("[data-featured]");
  if (featWrap) {
    D.featured.forEach(function (id) {
      var item = D.items.find(function (x) { return x.id === id; });
      if (!item) return;
      var card = document.createElement("article");
      card.className = "item-card";
      var art = document.createElement("div");
      art.className = "item-art";
      art.innerHTML = itemArt(item.art, item.name);
      var body = document.createElement("div");
      body.className = "item-body";
      if (item.badge) {
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = item.badge;
        body.appendChild(badge);
      }
      var h = document.createElement("h3");
      h.textContent = item.name;
      var desc = document.createElement("p");
      desc.className = "item-desc";
      desc.textContent = item.desc;
      var price = document.createElement("p");
      price.className = "item-price";
      price.textContent = item.price + " ج.م";
      body.appendChild(h);
      body.appendChild(desc);
      body.appendChild(price);
      body.appendChild(orderLink(item));
      card.appendChild(art);
      card.appendChild(body);
      featWrap.appendChild(card);
    });
  }

  // ---- E-menu page ----
  var filtersWrap = $("[data-filters]");
  var menuWrap = $("[data-menu]");
  var emptyNote = $("[data-empty]");
  if (filtersWrap && menuWrap) {
    var active = "all";
    D.sections.forEach(function (s) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "filter-tab";
      b.textContent = s.label;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", s.id === active ? "true" : "false");
      b.dataset.sec = s.id;
      b.addEventListener("click", function () {
        active = s.id;
        $all(".filter-tab").forEach(function (t) {
          t.setAttribute("aria-selected", t.dataset.sec === active ? "true" : "false");
        });
        renderMenu();
      });
      filtersWrap.appendChild(b);
    });

    function renderMenu() {
      menuWrap.innerHTML = "";
      var shown = 0;
      D.sections.filter(function (s) { return s.id !== "all"; }).forEach(function (sec) {
        if (active !== "all" && active !== sec.id) return;
        var items = D.items.filter(function (d) { return d.section === sec.id; });
        if (!items.length) return;
        shown += items.length;
        var h = document.createElement("h2");
        h.className = "menu-section-title";
        h.textContent = sec.label;
        var grid = document.createElement("div");
        grid.className = "menu-list-items";
        items.forEach(function (item) {
          var row = document.createElement("div");
          row.className = "menu-item";
          var art = document.createElement("div");
          art.className = "item-art";
          art.innerHTML = itemArt(item.art, item.name);
          var left = document.createElement("div");
          var name = document.createElement("h3");
          name.textContent = item.name;
          var desc = document.createElement("p");
          desc.textContent = item.desc;
          left.appendChild(name);
          left.appendChild(desc);
          var price = document.createElement("span");
          price.className = "item-price";
          price.textContent = item.price + " ج.م";
          var link = orderLink(item);
          link.className = "order-link";
          link.textContent = "اطلب " + item.name + " على واتساب";
          row.appendChild(art);
          row.appendChild(left);
          row.appendChild(price);
          row.appendChild(link);
          grid.appendChild(row);
        });
        menuWrap.appendChild(h);
        menuWrap.appendChild(grid);
      });
      emptyNote.hidden = shown > 0;
    }
    renderMenu();
  }
})();
