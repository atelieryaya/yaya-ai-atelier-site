(function () {
  "use strict";
  var works = window.WORKS || [];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---- Portfolio（featured: true の作品） ---- */
  var featured = works.filter(function (w) { return w.featured; })[0];
  var card = document.getElementById("featured-card");
  if (card && featured) {
    var img = el("img", "cover");
    img.src = featured.image;
    img.alt = featured.title + " 表紙";
    card.appendChild(img);

    var body = el("div", "featured-body");
    if (featured.status) body.appendChild(el("p", "featured-status", featured.status));
    body.appendChild(el("h2", "featured-title", featured.title));
    if (featured.reading) body.appendChild(el("p", "featured-reading", featured.reading));
    if (featured.description) body.appendChild(el("p", "featured-desc", featured.description));
    var links = el("div", "featured-links");
    (featured.links || []).forEach(function (l) {
      var a = el("a", "btn btn-" + (l.style || "dark"), l.label);
      a.href = l.url; a.target = "_blank"; a.rel = "noopener";
      links.appendChild(a);
    });
    body.appendChild(links);
    card.appendChild(body);
  } else if (card) {
    card.closest("section").hidden = true;
  }

  /* ---- Projects ---- */
  var grid = document.getElementById("project-grid");
  if (grid) {
    works.filter(function (w) { return !w.featured; }).forEach(function (w) {
      var c = el(w.url ? "a" : "div", "project-card");
      if (w.url) { c.href = w.url; c.target = "_blank"; c.rel = "noopener"; }
      var img = el("img");
      img.src = w.image; img.alt = ""; img.loading = "lazy";
      c.appendChild(img);
      var t = el("div", "project-text");
      t.appendChild(el("h3", "project-title", w.title));
      if (w.description) t.appendChild(el("p", "project-desc", w.description));
      c.appendChild(t);
      grid.appendChild(c);
    });
  }

  /* ---- メニュー ---- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    menu.hidden = !open;
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () { setMenu(menu.hidden); });
    menu.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* ---- お問い合わせフォーム（Web3Forms） ---- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("contact-note");
      var btn = form.querySelector("button[type='submit']");
      btn.disabled = true;
      note.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          note.textContent = data.success
            ? "Thanks for submitting!"
            : "送信に失敗しました。時間をおいて再度お試しいただくか、メールでご連絡ください。";
          if (data.success) form.reset();
        })
        .catch(function () {
          note.textContent = "送信に失敗しました。時間をおいて再度お試しいただくか、メールでご連絡ください。";
        })
        .finally(function () { btn.disabled = false; });
    });
  }
})();
