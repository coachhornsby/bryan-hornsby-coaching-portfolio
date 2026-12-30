(function () {
  var SECTIONS = [
    { id: "top", label: "Overview" },
    { id: "leadership", label: "Program Leadership" },
    { id: "systems", label: "Systems" },
    { id: "student-support", label: "Student Support" },
    { id: "blueprint", label: "First 90 Days" },
    { id: "philosophy", label: "Philosophy & F.A.I.T.H." },
    { id: "sala", label: "SALA" },
    { id: "results", label: "Career Highlights" },
    { id: "awards", label: "Awards & Honors" },
    { id: "destinations", label: "Next-Level Map" },
    { id: "experience", label: "Experience" },
    { id: "multi-sport", label: "Multi-Sport" },
    { id: "clinics", label: "Clinics & Photos" }
  ];

  var nav = document.createElement("nav");
  nav.className = "scroll-ladder";
  nav.setAttribute("aria-label", "Page sections");

  var list = document.createElement("ol");
  list.className = "scroll-ladder-card";

  var links = SECTIONS.map(function (section) {
    var item = document.createElement("li");
    var link = document.createElement("a");
    link.className = "scroll-ladder-link";
    link.href = "#" + section.id;
    link.dataset.section = section.id;

    var tick = document.createElement("span");
    tick.className = "scroll-ladder-tick";
    tick.setAttribute("aria-hidden", "true");

    var label = document.createElement("span");
    label.className = "scroll-ladder-label";
    label.textContent = section.label;

    link.appendChild(tick);
    link.appendChild(label);
    item.appendChild(link);
    list.appendChild(item);
    return link;
  });

  nav.appendChild(list);
  document.body.appendChild(nav);

  function headerOffset() {
    var header = document.querySelector(".site-header");
    var height = header ? header.getBoundingClientRect().height : 76;
    return Math.round(height + 12);
  }

  function setActive(id) {
    links.forEach(function (link) {
      var active = link.dataset.section === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function currentSection() {
    var doc = document.documentElement;
    var scrollY = window.scrollY || doc.scrollTop || 0;
    var viewport = window.innerHeight || doc.clientHeight;
    var maxScroll = Math.max(0, doc.scrollHeight - viewport);

    if (scrollY <= 8) return "top";
    if (maxScroll > 0 && scrollY >= maxScroll - 8) return "clinics";

    var marker = scrollY + headerOffset() + 8;
    var active = "top";
    for (var i = 0; i < SECTIONS.length; i++) {
      var el = document.getElementById(SECTIONS[i].id);
      if (!el) continue;
      var top = el.getBoundingClientRect().top + scrollY;
      if (top <= marker) active = SECTIONS[i].id;
    }
    return active;
  }

  var ticking = false;
  function update() {
    ticking = false;
    setActive(currentSection());
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  function jumpTo(id) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var behavior = reduce ? "auto" : "smooth";
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: behavior });
    } else {
      var el = document.getElementById(id);
      if (!el) return;
      var top = el.getBoundingClientRect().top + (window.scrollY || 0) - headerOffset();
      window.scrollTo({ top: Math.max(0, top), behavior: behavior });
    }
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    setActive(id);
  }

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      jumpTo(link.dataset.section);
      if (event.detail > 0) link.blur();
    });
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
  window.addEventListener("load", update);
  update();
})();
