// Release info shown on each app's home page: the App Store button, the
// "Join the TestFlight Beta" button, and the version and date of each build.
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
    testFlight: { link: "https://testflight.apple.com/join/XyQPqrRD", version: "1.4.1", build: null, date: null }
  },
  "daybook": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/DrC7afmF", version: null, build: null, date: null }
  },
  "pantrypal": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/ASTVEzBK", version: null, build: null, date: null }
  },
  "privacy-agent": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/7xXRbDZ9", version: null, build: null, date: null }
  },
  "restaurant-roulette": {
    appStore:   { link: null, version: null, date: null },
    testFlight: { link: "https://testflight.apple.com/join/wZrUJr52", version: null, build: null, date: null }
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

  function addRow(list, label, parts) {
    var row = document.createElement("div");
    var dt = document.createElement("dt");
    var dd = document.createElement("dd");
    dt.textContent = label;
    parts.forEach(function (part, i) {
      if (i > 0) dd.appendChild(document.createTextNode(" · "));
      var span = document.createElement("span");
      span.textContent = part;
      dd.appendChild(span);
    });
    row.appendChild(dt);
    row.appendChild(dd);
    list.appendChild(row);
  }

  function render() {
    var list = document.querySelector("[data-release]");
    if (!list) return;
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
