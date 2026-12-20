// Current year in footer
    document.getElementById("year").textContent = new Date().getFullYear();

    // Close the mobile navigation after a menu item is selected
    document.querySelectorAll("#navContent .nav-link").forEach(link => {
      link.addEventListener("click", () => {
        const menu = document.getElementById("navContent");
        if (menu.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });

    // Service cards pre-select the matching department in the appointment form
    document.querySelectorAll(".service-link").forEach(link => {
      link.addEventListener("click", () => {
        const service = link.dataset.service;
        document.getElementById("department").value = service;
      });
    });

    // Prevent selecting a date in the past
    const dateInput = document.getElementById("visitDate");
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
    dateInput.min = localToday;

    // Bootstrap form validation + demo confirmation
    const appointmentForm = document.getElementById("appointmentForm");
    appointmentForm.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();

      if (!appointmentForm.checkValidity()) {
        appointmentForm.classList.add("was-validated");
        return;
      }

      const patientName = document.getElementById("fullName").value.trim();
      const service = document.getElementById("department").value;
      const message = document.getElementById("formMessage");
      message.textContent = `Thank you, ${patientName}! Your request for ${service} has been prepared. This is a demo only; please contact the clinic directly to confirm an appointment.`;
      message.classList.remove("d-none");
      appointmentForm.classList.remove("was-validated");
      appointmentForm.reset();
      dateInput.min = localToday;
      message.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Back-to-top button appears after scrolling
    const backTop = document.getElementById("backTop");
    window.addEventListener("scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 450);
    });
    backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
