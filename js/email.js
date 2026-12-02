(function () {
  "use strict";

  if (typeof emailjs !== "undefined") {
    emailjs.init({
      publicKey: "I0PxpVsiEYxWuyxLa"
    });
  }

  var form = document.getElementById("contactForm");
  if (!form) return;

  var status = document.getElementById("formStatus");

  function copy() {
    var en = document.documentElement.lang === "en";
    return en ? {
      sending: "Sending...",
      send: "Send Message",
      ok: "Your message was sent successfully. I'll get back to you soon.",
      error: "The message could not be sent. Please try again or email me at aronortiz90@yahoo.com."
    } : {
      sending: "Enviando...",
      send: "Enviar Mensaje",
      ok: "Tu mensaje fue enviado con éxito. Te responderé pronto.",
      error: "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a aronortiz90@yahoo.com."
    };
  }

  function showStatus(message, kind) {
    if (!status) return;
    status.textContent = message;
    status.classList.remove("is-success", "is-error");
    status.classList.add("is-visible", kind === "error" ? "is-error" : "is-success");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var btn = form.querySelector("button[type='submit']");
    var c = copy();
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ' + c.sending;
    }

    if (typeof emailjs === "undefined") {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ' + c.send;
      }
      showStatus(c.error, "error");
      return;
    }

    emailjs.sendForm("service_00nnwa8", "template_z39lyue", form)
      .then(function () {
        form.reset();
        showStatus(c.ok, "success");
      })
      .catch(function (error) {
        console.error("Error:", error);
        showStatus(c.error, "error");
      })
      .finally(function () {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> ' + c.send;
        }
      });
  });
})();
