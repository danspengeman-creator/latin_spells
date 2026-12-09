(function () {
  "use strict";

  var spells = window.SPELLS;
  var cats = window.CATEGORIES;
  var grid = document.getElementById("grid");
  var chips = document.getElementById("chips");
  var search = document.getElementById("search");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var randomBtn = document.getElementById("random");

  var activeCat = "all";
  var synth = window.speechSynthesis;
  var voices = [];
  var currentBtn = null;

  var BADGES = {
    latin: "Latin roots",
    mix: "Latin mash-up",
    other: "Not Latin"
  };

  // ---------- Voices ----------
  function loadVoices() {
    if (synth) voices = synth.getVoices();
  }
  if (synth) {
    loadVoices();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", loadVoices);
  }

  function pickVoice(prefixes) {
    for (var i = 0; i < prefixes.length; i++) {
      var p = prefixes[i].toLowerCase();
      for (var j = 0; j < voices.length; j++) {
        if (voices[j].lang && voices[j].lang.toLowerCase().indexOf(p) === 0) return voices[j];
      }
    }
    return null;
  }

  function speak(text, kind, btn) {
    if (!synth) {
      alert("Sorry, this browser cannot speak out loud. Try Chrome, Safari or Edge.");
      return;
    }
    synth.cancel();
    clearSpeaking();

    var u = new SpeechSynthesisUtterance(text);
    if (kind === "latin") {
      // Latin voices are rare, so fall back to Italian, which is close to church Latin
      var lv = pickVoice(["la", "it"]);
      if (lv) { u.voice = lv; u.lang = lv.lang; } else { u.lang = "it-IT"; }
      u.rate = 0.8;
      u.pitch = 0.9;
    } else {
      var ev = pickVoice(["en-gb", "en-us", "en"]);
      if (ev) { u.voice = ev; u.lang = ev.lang; } else { u.lang = "en-GB"; }
      u.rate = 0.9;
    }

    btn.classList.add("speaking");
    currentBtn = btn;
    u.onend = u.onerror = function () {
      if (currentBtn === btn) clearSpeaking();
    };
    synth.speak(u);
  }

  function clearSpeaking() {
    if (currentBtn) currentBtn.classList.remove("speaking");
    currentBtn = null;
  }

  // ---------- Sparkles ----------
  function sparkle(el) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var r = el.getBoundingClientRect();
    var cx = r.left + r.width / 2;
    var cy = r.top + r.height / 2;
    for (var i = 0; i < 12; i++) {
      var s = document.createElement("span");
      var a = Math.random() * Math.PI * 2;
      var d = 30 + Math.random() * 50;
      s.className = "spark";
      s.style.left = cx + "px";
      s.style.top = cy + "px";
      s.style.setProperty("--dx", Math.cos(a) * d + "px");
      s.style.setProperty("--dy", Math.sin(a) * d + "px");
      document.body.appendChild(s);
      setTimeout(function (n) { n.remove(); }, 850, s);
    }
  }

  // ---------- Build cards ----------
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function buildCard(s, index) {
    var card = el("article", "card");
    card.id = "spell-" + index;
    card.dataset.cat = s.c;

    var head = el("div", "card-head");
    head.appendChild(el("h2", "", s.n));
    head.appendChild(el("span", "badge " + s.o, BADGES[s.o]));
    card.appendChild(head);

    var sides = el("div", "sides");

    // Latin side (left)
    var left = el("div", "side");
    left.appendChild(el("p", "label", "Latin"));
    left.appendChild(el("p", "big", s.la));
    if (s.lam) left.appendChild(el("p", "small", "means: " + s.lam));
    var bl = el("button", "play latin", "🔊 Hear the Latin");
    bl.type = "button";
    bl.setAttribute("aria-label", "Hear " + s.n + " in Latin");
    bl.addEventListener("click", function () {
      sparkle(bl);
      speak(s.n, "latin", bl);
    });
    left.appendChild(bl);

    // English side (right)
    var right = el("div", "side");
    right.appendChild(el("p", "label", "English"));
    right.appendChild(el("p", "big", s.en));
    right.appendChild(el("p", "small", s.does));
    if (s.note) right.appendChild(el("p", "note", s.note));
    var be = el("button", "play english", "🔊 Hear the English");
    be.type = "button";
    be.setAttribute("aria-label", "Hear what " + s.n + " means in English");
    be.addEventListener("click", function () {
      sparkle(be);
      speak(s.en.replace(/!$/, ""), "english", be);
    });
    right.appendChild(be);

    sides.appendChild(left);
    sides.appendChild(right);
    card.appendChild(sides);
    return card;
  }

  var cards = spells.map(buildCard);
  cards.forEach(function (c) { grid.appendChild(c); });

  // ---------- Filter chips ----------
  function makeChip(id, label) {
    var b = el("button", "chip", label);
    b.type = "button";
    b.dataset.id = id;
    b.setAttribute("aria-pressed", id === activeCat ? "true" : "false");
    b.addEventListener("click", function () {
      activeCat = id;
      Array.prototype.forEach.call(chips.children, function (c) {
        c.setAttribute("aria-pressed", c.dataset.id === id ? "true" : "false");
      });
      applyFilter();
    });
    return b;
  }
  chips.appendChild(makeChip("all", "All spells"));
  cats.forEach(function (c) { chips.appendChild(makeChip(c.id, c.label)); });

  // ---------- Search and filter ----------
  function applyFilter() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    spells.forEach(function (s, i) {
      var hay = (s.n + " " + s.la + " " + s.lam + " " + s.en + " " + s.does).toLowerCase();
      var ok = (activeCat === "all" || s.c === activeCat) && (!q || hay.indexOf(q) !== -1);
      cards[i].hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = shown + (shown === 1 ? " spell" : " spells");
    empty.hidden = shown !== 0;
  }
  search.addEventListener("input", applyFilter);
  applyFilter();

  // ---------- Random spell ----------
  randomBtn.addEventListener("click", function () {
    sparkle(randomBtn);
    activeCat = "all";
    search.value = "";
    Array.prototype.forEach.call(chips.children, function (c) {
      c.setAttribute("aria-pressed", c.dataset.id === "all" ? "true" : "false");
    });
    applyFilter();
    var i = Math.floor(Math.random() * cards.length);
    var card = cards[i];
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("glow");
    void card.offsetWidth;
    card.classList.add("glow");
  });
})();
