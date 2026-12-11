(function () {
  var mounts = document.querySelectorAll("[data-sponsors]");
  if (!mounts.length) return;

  fetch("/preview/data/sponsors.json")
    .then(function (res) {
      if (!res.ok) throw new Error("sponsors");
      return res.json();
    })
    .then(function (list) {
      mounts.forEach(function (mount) {
        mount.replaceChildren();
        var grid = document.createElement("ul");
        grid.className = "sponsor-grid";
        list.forEach(function (item) {
          var cell = document.createElement("li");
          var linked = typeof item.href === "string" && item.href.length > 0;
          var node = document.createElement(linked ? "a" : "div");
          node.className = "sponsor";
          if (linked) {
            node.href = item.href;
            node.target = "_blank";
            node.rel = "noopener noreferrer";
          }
          var img = document.createElement("img");
          img.src = item.logo;
          img.alt = item.name;
          img.width = 280;
          img.height = 120;
          node.appendChild(img);
          var label = document.createElement("span");
          label.className = "sponsor-name";
          label.textContent = item.name;
          node.appendChild(label);
          if (item.detail) {
            var detail = document.createElement("span");
            detail.className = "sponsor-detail";
            detail.textContent = item.detail;
            node.appendChild(detail);
          }
          if (linked) {
            var sr = document.createElement("span");
            sr.className = "sr";
            sr.textContent = " (opens in a new tab)";
            node.appendChild(sr);
          }
          cell.appendChild(node);
          grid.appendChild(cell);
        });
        mount.appendChild(grid);
      });
    })
    .catch(function () {
      mounts.forEach(function (mount) {
        var p = document.createElement("p");
        p.className = "sponsor-error";
        p.textContent = "Sponsor list could not be loaded.";
        mount.replaceChildren(p);
      });
    });
})();
