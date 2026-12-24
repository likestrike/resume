/* 심은성 포트폴리오 — gate.js
   1) 뷰 라우터: 대문(home) / 이력서(resume) / 포트폴리오(sites). <html data-view>, [data-view-panel], 해시 라우팅(hashchange → 뒤로 가기)
      - 해시 없음·#home → 대문, #resume → 이력서, #sites → 포트폴리오, 그 밖의 #id → 그 요소가 든 뷰를 켜고 그 위치로
      - id="home|resume|sites" 요소는 만들지 않는다(Lenis anchors가 스크롤하려 들지 않게)
      - 이력서 뷰는 처음 보일 때 ResumeView.show()로 지연 초기화(js/main.js), 떠날 때 ResumeView.hide()
   2) 공통 상단 바: 탭 활성(aria-current), .is-scrolled, 테마 전환(localStorage), 이메일 복사
   3) 대문 렌더링(window.RESUME, window.SITES, window.TECH), 포트폴리오: 기술 포트폴리오(window.TECH: 카드 + 상세 패널) · AI로 만든 사이트(window.SITES: 카테고리 필터 + 카드)
*/
(function () {
  "use strict";
  var EN = document.documentElement.lang === "en";
  function t(ko, en) { return EN ? en : ko; }

  var R = window.RESUME, S = window.SITES || { intro: "", items: [] };
  var T = window.TECH, TI = T && T.items ? T.items : [];
  var root = document.documentElement;
  var VIEWS = { home: 1, resume: 1, sites: 1 };
  var NAME = R && R.basics ? R.basics.name : "";
  var TITLES = {
    home: NAME + t(" — 이력서와 포트폴리오", " — Resume and Portfolio"),
    resume: NAME + t(" 이력서 · 경력기술서", " — Resume · Project Experience"),
    sites: NAME + t(" 포트폴리오 · 기술 포트폴리오 · AI로 만든 사이트", " — Portfolio · Tech Portfolio · AI-Built Sites")
  };
  var FOCUS = { home: "gate-title", resume: "experience", sites: "sites-title" };
  var ALL = t("전체", "All");
  var ITEMS = (S.items || []).filter(function (it) { return it && it.id; });

  /* ---------- helpers ---------- */
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === "class") el.className = attrs[k];
      else if (k === "text") el.textContent = attrs[k];
      else el.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    }
    if (children != null) (Array.isArray(children) ? children : [children]).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return el;
  }
  function $(sel, r) { return (r || document).querySelector(sel); }
  function $$(sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); }
  var HANGUL = /[ㄱ-ㆎ가-힣]/;
  function tagMonoKr(r) { $$(".mono, .tag, .badge", r).forEach(function (el) { el.classList.toggle("mono-kr", HANGUL.test(el.textContent)); }); }
  /* 대표 이미지: 고정 비율 상자 + 실패하면 상자에 도메인 라벨만 남김 */
  function media(it, cls, lazy) {
    var box = h("span", { class: cls + (it.image ? "" : " is-empty") }, h("span", { class: "sites-media-label mono", text: it.domain || it.name }));
    if (it.image) {
      var img = h("img", { src: it.image, alt: lazy ? it.name + t(" 대표 이미지", " cover image") : "", width: it.imageW || 1200, height: it.imageH || 630, loading: lazy ? "lazy" : null, decoding: "async" });
      img.addEventListener("error", function () { img.remove(); box.classList.add("is-empty"); });
      box.appendChild(img);
    }
    return box;
  }

  /* ---------- footer (전 뷰 공통) ---------- */
  if (R) {
    $$(".site-footer [data-bind]").forEach(function (el) { el.textContent = R.basics.name; });
    var fe = $('[data-slot="footer-email"]');
    if (fe) { fe.href = "mailto:" + R.basics.email; fe.textContent = R.basics.email; }
  }

  /* ==================================================================
     대문
     ================================================================== */
  function gate(name) { return $('[data-gate="' + name + '"]'); }
  if (R) {
    var EXP = R.experience.slice().sort(function (a, b) { return a.order - b.order; });
    var cur = EXP[EXP.length - 1];
    gate("name").textContent = R.basics.name;
    gate("headline").textContent = R.basics.headline;
    var gst = gate("stack"); if (gst) gst.textContent = (R.basics.headlineStack || []).join(" · ");
    // 요약 문단(문장마다 한 문단)을 줄을 나눠 모두 보여 준다
    R.summary.paragraphs.forEach(function (t) { gate("lede").appendChild(h("span", { class: "gate-lede-line", text: t })); });
    var curTitle = (cur.department ? cur.department + " " : "") + cur.cardTitle;
    gate("badge").appendChild(h("span", { class: "badge-dot", "aria-hidden": "true", text: "●" }));
    gate("badge").appendChild(document.createTextNode(" " + curTitle + " · " + cur.companyShort));

    function stat(value, label) { return h("span", { class: "gate-stat" }, [h("b", { class: "gate-stat-val", text: value }), h("span", { class: "gate-stat-label mono", text: label })]); }
    var total = R.overview.career.total.replace(/^총\s*/, "");
    var gs = gate("resume-stats");
    [stat(total, t("총 경력", "Total experience")), stat(String(EXP.length), t("회사", "Companies")), stat(String(R.portfolio.cases.length), t("프로젝트", "Projects"))].forEach(function (s) { gs.appendChild(s); });
    // 들어 있는 섹션 = 이력서 섹션 내비와 같은 목록
    var toc = gate("resume-toc");
    $$(".topnav a").forEach(function (a, i) {
      toc.appendChild(h("span", { class: "gate-toc-row" }, [h("span", { class: "mono gate-toc-no", text: (i < 9 ? "0" : "") + (i + 1) }), h("span", { text: a.textContent })]));
    });

    var ss = gate("sites-stats");
    if (TI.length) ss.appendChild(stat(String(TI.length), t("기술 포트폴리오", "Tech portfolio")));
    ss.appendChild(stat(String(ITEMS.length), t("사이트", "Sites")));
    var thumbs = gate("thumbs");
    var withImg = ITEMS.filter(function (it) { return it.image; }).slice(0, 5);
    thumbs.classList.add("gate-thumbs--n" + withImg.length);
    withImg.forEach(function (it) { thumbs.appendChild(media(it, "gate-thumb", false)); });
    tagMonoKr($('[data-view-panel="home"]'));
  }

  /* ==================================================================
     포트폴리오 ① 기술 포트폴리오 (window.TECH, data/build_tech.py 생성물) — 카드 + 상세 패널
     ================================================================== */
  var techIntro = $('[data-tech="intro"]');
  techIntro.textContent = T ? T.intro : "";
  techIntro.hidden = !TI.length;
  $('[data-tech="group"]').hidden = !TI.length;
  $('[data-tech="count"]').textContent = String(TI.length);
  $('[data-sites="count"]').textContent = "/ " + (TI.length ? TI.length + " tech · " : "") + ITEMS.length + " sites";
  var techGrid = $('[data-tech="grid"]');
  function techFig(it, cls) {
    var box = h("span", { class: cls });
    // 같은 구조도가 카드와 패널에 함께 있으므로 패널 쪽 marker id 를 바꿔 중복을 피한다
    box.innerHTML = cls === "site-media tech-fig" ? it.figure : it.figure.replace(/([#"])ah(\d+)\b/g, "$1ahd$2");
    return box;
  }
  TI.forEach(function (it) {
    var btn = h("button", { type: "button", class: "site-link tech-open", "aria-haspopup": "dialog" }, it.name);
    btn.addEventListener("click", function () { openTech(it, btn); });
    var stats = (it.stats || []).slice(0, 3);
    techGrid.appendChild(h("li", { class: "site-card tech-card" + (it.featured ? " is-featured" : "") }, [
      it.image ? media(it, "site-media", true) : it.featured && it.figure ? techFig(it, "site-media tech-fig") : null,
      h("div", { class: "site-body" }, [
        h("p", { class: "site-meta" }, [h("span", { class: "mono site-domain", text: it.no }), it.tag ? h("span", { class: "badge badge--sm site-cat", text: it.tag }) : null]),
        h("h3", { class: "site-name" }, btn),
        h("p", { class: "site-summary", text: it.featured ? it.meta : it.summary }),
        stats.length ? h("dl", { class: "tech-stats" }, stats.map(function (s) { return h("div", null, [h("dt", { text: s.lbl }), h("dd", { text: s.num })]); })) : null,
        it.points ? h("ul", { class: "site-points" }, it.points.map(function (p) { return h("li", { text: p }); })) : null,
        it.tags ? h("ul", { class: "tags site-tags", "aria-label": t("주요 기술", "Key tech") }, it.tags.map(function (x) { return h("li", { class: "tag", text: x }); })) : null,
        h("p", { class: "site-open", "aria-hidden": "true" }, [t("자세히 보기 ", "View details "), h("span", { class: "site-open-arrow", text: "→" })])
      ])
    ]));
  });

  /* 상세 패널: 이력서(main.js)와 같은 .detail-layer DOM 을 쓴다. main.js 리스너는 자기 isOpen 일 때만, 여기 리스너는 techBtn 이 있을 때만 동작 */
  var layer = $("[data-detail-layer]"), panel = $("[data-detail-panel]"), dContent = $("[data-detail-content]");
  var dScroll = $("[data-detail-scroll]"), dClose = $("[data-detail-close]"), page = $("#page");
  var techBtn = null;
  function lenisCall(m) { var L = window.ResumeView && window.ResumeView.lenis; if (L) L[m](); }
  function openTech(it, btn) {
    if (!layer.hidden) return;
    techBtn = btn;
    dContent.innerHTML = "";
    var fig = null, figBox = null;
    if (it.figure) {
      figBox = techFig(it, "tech-fig-scroll");
      fig = h("figure", { class: "tech-detail-fig" }, [figBox, it.caption ? h("figcaption", { class: "tech-cap", text: it.caption }) : null]);
    }
    var bodyEl = h("div", { class: "tech-body" });
    bodyEl.innerHTML = it.html;
    [h("p", { class: "d-period mono" }, it.no + (it.tag ? " · " + it.tag : "")),
      h("h2", { class: "d-company", id: "detail-title", text: it.name }),
      it.meta ? h("p", { class: "d-legal", text: it.meta }) : null,
      fig, bodyEl].forEach(function (n) { if (n) dContent.appendChild(n); });
    tagMonoKr(dContent);
    $("[data-detail-file]").textContent = "portfolio/" + it.id + ".md";
    layer.classList.add("is-tech");
    layer.hidden = false;
    dScroll.scrollTop = 0;
    // 좁은 화면에서 구조도가 가로로 넘칠 때만 키보드로 스크롤할 수 있게
    if (figBox && figBox.scrollWidth > figBox.clientWidth) { figBox.tabIndex = 0; figBox.setAttribute("role", "region"); figBox.setAttribute("aria-label", t("구조도 (가로 스크롤)", "Diagram (scrolls sideways)")); }
    page.setAttribute("inert", "");
    root.style.overflow = "hidden";
    lenisCall("stop");
    dClose.focus({ preventScroll: true });
  }
  function closeTech(restore) {
    if (!techBtn) return;
    var b = techBtn;
    techBtn = null;
    layer.hidden = true;
    layer.classList.remove("is-tech");
    dContent.innerHTML = "";
    page.removeAttribute("inert");
    root.style.overflow = "";
    lenisCall("start");
    if (restore) b.focus({ preventScroll: true });
  }
  dClose.addEventListener("click", function () { closeTech(true); });
  $("[data-detail-backdrop]").addEventListener("click", function () { closeTech(true); });
  document.addEventListener("keydown", function (ev) {
    if (!techBtn) return;
    if (ev.key === "Escape") { ev.preventDefault(); closeTech(true); return; }
    if (ev.key === "Tab") {
      var f = $$('button, a[href], [tabindex]:not([tabindex="-1"])', panel).filter(function (x) { return x.offsetParent !== null; });
      var first = f[0], last = f[f.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      else if (!panel.contains(document.activeElement)) { ev.preventDefault(); first.focus(); }
    }
  });

  /* ==================================================================
     포트폴리오 ② AI로 만든 사이트 (window.SITES)
     ================================================================== */
  var grid = $('[data-sites="grid"]'), filterHost = $('[data-sites="filter"]'), live = $('[data-sites="live"]');
  $('[data-sites="intro"]').textContent = S.intro || "";
  $('[data-sites="n"]').textContent = String(ITEMS.length);
  var cards = ITEMS.map(function (it) {
    var hasUrl = !!(it.url && /^https?:\/\//.test(it.url));
    var nameEl = hasUrl
      ? h("a", { class: "site-link", href: it.url, target: "_blank", rel: "noopener" }, [it.name, h("span", { class: "visually-hidden", text: t(" (새 탭에서 사이트 열기)", " (opens the site in a new tab)") })])
      : h("span", { text: it.name });
    var points = it.points && it.points.length ? h("ul", { class: "site-points" }, it.points.map(function (p) { return h("li", { text: p }); })) : null;
    var tagsEl = it.tags && it.tags.length ? h("ul", { class: "tags site-tags", "aria-label": t("사용 기술", "Tech used") }, it.tags.map(function (t) { return h("li", { class: "tag", text: t }); })) : null;
    var card = h("li", { class: "site-card" + (hasUrl ? " has-link" : ""), "data-category": it.category || "" }, [
      media(it, "site-media", true),
      h("div", { class: "site-body" }, [
        h("p", { class: "site-meta" }, [h("span", { class: "mono site-domain", text: it.domain || "" }), it.category ? h("span", { class: "badge badge--sm site-cat", text: it.category }) : null]),
        h("h3", { class: "site-name" }, nameEl),
        it.summary ? h("p", { class: "site-summary", text: it.summary }) : null,
        points, tagsEl,
        hasUrl ? h("p", { class: "site-open", "aria-hidden": "true" }, [t("사이트 열기 ", "Open site "), h("span", { class: "site-open-arrow", text: "↗" })]) : null
      ])
    ]);
    grid.appendChild(card);
    return { el: card, it: it };
  });
  var cats2 = [ALL];
  ITEMS.forEach(function (it) { if (it.category && cats2.indexOf(it.category) < 0) cats2.push(it.category); });
  var chips = cats2.map(function (c, i) {
    var n = i === 0 ? ITEMS.length : ITEMS.filter(function (it) { return it.category === c; }).length;
    var b = h("button", { type: "button", class: "chip", "aria-pressed": i === 0 ? "true" : "false", "data-cat": c }, [c, h("span", { class: "chip-n mono", text: String(n) })]);
    b.addEventListener("click", function () { applyFilter(c); });
    filterHost.appendChild(b);
    return b;
  });
  function applyFilter(c) {
    var all = c === ALL, shown = 0;
    chips.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cat") === c ? "true" : "false"); });
    cards.forEach(function (cd) {
      var on = all || cd.it.category === c;
      cd.el.hidden = !on;
      cd.el.classList.toggle("is-featured", all && !!cd.it.featured);
      if (on) shown++;
    });
    live.textContent = t(c + " " + shown + "개 사이트", c + ": " + shown + (shown === 1 ? " site" : " sites"));
  }
  applyFilter(ALL);
  live.textContent = "";
  tagMonoKr($('[data-view-panel="sites"]'));

  /* ==================================================================
     뷰 라우터
     ================================================================== */
  var current = null;
  var tabs = $$("[data-view-link]");
  var skip = $("[data-skip-link]");

  function resolve() {
    var id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { id = location.hash.slice(1); }
    if (!id || id === "home") return { view: "home" };
    if (VIEWS[id]) return { view: id };
    var el = document.getElementById(id);
    var panel = el && el.closest("[data-view-panel]");
    if (panel) return { view: panel.getAttribute("data-view-panel"), el: el };
    return { view: "home" };
  }

  function scrollTop() {
    var L = window.ResumeView && window.ResumeView.lenis;
    if (L) { L.resize(); L.scrollTo(0, { immediate: true, force: true }); }
    window.scrollTo(0, 0);
  }

  function setView(v, el, focus) {
    var changed = v !== current;
    closeTech(false); // 뒤로 가기 등으로 뷰가 바뀌면 기술 상세 패널을 닫는다
    if (changed && current === "resume" && window.ResumeView) window.ResumeView.hide();
    current = v;
    root.setAttribute("data-view", v);
    tabs.forEach(function (a) {
      if (!a.classList.contains("viewtab")) return;
      if (a.getAttribute("data-view-link") === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.title = TITLES[v];
    skip.setAttribute("href", "#" + FOCUS[v]);
    if (changed) scrollTop(); // 맨 위에서 refresh 하도록 먼저 올림
    if (v === "resume" && changed && window.ResumeView) window.ResumeView.show(); // display가 켜진 뒤 → 측정값 정상
    if (el && v === "resume" && window.ResumeView) window.ResumeView.scrollTo(el);
    else if (el) { scrollTop(); el.scrollIntoView(); }
    else scrollTop();
    if (focus) {
      var f = document.getElementById(v === "resume" ? "hero-name" : FOCUS[v]);
      if (f) { if (!f.hasAttribute("tabindex")) f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); }
    }
    onScroll();
  }

  function route(initial) {
    var r = resolve();
    // 같은 뷰 안의 앵커(#case-…, #skills 등)는 기존 동작(브라우저/Lenis)에 맡긴다
    if (!initial && r.view === current && r.el) return;
    setView(r.view, r.el, !initial && !r.el);
    // 첫 진입 앵커(#experience 등): 웹폰트가 늦게 적용되면 위치가 밀리므로 폰트 로딩 뒤(ScrollTrigger refresh 다음) 한 번 더 맞춘다
    //  (브라우저 기본 조각 스크롤도 load 무렵 scroll-padding 기준으로 다시 움직인다)
    if (initial && r.el) {
      var touched = false;
      var mark = function () { touched = true; };
      ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (t) { window.addEventListener(t, mark, { once: true, passive: true, capture: true }); });
      var again = function () {
        requestAnimationFrame(function () {
          if (touched || current !== r.view) return;
          if (r.view === "resume" && window.ResumeView) window.ResumeView.scrollTo(r.el); else r.el.scrollIntoView();
        });
      };
      if (document.readyState === "complete") again(); else window.addEventListener("load", again, { once: true });
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    }
  }

  // 지금 뷰의 탭을 다시 누르면 맨 위로 (해시가 같으면 hashchange가 안 생김)
  tabs.forEach(function (a) {
    a.addEventListener("click", function (ev) {
      var v = a.getAttribute("data-view-link");
      if (v === current && location.hash === "#" + v) { ev.preventDefault(); setView(v, null, true); }
    });
  });
  // KOR/ENG 전환: 지금 보던 뷰·위치(해시)를 그대로 넘긴다
  $$("[data-lang-link]").forEach(function (a) { a.addEventListener("click", function () { a.hash = location.hash; }); });
  window.addEventListener("hashchange", function () { route(false); });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- top bar: is-scrolled ---------- */
  var topbar = $("[data-topbar]"), scrolled = null;
  function onScroll() {
    var s = window.scrollY > 40;
    if (s !== scrolled) { scrolled = s; topbar.classList.toggle("is-scrolled", s); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- theme ---------- */
  var themeBtn = $("[data-theme-toggle]");
  function paintTheme() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? t("라이트 테마로 전환", "Switch to light theme") : t("다크 테마로 전환", "Switch to dark theme"));
    themeBtn.setAttribute("title", dark ? t("라이트 테마", "Light theme") : t("다크 테마", "Dark theme"));
  }
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintTheme();
  });
  paintTheme();

  /* ---------- email copy ---------- */
  var mailBtn = $("[data-copy-email]"), mailLabel = $("[data-copy-label]"), mailLive = $("[data-copy-live]");
  var EMAIL = R && R.basics ? R.basics.email : "";
  var mailT = 0;
  mailBtn.setAttribute("aria-label", t("이메일 주소 복사 (", "Copy email address (") + EMAIL + ")");
  mailBtn.setAttribute("title", EMAIL);
  function legacyCopy(text) {
    var ta = h("textarea", { readonly: true, "aria-hidden": "true", style: "position:fixed;top:0;left:-9999px;opacity:0" });
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }
  function copied(ok) {
    clearTimeout(mailT);
    mailBtn.classList.toggle("is-done", ok);
    mailLabel.textContent = ok ? t("복사됨", "Copied") : t("복사 실패", "Copy failed");
    mailLive.textContent = ok ? t("이메일 주소 " + EMAIL + "를 복사했습니다.", "Copied the email address " + EMAIL + ".") : t("복사하지 못했습니다. 이메일 주소는 " + EMAIL + " 입니다.", "Could not copy. The email address is " + EMAIL + ".");
    mailT = setTimeout(function () { mailBtn.classList.remove("is-done"); mailLabel.textContent = t("이메일 복사", "Copy email"); mailLive.textContent = ""; }, 1800);
  }
  mailBtn.addEventListener("click", function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(function () { copied(true); }, function () { copied(legacyCopy(EMAIL)); });
    } else copied(legacyCopy(EMAIL));
  });

  route(true);
})();
