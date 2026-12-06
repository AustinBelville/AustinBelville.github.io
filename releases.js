// Release info shown on each app's home page (the App Store button, the
// "Join the TestFlight Beta" button, and the version and date of each build)
// and as App Store and TestFlight pills on the site's home page.
// Update this one file when you ship; leave a value as null to hide it.
//
//   link     App Store page (https://apps.apple.com/app/id…) or TestFlight
//            public link (https://testflight.apple.com/join/…)
//   version  Version number shown to people, e.g. "1.2"
//   build    TestFlight build number, e.g. "14"
//   date     When that build went out, as "YYYY-MM-DD"

window.RELEASES = {
  "nestling": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/XyQPqrRD", version: "1.5", build: "2", date: "2026-12-03" }
  },
  "daybook": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/DrC7afmF", version: "1.0", build: "2", date: "2026-12-06" }
  },
  "pantrypal": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/ASTVEzBK", version: "1.0", build: "1", date: "2026-12-06" }
  },
  "privacy-agent": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/7xXRbDZ9", version: "1.0", build: "2", date: "2026-12-06" }
  },
  "restaurant-roulette": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/wZrUJr52", version: "1.0", build: "1", date: "2026-12-06" }
  }
};

// Fills in the page. Nothing below needs editing for a new release.
(function () {
  function formatDate(iso) {
    if (!iso) return null;
    var d = new Date(iso + "T00:00:00Z");
    if (isNaN(d)) return null;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  }

  // ["Version 1.2 (14)", "Updated Dec 4, 2026"], or [] when nothing is known.
  function details(version, build, date) {
    var parts = [];
    if (version) parts.push("Version " + version + (build ? " (" + build + ")" : ""));
    var when = formatDate(date);
    if (when) parts.push("Updated " + when);
    return parts;
  }

  // Adds "Version 1.2 (14) · Updated Dec 4, 2026", keeping each part on one line.
  function appendParts(el, parts) {
    parts.forEach(function (part, i) {
      if (i > 0) el.appendChild(document.createTextNode(" · "));
      var span = document.createElement("span");
      span.textContent = part;
      el.appendChild(span);
    });
  }

  function addRow(list, label, parts) {
    var row = document.createElement("div");
    var dt = document.createElement("dt");
    var dd = document.createElement("dd");
    dt.textContent = label;
    appendParts(dd, parts);
    row.appendChild(dt);
    row.appendChild(dd);
    list.appendChild(row);
  }

  // An app's home page: the hero buttons and the version list under them.
  function renderPage(list) {
    var info = window.RELEASES[list.getAttribute("data-release")];
    if (!info) return;
    var store = info.appStore || {};
    var beta = info.testFlight || {};

    var storeButton = document.querySelector("[data-app-store]");
    if (storeButton && store.link) {
      storeButton.href = store.link;
      storeButton.textContent = "Download on the App Store";
    }
    var betaButton = document.querySelector("[data-testflight]");
    if (betaButton && beta.link) {
      betaButton.href = beta.link;
      betaButton.hidden = false;
    }

    var storeParts = details(store.version, null, store.date);
    var betaParts = details(beta.version, beta.build, beta.date);
    if (storeParts.length || betaParts.length) {
      addRow(list, "App Store", storeParts.length ? storeParts : ["Coming soon"]);
    }
    if (betaParts.length) {
      addRow(list, "TestFlight beta", betaParts);
    }
    list.hidden = !list.firstChild;
  }

  // One pill (a link when there's somewhere to go) with its version line underneath.
  function addPill(box, kind, text, link, parts) {
    var item = document.createElement("div");
    item.className = "release-item";
    var pill = document.createElement(link ? "a" : "span");
    pill.className = "pill pill-" + kind;
    pill.textContent = text;
    if (link) pill.href = link;
    item.appendChild(pill);
    if (parts.length) {
      var meta = document.createElement("div");
      meta.className = "release-meta";
      appendParts(meta, parts);
      item.appendChild(meta);
    }
    box.appendChild(item);
  }

  // The site's home page: App Store and TestFlight pills on each app's card.
  function renderCard(box) {
    var info = window.RELEASES[box.getAttribute("data-release-card")];
    if (!info) return;
    var store = info.appStore || {};
    var beta = info.testFlight || {};
    addPill(box, "store", store.link ? "App Store" : "App Store · Coming soon", store.link,
            details(store.version, null, store.date));
    if (beta.link) {
      addPill(box, "beta", "Join TestFlight Beta", beta.link, details(beta.version, beta.build, beta.date));
    }
  }

  function render() {
    var list = document.querySelector("[data-release]");
    if (list) renderPage(list);
    Array.prototype.forEach.call(document.querySelectorAll("[data-release-card]"), renderCard);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
