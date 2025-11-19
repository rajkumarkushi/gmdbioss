document.addEventListener("DOMContentLoaded", () => {
  const dropdowns = document.querySelectorAll(".navbar .dropdown");

  dropdowns.forEach(dropdown => {
    const toggler = dropdown.querySelector("[data-bs-toggle='dropdown']");
    const menu = dropdown.querySelector(".dropdown-menu");

    if (!toggler || !menu) return;

    const bsDropdown = new bootstrap.Dropdown(toggler, {
      autoClose: "outside"
    });

    menu.querySelectorAll(".dropdown-item").forEach(item => {
      item.addEventListener("click", () => {
        bsDropdown.hide();
      });
    });
  });

  document.addEventListener("click", event => {
    dropdowns.forEach(dropdown => {
      if (!dropdown.contains(event.target)) {
        const toggler = dropdown.querySelector("[data-bs-toggle='dropdown']");
        if (!toggler) return;
        const instance = bootstrap.Dropdown.getInstance(toggler);
        if (instance) {
          instance.hide();
        }
      }
    });
  });
});

