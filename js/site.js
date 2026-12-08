(function () {
  var bar = document.getElementById("enquiryBar");
  if (bar) {
    var today = new Date();
    var iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    ["enqIn", "enqOut"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.min = iso;
    });
    var inEl = document.getElementById("enqIn");
    var outEl = document.getElementById("enqOut");
    if (inEl && outEl) {
      inEl.addEventListener("change", function () {
        if (inEl.value) outEl.min = inEl.value;
        if (outEl.value && inEl.value && outEl.value < inEl.value) outEl.value = "";
      });
    }
    bar.addEventListener("submit", function (e) {
      e.preventDefault();
      var serviceEl = document.getElementById("enqService");
      var service = serviceEl ? serviceEl.value : "Rooms & Lodges";
      var cin = inEl && inEl.value ? inEl.value : "";
      var cout = outEl && outEl.value ? outEl.value : "";
      var guestsEl = document.getElementById("enqGuests");
      var guests = guestsEl && guestsEl.value ? guestsEl.value : "";
      if (typeof bookWhatsApp === "function") {
        bookWhatsApp(service);
        var ci = document.getElementById("bkCheckin");
        var co = document.getElementById("bkCheckout");
        var adults = document.getElementById("bkAdults");
        var people = document.getElementById("bkPeople");
        if (ci && cin) ci.value = cin;
        var coGroup = document.getElementById("bkCheckoutGroup");
        if (co && cout && coGroup && !coGroup.hidden) co.value = cout;
        var adultsGroup = adults && adults.closest("[data-modes]");
        if (adults && guests && adultsGroup && !adultsGroup.hidden) adults.value = guests;
        var peopleGroup = document.getElementById("bkPeopleGroup");
        if (people && guests && peopleGroup && !peopleGroup.hidden) people.value = guests;
        return;
      }
      var lines = ["Hi, I would like to enquire about: " + service];
      if (cin) lines.push("Check-in: " + cin);
      if (cout) lines.push("Check-out: " + cout);
      if (guests) lines.push("Guests: " + guests);
      window.open("https://wa.me/919180579327?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }

  document.querySelectorAll(".services-grid, .rooms-grid, .guide-grid, .tb-grid, .packages-grid, .celeb-gallery").forEach(function (grid) {
    if (grid.children.length < 2 || grid.closest(".h-scroll")) return;
    var wrap = document.createElement("div");
    wrap.className = "h-scroll";
    grid.parentNode.insertBefore(wrap, grid);
    wrap.appendChild(grid);
    function btn(label, dir) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "scroll-btn scroll-" + dir;
      b.setAttribute("aria-label", label);
      b.innerHTML = dir === "prev" ? "&#8249;" : "&#8250;";
      b.addEventListener("click", function () {
        var card = grid.querySelector(":scope > *");
        var amount = card ? card.getBoundingClientRect().width + 18 : 320;
        grid.scrollBy({ left: dir === "prev" ? -amount : amount, behavior: "smooth" });
      });
      return b;
    }
    wrap.appendChild(btn("Previous", "prev"));
    wrap.appendChild(btn("Next", "next"));
    function fit() {
      wrap.classList.toggle("can-scroll", grid.scrollWidth > grid.clientWidth + 12);
    }
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
  });
})();
