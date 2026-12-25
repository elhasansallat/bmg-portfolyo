document.addEventListener("DOMContentLoaded", () => {
  const languageButton = document.getElementById("languageButton");
  const themeButton = document.getElementById("themeButton");
  const greeting = document.getElementById("greeting");
  const translatableElements = document.querySelectorAll("[data-tr][data-en]");
  const placeholderElements = document.querySelectorAll(
    "[data-placeholder-tr][data-placeholder-en]"
  );
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");
  const contactForm = document.getElementById("contactForm");

  function updateGreeting(language) {
    if (!greeting) {
      return;
    }

    const hour = new Date().getHours();

    if (language === "tr") {
      if (hour < 12) {
        greeting.textContent = "Günaydın! Portfolyoma hoş geldiniz.";
      } else if (hour < 18) {
        greeting.textContent = "İyi günler! Portfolyoma hoş geldiniz.";
      } else {
        greeting.textContent = "İyi akşamlar! Portfolyoma hoş geldiniz.";
      }
    } else if (hour < 12) {
      greeting.textContent = "Good morning! Welcome to my portfolio.";
    } else if (hour < 18) {
      greeting.textContent = "Good afternoon! Welcome to my portfolio.";
    } else {
      greeting.textContent = "Good evening! Welcome to my portfolio.";
    }
  }

  function setLanguage(language) {
    document.documentElement.lang = language;

    translatableElements.forEach((element) => {
      element.textContent = element.dataset[language];
    });

    placeholderElements.forEach((element) => {
      element.placeholder = element.dataset[`placeholder${language === "tr" ? "Tr" : "En"}`];
    });

    if (languageButton) {
      languageButton.textContent = language === "tr" ? "EN" : "TR";
    }

    updateGreeting(language);
    localStorage.setItem("language", language);
  }

  function setTheme(theme) {
    if (theme === "dark") {
      document.body.classList.add("dark-mode");

      if (themeButton) {
        themeButton.textContent = "☀";
      }
    } else {
      document.body.classList.remove("dark-mode");

      if (themeButton) {
        themeButton.textContent = "☾";
      }
    }

    localStorage.setItem("theme", theme);
  }

  const savedLanguage = localStorage.getItem("language") || "tr";
  const savedTheme = localStorage.getItem("theme") || "light";

  setLanguage(savedLanguage);
  setTheme(savedTheme);

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      const newLanguage = document.documentElement.lang === "tr" ? "en" : "tr";
      setLanguage(newLanguage);
    });
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const isDarkMode = document.body.classList.contains("dark-mode");
      setTheme(isDarkMode ? "light" : "dark");
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        filterButton.classList.remove("active");
      });

      button.classList.add("active");

      projectCards.forEach((card) => {
        const shouldShow =
          selectedCategory === "all" || selectedCategory === card.dataset.category;

        card.classList.toggle("hidden-project", !shouldShow);
      });
    });
  });

  if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");
    const formMessage = document.getElementById("formMessage");
    const formInputs = [nameInput, emailInput, subjectInput, messageInput];

    function showFormMessage(message, type) {
      formMessage.textContent = message;
      formMessage.className = `form-message ${type}-message`;
    }

    formInputs.forEach((input) => {
      input.addEventListener("input", () => {
        input.classList.remove("invalid");
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const language = document.documentElement.lang;
      const emptyInput = formInputs.find((input) => input.value.trim() === "");

      formInputs.forEach((input) => {
        input.classList.remove("invalid");
      });

      if (emptyInput) {
        emptyInput.classList.add("invalid");

        showFormMessage(
          language === "tr"
            ? "Lütfen tüm alanları doldurun."
            : "Please fill in all fields.",
          "error"
        );

        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailInput.value.trim())) {
        emailInput.classList.add("invalid");

        showFormMessage(
          language === "tr"
            ? "Lütfen geçerli bir e-posta adresi girin."
            : "Please enter a valid email address.",
          "error"
        );

        return;
      }

      showFormMessage(
        language === "tr"
          ? "Mesajınız başarıyla gönderildi. Teşekkür ederim!"
          : "Your message has been sent successfully. Thank you!",
        "success"
      );

      contactForm.reset();
    });
  }
});