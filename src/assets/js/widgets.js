// Stats Made Easy — interactive lesson widgets. No dependencies.
// Each widget is plain HTML that reads sensibly without JavaScript; this file adds the behaviour.
// Markup conventions are documented in README.md ("Interactive building blocks").
(function () {
  "use strict";
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var el = function (tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  var fmt = function (n) { return Number(n).toLocaleString("en-GB"); };

  // ---------- highlight: click a cell to see its case, variable and value ----------
  $$('[data-ix="highlight"]').forEach(function (box) {
    var table = $("table.grid", box), out = $("[data-readout]", box);
    if (!table) return;
    var heads = $$("tr:first-child th", table);
    var rows = $$("tr", table).slice(1);
    var pick = function (td) {
      var tr = td.parentNode, ci = Array.prototype.indexOf.call(tr.children, td);
      $$(".hl-row, .hl-col, .hl-cell", table).forEach(function (x) { x.classList.remove("hl-row", "hl-col", "hl-cell"); });
      $$("td", tr).forEach(function (c) { c.classList.add("hl-row"); });
      rows.forEach(function (r) { if (r.children[ci]) r.children[ci].classList.add("hl-col"); });
      if (heads[ci]) heads[ci].classList.add("hl-col");
      td.classList.add("hl-cell");
      if (out) {
        var rowName = tr.firstElementChild.tagName === "TH" ? tr.firstElementChild.textContent : "this row";
        var colName = heads[ci] ? heads[ci].textContent : "this column";
        var label = heads[ci] && heads[ci].getAttribute("data-label");
        out.innerHTML = "";
        [["amber", "Case", rowName], ["teal", "Variable", colName + (label ? " (" + label + ")" : "")], ["night", "Value", td.textContent.trim() || "(empty)"]].forEach(function (p) {
          var t = el("span", "ltag " + p[0]); t.appendChild(el("b", null, p[1] + ": ")); t.appendChild(document.createTextNode(p[2])); out.appendChild(t);
        });
      }
    };
    $$("td", table).forEach(function (td) {
      td.tabIndex = 0; td.setAttribute("role", "button");
      td.addEventListener("click", function () { pick(td); });
      td.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(td); } });
    });
    var first = $("[data-start]", table);
    if (first) pick(first);
  });

  // ---------- classify: sort each item into one of several options ----------
  $$('[data-ix="classify"]').forEach(function (box) {
    var options = box.getAttribute("data-options").split("|");
    var items = $$("[data-answer]", box), score = $("[data-score]", box);
    var update = function () {
      var done = items.filter(function (i) { return i.hasAttribute("data-chosen"); });
      var right = done.filter(function (i) { return i.getAttribute("data-chosen") === i.getAttribute("data-answer"); });
      if (score) score.textContent = done.length ? right.length + " of " + items.length + " correct" : items.length + " to sort";
    };
    items.forEach(function (item) {
      var row = el("div", "cl-opts"), fb = el("div", "cl-fb");
      fb.hidden = true; fb.setAttribute("aria-live", "polite");
      options.forEach(function (o) {
        var b = el("button", "cl-btn", o); b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", function () {
          var ok = o === item.getAttribute("data-answer");
          item.setAttribute("data-chosen", o);
          $$(".cl-btn", row).forEach(function (x) {
            x.classList.toggle("right", x.textContent === item.getAttribute("data-answer"));
            x.classList.toggle("wrong", x === b && !ok);
            x.setAttribute("aria-pressed", x === b ? "true" : "false");
          });
          fb.className = "cl-fb " + (ok ? "ok" : "no");
          fb.innerHTML = "";
          fb.appendChild(el("b", null, ok ? "Correct. " : "Not quite. "));
          fb.appendChild(document.createTextNode(item.getAttribute("data-why")));
          fb.hidden = false;
          update();
        });
        row.appendChild(b);
      });
      item.appendChild(row); item.appendChild(fb);
    });
    update();
  });

  // ---------- stepper: reveal a figure one step at a time ----------
  $$('[data-ix="stepper"]').forEach(function (box) {
    var max = 0;
    $$("[data-step]", box).forEach(function (s) { max = Math.max(max, Number(s.getAttribute("data-step"))); });
    $$("[data-until]", box).forEach(function (s) { max = Math.max(max, Number(s.getAttribute("data-until"))); });
    var bar = el("div", "st-bar"), back = el("button", "st-btn", "← Back"), next = el("button", "st-btn st-next", "Next →"), count = el("span", "st-count");
    back.type = next.type = "button";
    var cap = el("p", "st-cap"); cap.setAttribute("aria-live", "polite");
    bar.appendChild(back); bar.appendChild(count); bar.appendChild(next);
    var figcap = $(".figcap", box);
    if (figcap) box.insertBefore(cap, figcap); else box.appendChild(cap);
    box.appendChild(bar);
    var cur = 0;
    var render = function () {
      box.setAttribute("data-current", cur);
      $$("[data-step]", box).forEach(function (s) { s.classList.toggle("st-hidden", Number(s.getAttribute("data-step")) > cur); });
      $$("[data-until]", box).forEach(function (s) { s.classList.toggle("st-gone", cur >= Number(s.getAttribute("data-until"))); });
      var c = $('[data-caption="' + cur + '"]', box);
      cap.textContent = c ? c.textContent : "";
      count.textContent = "Step " + (cur + 1) + " of " + (max + 1);
      back.disabled = cur === 0; next.disabled = cur === max;
      next.textContent = cur === max ? "Done" : "Next →";
    };
    back.addEventListener("click", function () { if (cur > 0) { cur--; render(); } });
    next.addEventListener("click", function () { if (cur < max) { cur++; render(); } });
    box.classList.add("st-on");
    render();
  });

  // ---------- picker: choose an option, see what follows ----------
  $$('[data-ix="picker"]').forEach(function (box) {
    var btns = $$("[data-pick]", box), panels = $$("[data-panel]", box);
    var show = function (k) {
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-pick") === k ? "true" : "false"); });
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== k; });
    };
    btns.forEach(function (b) { b.type = "button"; b.addEventListener("click", function () { show(b.getAttribute("data-pick")); }); });
    show(btns[0].getAttribute("data-pick"));
  });

  // ---------- guess: commit to a number before the answer is shown ----------
  $$('[data-ix="guess"]').forEach(function (box) {
    var input = $("input", box), go = $("[data-go]", box), reveal = $("[data-reveal]", box), mine = $("[data-mine]", box);
    reveal.hidden = true;
    var run = function () {
      var v = parseFloat(input.value);
      if (isNaN(v)) { input.focus(); return; }
      if (mine) mine.textContent = (mine.getAttribute("data-prefix") || "") + fmt(v);
      reveal.hidden = false; go.disabled = true; input.disabled = true;
    };
    go.addEventListener("click", run);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") run(); });
    var again = $("[data-again]", box);
    if (again) again.addEventListener("click", function () { reveal.hidden = true; go.disabled = false; input.disabled = false; input.value = ""; input.focus(); });
  });

  // ---------- merge: tidy free-text entries and watch categories collapse ----------
  $$('[data-ix="merge"]').forEach(function (box) {
    var src = $$("[data-raw]", box).map(function (c) { return { raw: c.getAttribute("data-raw"), n: Number(c.getAttribute("data-n")) }; });
    var wrap = $("[data-chips]", box), total = $("[data-total]", box), ops = {};
    var states = JSON.parse(box.getAttribute("data-states") || "{}");
    var show = function (s) { return s.replace(/^ +| +$/g, function (m) { return m.replace(/ /g, "␣"); }); };
    var render = function () {
      var groups = {}, order = [];
      src.forEach(function (c) {
        var k = c.raw;
        if (ops.trim) k = k.trim();
        if (ops.lower) k = k.toLowerCase();
        if (!(k in groups)) { groups[k] = 0; order.push(k); }
        groups[k] += c.n;
      });
      wrap.innerHTML = "";
      order.forEach(function (k) {
        var c = el("span", "chip" + (order.length === 1 ? " ok" : ""), show(k));
        c.appendChild(el("b", null, fmt(groups[k])));
        wrap.appendChild(c);
      });
      var key = ["trim", "lower"].filter(function (o) { return ops[o]; }).join("+");
      if (total && states[key] != null) total.textContent = fmt(states[key]);
      var lab = $("[data-forms]", box);
      if (lab) lab.textContent = order.length === 1 ? "one form" : order.length + " forms";
    };
    $$("[data-op]", box).forEach(function (b) {
      b.type = "button"; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", function () {
        var o = b.getAttribute("data-op"); ops[o] = !ops[o];
        b.setAttribute("aria-pressed", ops[o] ? "true" : "false");
        render();
      });
    });
    render();
  });

  // ---------- spot: find the problems in a small grid ----------
  $$('[data-ix="spot"]').forEach(function (box) {
    var probs = $$("[data-problem]", box), traps = $$("[data-trap]", box);
    var count = $("[data-found]", box), list = $("[data-log]", box), found = 0;
    var mark = function (c, cls, text, num) {
      if (c.classList.contains("sp-found") || c.classList.contains("sp-trap")) return false;
      c.classList.add(cls);
      if (num) { var s = el("sup", null, num); c.appendChild(s); }
      var li = el("li", cls === "sp-trap" ? "trap" : "");
      if (num) li.appendChild(el("b", null, num + ". "));
      li.appendChild(document.createTextNode(text));
      list.appendChild(li);
      return true;
    };
    var update = function () { count.textContent = found + " of " + probs.length + " found"; };
    probs.forEach(function (c) {
      c.tabIndex = 0; c.setAttribute("role", "button");
      var go = function () { if (mark(c, "sp-found", c.getAttribute("data-why"), c.getAttribute("data-problem"))) { found++; update(); } };
      c.addEventListener("click", go);
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    traps.forEach(function (c) {
      c.tabIndex = 0; c.setAttribute("role", "button");
      var go = function () { mark(c, "sp-trap", c.getAttribute("data-trap")); };
      c.addEventListener("click", go);
      c.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    $$("td:not([data-problem]):not([data-trap])", box).forEach(function (c) {
      c.addEventListener("click", function () { c.classList.add("sp-miss"); setTimeout(function () { c.classList.remove("sp-miss"); }, 500); });
    });
    var all = $("[data-showall]", box);
    if (all) all.addEventListener("click", function () {
      probs.forEach(function (c) { if (mark(c, "sp-found", c.getAttribute("data-why"), c.getAttribute("data-problem"))) found++; });
      update();
    });
    update();
  });
})();
