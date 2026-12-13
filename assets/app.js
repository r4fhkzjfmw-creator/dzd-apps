(function () {
  var D = window.DZD;
  var $ = function (s) { return document.querySelector(s); };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isLatin(s) { return /^[\x00-\x7F·\s]+$/.test(s); }
  function txt(s) { return isLatin(s) ? '<span class="ltr">' + esc(s) + "</span>" : esc(s); }

  // YouTube link -> embed id
  function ytId(url) {
    if (!url) return "";
    var m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : "";
  }

  function btn(b, primary) {
    return '<a class="pill' + (primary ? "" : " ghost") + '" href="' + esc(b.url) +
      '" target="_blank" rel="noopener">' + txt(b.label) + "</a>";
  }

  function card(a) {
    var h = '<div class="card"><div class="row"><div class="name ltr">' + esc(a.name) + "</div>";
    if (a.tag) h += '<span class="badge ' + esc(a.tagType || "") + '">' + txt(a.tag) + "</span>";
    h += "</div><p>" + esc(a.desc).replace(/NEXT\+/g, '<span class="ltr">NEXT+</span>') + "</p>";
    h += '<div class="btns">' + (a.buttons || []).map(function (b, i) { return btn(b, i === 0); }).join("") + "</div>";
    if (a.steps && a.steps.length) {
      h += '<ol class="steps">' + a.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>";
    }
    var id = ytId(a.video);
    if (id) {
      h += '<div class="video"><iframe loading="lazy" src="https://www.youtube-nocookie.com/embed/' + id +
        '" title="شرح ' + esc(a.name) + '" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    }
    return h + "</div>";
  }

  function head(eyebrow, title, sub) {
    return '<div class="head"><span class="tag ltr">' + esc(eyebrow) + "</span><h2>" + esc(title) +
      "</h2><p>" + txt(sub) + "</p></div>";
  }

  // device buttons
  $("#devs").innerHTML = D.devices.map(function (d) {
    return '<button class="dev" type="button" aria-pressed="false" data-dev="' + d.id + '"><b>' +
      esc(d.label) + "</b><span>" + txt(d.hint) + "</span></button>";
  }).join("");

  // sections
  var html = "";
  html += '<section class="block" id="tv-guide" data-dev="tv">' + head("SMART TV", "شاشتك وش نوعها؟", "اختر ماركة شاشتك وننقلك للتطبيقات المناسبة") +
    D.tvBrands.map(function (b) {
      return '<a class="brandrow" href="#' + b.go + '" data-go="' + b.go + '"><b>' + txt(b.name) +
        '</b><span class="ltr">' + esc(b.os) + " ←</span></a>";
    }).join("") + "</section>";
  D.sections.forEach(function (s) {
    html += '<section class="block" id="' + s.id + '" data-dev="' + s.device + '">' +
      head(s.eyebrow, s.title, s.sub) + s.apps.map(card).join("") + "</section>";
  });
  $("#sections").innerHTML = html;

  // speeds + faq
  $("#speeds").innerHTML = D.speeds.map(function (s) {
    return '<div class="speed"><small class="ltr">' + txt(s.label) + "</small><b>" + esc(s.value) + "</b></div>";
  }).join("");
  $("#faq").innerHTML = D.faq.map(function (f) {
    return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
  }).join("");
  $("#wa").href = D.whatsapp; $("#tg").href = D.telegram;
  document.querySelectorAll(".store").forEach(function (a) { a.href = D.store; });

  // filtering by device
  var secs = document.querySelectorAll("#sections section");
  function show(dev, scrollTo) {
    document.querySelectorAll(".dev").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.dev === dev));
    });
    secs.forEach(function (s) { s.hidden = dev && s.dataset.dev !== dev; });
    $("#showall").hidden = !dev;
    if (scrollTo) {
      var first = document.querySelector('#sections section[data-dev="' + dev + '"]');
      if (first) first.scrollIntoView();
    }
  }
  document.querySelectorAll(".dev").forEach(function (b) {
    b.addEventListener("click", function () {
      show(b.dataset.dev, true);
      try { history.replaceState(null, "", "#" + b.dataset.dev); } catch (e) {}
    });
  });
  $("#showall").addEventListener("click", function () { show("", false); });

  // brand rows: the target may belong to another device (e.g. Sony -> android)
  document.querySelectorAll(".brandrow").forEach(function (a) {
    a.addEventListener("click", function (e) {
      var t = document.getElementById(a.dataset.go);
      if (t && t.hidden) { e.preventDefault(); show(t.dataset.dev, false); t.scrollIntoView(); }
    });
  });

  // open from link: #tv #android #apple #pc or a section id
  var h = location.hash.replace("#", "");
  if (h) {
    var devIds = D.devices.map(function (d) { return d.id; });
    if (devIds.indexOf(h) > -1) show(h, true);
    else { var t = document.getElementById(h); if (t) t.scrollIntoView(); }
  }
})();
