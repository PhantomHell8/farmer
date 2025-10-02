/*!
 * FOLLOW ME ON INSTAGRAM
 * https://instagram.com/adiirmd/
 * THANK YOU !!!
 */
//
// Scripts
//

window.addEventListener("DOMContentLoaded", (event) => {
  // Navbar shrink function
  var navbarShrink = function () {
    const navbarCollapsible = document.body.querySelector("#mainNav");
    if (!navbarCollapsible) {
      return;
    }
    if (window.scrollY === 0) {
      navbarCollapsible.classList.remove("navbar-shrink");
    } else {
      navbarCollapsible.classList.add("navbar-shrink");
    }
  };

  // Shrink the navbar
  navbarShrink();

  // Shrink the navbar when page is scrolled
  document.addEventListener("scroll", navbarShrink);

  // Activate Bootstrap scrollspy on the main nav element
  const mainNav = document.body.querySelector("#mainNav");
  if (mainNav) {
    new bootstrap.ScrollSpy(document.body, {
      target: "#mainNav",
      offset: 72,
    });
  }

  // Collapse responsive navbar when toggler is visible
  const navbarToggler = document.body.querySelector(".navbar-toggler");
  const responsiveNavItems = [].slice.call(document.querySelectorAll("#navbarResponsive .nav-link"));
  responsiveNavItems.map(function (responsiveNavItem) {
    responsiveNavItem.addEventListener("click", () => {
      if (window.getComputedStyle(navbarToggler).display !== "none") {
        navbarToggler.click();
      }
    });
  });
});

//Contact form js
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwAP3aeZ2A-0QwFeghPtoFMxodlOQhkZys5ctITvqmQbOgNx8At2RMXsHC__5DTH9-h/exec"; // dari langkah 2

  function sendEmail() {
    // ambil elemen yang udah ada di HTML lo
    const form = document.forms['contact-form'];
    const btnKirim   = document.querySelector('.btn-kirim');
    const btnLoading = document.querySelector('.btn-loading');
    const myAlert    = document.querySelector('.my-alert');

    // loading ON
    btnKirim.classList.add('d-none');
    btnLoading.classList.remove('d-none');

    const payload = {
      nama:   (form.nama?.value || '').trim(),
      email:  (form.email?.value || '').trim(),
      nomor:  String(form.nomor?.value || '').trim(),
      pesan:  (form.pesan?.value || '').trim(),
      page:   location.href,
      ua:     navigator.userAgent
    };

    // kirim ke Apps Script
    fetch(SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors', // biar aman CORS
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // simple header
      body: JSON.stringify(payload)
    })
    .then(() => {
      // loading OFF
      btnLoading.classList.add('d-none');
      btnKirim.classList.remove('d-none');

      // munculin alert sukses (elemen lo udah ada)
      myAlert.classList.remove('d-none');

      // form akan di-reset oleh onsubmit="... reset(); ..." yang udah ada
    })
    .catch(err => {
      btnLoading.classList.add('d-none');
      btnKirim.classList.remove('d-none');
      alert('Gagal kirim: ' + err);
    });
  }