/* TAMO project page. Plain JavaScript, no dependencies.
   Add ?static to the URL to turn the animations off (for screenshots). */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isStatic = /[?&]static\b/.test(location.search);
  root.classList.add(isStatic ? "static" : "js");
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  if (isStatic) $$("img[loading]").forEach(function (im) { im.loading = "eager"; });

  /* ── the ablation chart: success counts on the 180 holding-start test trials (the paper's Fig. 3) ── */
  var TASKS = [
    { key: "boxes", label: "Boxes and buckets", n: 90 },
    { key: "desks", label: "Desks", n: 40 },
    { key: "three", label: "Three robots", n: 40 },
    { key: "pour", label: "Pouring", n: 10 },
    { key: "all", label: "All", n: 180 }
  ];
  var VARIANTS = [
    { key: "full", label: "TAMO (full system)", color: "#4c86bd" },
    { key: "no_estimator", label: "w/o belief estimator", color: "#e99a55" },
    { key: "no_feedback", label: "w/o formation feedback", color: "#a9dbb6" },
    { key: "no_planner", label: "w/o payload-centric planner", color: "#bba5dc" }
  ];
  var COUNT = {
    boxes: { full: 59, no_estimator: 34, no_feedback: 30, no_planner: 13, expert: 88 },
    desks: { full: 39, no_estimator: 35, no_feedback: 31, no_planner: 18, expert: 40 },
    three: { full: 39, no_estimator: 36, no_feedback: 38, no_planner: 30, expert: 40 },
    pour: { full: 5, no_estimator: 0, no_feedback: 1, no_planner: 1, expert: 10 },
    all: { full: 142, no_estimator: 105, no_feedback: 100, no_planner: 62, expert: 178 }
  };
  var pct = function (k, n) { return 100 * k / n; };

  /* a grouped bar chart by task; cfg: chart, table and (optional) legend selectors, tasks, variants, counts, and
     the label of a reference line drawn from count[task].expert (optional) */
  function buildChart(cfg) {
    var chart = $(cfg.chart);
    if (!chart) return;
    var axis = '<div class="chart__axis">', grid = "";
    for (var y = 0; y <= 100; y += 20) {
      axis += '<span style="bottom:' + y + '%">' + y + "</span>";
      grid += '<div class="chart__grid chart__grid--' + y + '" style="bottom:' + y + '%"></div>';
    }
    axis += "</div>";
    var plot = '<div class="chart__plot">' + grid, labels = '<div class="chart__labels">', i = 0;
    cfg.tasks.forEach(function (t) {
      plot += '<div class="group' + (t.key === "all" ? " group--all" : "") + '">';
      cfg.variants.forEach(function (v) {
        var k = cfg.count[t.key][v.key], p = pct(k, t.n);
        plot += '<div class="bar bar--' + v.key + '" tabindex="0" style="--val:' + p.toFixed(2) + ";--i:" + (i++) + ";background:" + v.color +
          '" data-tip="<b>' + v.label + "</b>" + t.label + ": " + k + " of " + t.n + " (" + Math.round(p) + '%)"><b>' + Math.round(p) + "</b></div>";
      });
      if (cfg.expert) plot += '<div class="expert" style="--val:' + pct(cfg.count[t.key].expert, t.n).toFixed(2) + '"></div>';
      plot += "</div>";
      labels += "<div>" + t.label + "<span>n = " + t.n + "</span></div>";
    });
    chart.innerHTML = axis + plot + "</div>" + labels + "</div>";

    if (cfg.legend) {
      $(cfg.legend).innerHTML = cfg.variants.map(function (v) {
        return '<li><span class="sw" style="background:' + v.color + '"></span>' + v.label + "</li>";
      }).join("") + (cfg.expert ? '<li><span class="sw sw--line"></span>' + cfg.expert + "</li>" : "");
    }

    var rows = cfg.variants.concat(cfg.expert ? [{ key: "expert", label: cfg.expert }] : []);
    $(cfg.table).innerHTML = "<thead><tr><th>Successes of n</th>" + cfg.tasks.map(function (t) {
      return "<th>" + t.label + " (" + t.n + ")</th>";
    }).join("") + "</tr></thead><tbody>" + rows.map(function (v) {
      return "<tr><th>" + v.label + "</th>" + cfg.tasks.map(function (t) {
        var k = cfg.count[t.key][v.key];
        return "<td>" + k + " (" + Math.round(pct(k, t.n)) + "%)</td>";
      }).join("") + "</tr>";
    }).join("") + "</tbody>";
  }
  buildChart({ chart: "#ablationChart", legend: "#chartLegend", table: "#ablationTable", tasks: TASKS, variants: VARIANTS, count: COUNT,
               expert: "Centralized expert" });

  /* tooltip for the bars */
  var tip = $("#tip");
  function showTip(el) {
    var r = el.getBoundingClientRect();
    tip.innerHTML = el.getAttribute("data-tip");
    tip.style.left = Math.min(window.innerWidth - 130, Math.max(130, r.left + r.width / 2)) + "px";
    tip.style.top = r.top + "px";
    tip.hidden = false;
  }
  $$(".bar").forEach(function (b) {
    b.addEventListener("mouseenter", function () { showTip(b); });
    b.addEventListener("focus", function () { showTip(b); });
    b.addEventListener("mouseleave", function () { tip.hidden = true; });
    b.addEventListener("blur", function () { tip.hidden = true; });
  });
  window.addEventListener("scroll", function () { tip.hidden = true; }, { passive: true });

  /* ── navigation: solid after the hero, dark over the dark sections, current section marked ── */
  var nav = $("#nav"), links = $$(".nav__links a");
  var darkSecs = $$(".hero, .glance, .theater, .foot");
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 30);
    var y = nav.getBoundingClientRect().bottom, dark = false;
    darkSecs.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) dark = true; });
    nav.classList.toggle("is-dark", dark);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle("is-here", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });

    /* reveal on scroll */
    var rev = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$("[data-count]", e.target).forEach(countUp);
        rev.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    $$("[data-reveal]").forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      rev.observe(el);
    });
  } else {
    $$("[data-reveal]").forEach(function (el) { el.classList.add("in"); });
  }

  function countUp(el) {
    var end = +el.getAttribute("data-count");
    if (isStatic || reduce || !end) { el.textContent = end; return; }
    var t0 = performance.now(), dur = 1400;
    (function step(t) {
      var p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ── hero video: plays only while it is on screen ── */
  var hero = $("#heroVideo");
  if (hero && !reduce && !isStatic && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { hero.play().catch(function () {}); } else { hero.pause(); } });
    }, { threshold: 0.15 }).observe(hero);
  }

  /* ── the task videos: each plays while it is on screen ── */
  var videos = $$(".vcard video");
  if (videos.length && !reduce && !isStatic && "IntersectionObserver" in window) {
    var watch = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.play().catch(function () {}); } else if (!e.target.paused) { e.target.pause(); }
      });
    }, { threshold: 0.6 });
    videos.forEach(function (v) { watch.observe(v); });
  }

  /* ── figures: click to enlarge ── */
  var box = $("#lightbox");
  $$("[data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () {
      $("img", box).src = b.getAttribute("data-zoom");
      $("img", box).alt = $("img", b).alt;
      box.hidden = false;
    });
  });
  box.addEventListener("click", function () { box.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") box.hidden = true; });

  /* ── copy the BibTeX ── */
  var copy = $("#copyBib");
  copy.addEventListener("click", function () {
    var text = $("#bibtex").textContent;
    var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1600); };
    if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done); return; }
    var r = document.createRange(); r.selectNodeContents($("#bibtex"));
    var s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand("copy"); s.removeAllRanges(); done();
  });
})();
