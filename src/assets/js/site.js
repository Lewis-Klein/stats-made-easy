// Stats Made Easy — site behaviour. No dependencies.
(function () {
  "use strict";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // ---------- Mobile menu ----------
  var menuBtn = $(".menubtn"), nav = $("#mainnav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---------- Module level filter ----------
  $$(".filters").forEach(function (group) {
    var buttons = $$("button[data-filter]", group);
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var level = b.getAttribute("data-filter");
        buttons.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        $$(".modcard").forEach(function (card) {
          card.style.display = level === "All" || card.getAttribute("data-level") === level ? "" : "none";
        });
      });
    });
  });

  // ---------- Lesson tabs ----------
  var tabbar = $(".tabs");
  var panels = $$(".lesson-body .tabpanel");
  if (tabbar && panels.length) {
    var body = $(".lesson-body");
    if (!panels.some(function (p) { return p.getAttribute("data-tab") === "julia"; })) {
      var jp = document.createElement("section");
      jp.className = "tabpanel"; jp.id = "tab-julia"; jp.setAttribute("data-tab", "julia");
      jp.setAttribute("data-label", "Julia"); jp.setAttribute("data-planned", "true"); jp.setAttribute("role", "tabpanel");
      jp.innerHTML = '<div class="planned-box"><b>Julia version planned</b><p>This tab fills in once a Julia version is added for the lesson.</p></div>';
      body.appendChild(jp);
      panels.push(jp);
    }
    var buttons = panels.map(function (p, i) {
      var id = p.getAttribute("data-tab");
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "tab"); b.id = "tabbtn-" + id;
      b.setAttribute("aria-controls", p.id);
      if (p.getAttribute("data-planned")) b.className = "planned";
      // Concept is step 1; the software tabs are alternatives that share step 2
      var first = i === 0;
      b.innerHTML = (first ? '<span class="dot">1</span>' : "") + "<span>" + p.getAttribute("data-label") + "</span>";
      p.setAttribute("aria-labelledby", b.id);
      if (i === 1) {
        var sep = document.createElement("span");
        sep.className = "tabsep"; sep.setAttribute("aria-hidden", "true");
        sep.innerHTML = '<span class="dot">2</span><span>Your software:</span>';
        tabbar.appendChild(sep);
      }
      tabbar.appendChild(b);
      return b;
    });
    var show = function (id, push) {
      panels.forEach(function (p, i) {
        var on = p.getAttribute("data-tab") === id;
        p.hidden = !on;
        buttons[i].setAttribute("aria-selected", on ? "true" : "false");
        buttons[i].tabIndex = on ? 0 : -1;
      });
      if (push) history.replaceState(null, "", "#" + id);
    };
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { show(panels[i].getAttribute("data-tab"), true); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var j = (i + d + buttons.length) % buttons.length;
        buttons[j].focus(); show(panels[j].getAttribute("data-tab"), true);
      });
    });
    var start = location.hash.slice(1);
    show(panels.some(function (p) { return p.getAttribute("data-tab") === start; }) ? start : panels[0].getAttribute("data-tab"));
  }

  // ---------- Copy buttons on code ----------
  $$(".codefile .copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var code = $("pre", b.closest(".codefile"));
      if (!code || !navigator.clipboard) return;
      navigator.clipboard.writeText(code.innerText).then(function () {
        b.textContent = "Copied";
        setTimeout(function () { b.textContent = "Copy"; }, 1500);
      });
    });
  });

  // ---------- Quiz ----------
  $$("[data-quiz]").forEach(function (quiz) {
    var qs = $$(".q", quiz), score = $("[data-score]", quiz);
    var update = function () {
      var answered = qs.filter(function (q) { return q.hasAttribute("data-chosen"); });
      var right = answered.filter(function (q) { return q.getAttribute("data-chosen") === q.getAttribute("data-correct"); });
      score.textContent = answered.length ? right.length + " of " + qs.length + " correct" : qs.length + " questions";
    };
    qs.forEach(function (q) {
      var opts = $$(".opt", q), fb = $(".fb", q), correct = q.getAttribute("data-correct");
      opts.forEach(function (o) {
        o.addEventListener("click", function () {
          var i = o.getAttribute("data-i"), ok = i === correct;
          q.setAttribute("data-chosen", i);
          opts.forEach(function (x) {
            var xi = x.getAttribute("data-i");
            x.classList.toggle("right", xi === correct);
            x.classList.toggle("wrong", xi === i && !ok);
            x.setAttribute("aria-pressed", xi === i ? "true" : "false");
          });
          var rightText = $(".otext", opts[Number(correct)]).textContent;
          fb.className = "fb " + (ok ? "ok" : "no");
          fb.innerHTML = "<b>" + (ok ? "Correct." : "Not quite.") + "</b> ";
          fb.appendChild(document.createTextNode(o.getAttribute("data-why") + (ok ? "" : " The answer is “" + rightText + "”.")));
          fb.hidden = false;
          update();
        });
      });
    });
    var reset = $("[data-reset]", quiz);
    if (reset) reset.addEventListener("click", function () {
      qs.forEach(function (q) {
        q.removeAttribute("data-chosen");
        $(".fb", q).hidden = true;
        $$(".opt", q).forEach(function (x) { x.classList.remove("right", "wrong"); x.setAttribute("aria-pressed", "false"); });
      });
      update();
    });
  });

  // ---------- Search ----------
  var input = $("#q"), results = $("#search-results"), index = null;
  if (input && results) {
    var load = function () {
      if (index) return Promise.resolve(index);
      return fetch(document.body.getAttribute("data-search")).then(function (r) { return r.json(); })
        .then(function (d) { index = d; return d; });
    };
    var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var run = function () {
      var q = input.value.trim().toLowerCase();
      if (q.length < 2) { results.hidden = true; return; }
      load().then(function (items) {
        var words = q.split(/\s+/);
        var hits = items.filter(function (it) {
          var hay = (it.t + " " + it.s + " " + it.k + " " + it.m).toLowerCase();
          return words.every(function (w) { return hay.indexOf(w) !== -1; });
        }).slice(0, 8);
        results.innerHTML = hits.length
          ? hits.map(function (h) { return '<li><a href="' + h.u + '">' + esc(h.t) + '<span class="sr-meta">' + esc(h.m) + "</span></a></li>"; }).join("")
          : '<li class="none">No lessons match “' + esc(input.value) + "”.</li>";
        results.hidden = false;
      });
    };
    input.addEventListener("input", run);
    input.addEventListener("focus", function () { load(); if (input.value) run(); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { results.hidden = true; input.blur(); }
      if (e.key === "Enter") { var first = $("a", results); if (first) location.href = first.href; }
      if (e.key === "ArrowDown") { var a = $("a", results); if (a) { e.preventDefault(); a.focus(); } }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".searchbox")) results.hidden = true; });
  }
})();
