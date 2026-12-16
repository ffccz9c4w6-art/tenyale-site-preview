(function () {
  "use strict";
  var header = document.getElementById("siteHeader");
  document.getElementById("menuBtn").addEventListener("click", function () {
    var open = header.classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var dock = document.getElementById("inquiryDock");
  var toggle = document.getElementById("inquiryToggle");
  function setDock(open, product) {
    dock.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && product) {
      var need = document.getElementById("d-need");
      if (need && need.value.indexOf(product) === -1) {
        need.value = (product + " \u2014 model: , material/finish: , quantity: , target market/certification: ") +
          (need.value ? "\n" + need.value : "");
      }
    }
  }
  toggle.addEventListener("click", function () {
    setDock(!dock.classList.contains("open"));
  });
  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-quote]");
    if (q) setDock(true, q.getAttribute("data-quote"));
  });
  document.querySelectorAll("form.inquiry-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      if (!name.value.trim() || !email.value.trim() || email.value.indexOf("@") === -1) {
        (name.value.trim() ? email : name).focus();
        return;
      }
      var lines = [
        "Name: " + name.value.trim(),
        "Email: " + email.value.trim(),
        "Phone / WhatsApp / WeChat: " + (form.querySelector('[name="phone"]').value.trim() || "-"),
        "Company: " + (form.querySelector('[name="company"]').value.trim() || "-"),
        "",
        "Product requirements:",
        form.querySelector('[name="need"]').value.trim() || "-"
      ];
      var href = "mailto:sales@tenyale.com" +
        "?subject=" + encodeURIComponent("Inquiry from tenyale.com \u2014 " + name.value.trim()) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      var ok = form.querySelector(".form-ok");
      if (ok) ok.style.display = "block";
    });
  });
  document.getElementById("year").textContent = new Date().getFullYear();
})();
