(function () {
  "use strict";

  const STORAGE_KEY = "edu_phishing_participations_v1";

  const loginScreen = document.getElementById("loginScreen");
  const debriefScreen = document.getElementById("debriefScreen");
  const form = document.getElementById("phishingDemoForm");
  const usernameField = document.getElementById("usernameField");
  const passwordField = document.getElementById("passwordField");
  const toggleVisibilityBtn = document.getElementById("toggleVisibilityBtn");
  const loginSubmitBtn = document.getElementById("loginSubmitBtn");
  const restartSimBtn = document.getElementById("restartSimBtn");

  const usernameError = document.getElementById("usernameError");
  const passwordError = document.getElementById("passwordError");
  const participationCount = document.getElementById("participationCount");
  const participationTableBody = document.getElementById("participationTableBody");

  /**
   * Charge les participations fictives enregistrées localement pour la session pédagogique.
   */
  function loadParticipations() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  /**
   * Sauvegarde la liste des participations fictives dans le stockage local du navigateur.
   */
  function saveParticipations(items) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (_err) {
      // Ignore les erreurs liées au mode privé ou aux quotas du navigateur
    }
  }

  /**
   * Formate une date ISO en date/heure lisible en français.
   */
  function formatDateTime(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) {
      return "—";
    }
    return new Intl.DateTimeFormat("fr-FR", {
      dateStyle: "short",
      timeStyle: "medium"
    }).format(date);
  }

  /**
   * Valide que les champs de démonstration sont renseignés avant la simulation.
   */
  function validateInputs() {
    let valid = true;
    usernameError.textContent = "";
    passwordError.textContent = "";

    const username = usernameField.value.trim();
    const password = passwordField.value;

    if (!username) {
      usernameError.textContent = "Veuillez saisir un nom d'utilisateur fictif.";
      valid = false;
    } else if (username.length < 2) {
      usernameError.textContent = "Le pseudonyme fictif doit contenir au moins 2 caractères.";
      valid = false;
    }

    if (!password) {
      passwordError.textContent = "Veuillez saisir un mot de passe de démonstration.";
      valid = false;
    } else if (password.length < 4) {
      passwordError.textContent = "Le mot de passe de démonstration doit contenir au moins 4 caractères.";
      valid = false;
    }

    return valid;
  }

  /**
   * Affiche le tableau des participations fictives et l'horodatage.
   */
  function renderParticipations(items) {
    participationTableBody.textContent = "";
    const total = items.length;
    participationCount.textContent = `${total} participation${total > 1 ? "s" : ""}`;

    if (total === 0) {
      const emptyRow = document.createElement("tr");
      const emptyCell = document.createElement("td");
      emptyCell.colSpan = 4;
      emptyCell.textContent = "Aucune participation fictive enregistrée pour le moment.";
      emptyRow.appendChild(emptyCell);
      participationTableBody.appendChild(emptyRow);
      return;
    }

    // Affiche les participations les plus récentes en premier
    const ordered = items.slice().reverse();

    ordered.forEach(function (entry) {
      const row = document.createElement("tr");

      const idCell = document.createElement("td");
      idCell.textContent = String(entry.id);

      const userCell = document.createElement("td");
      userCell.textContent = entry.fictionalUsername;

      const passCell = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = "demo-secret-tag";
      badge.textContent = entry.demoPassword;
      passCell.appendChild(badge);

      const dateCell = document.createElement("td");
      dateCell.textContent = formatDateTime(entry.submittedAt);

      row.appendChild(idCell);
      row.appendChild(userCell);
      row.appendChild(passCell);
      row.appendChild(dateCell);
      participationTableBody.appendChild(row);
    });
  }

  /**
   * Réinitialise les champs du formulaire après la soumission.
   */
  function resetFormFields() {
    usernameField.value = "";
    passwordField.value = "";
    passwordField.type = "password";
    toggleVisibilityBtn.textContent = "Afficher";
  }

  toggleVisibilityBtn.addEventListener("click", function () {
    const isHidden = passwordField.type === "password";
    passwordField.type = isHidden ? "text" : "password";
    toggleVisibilityBtn.textContent = isHidden ? "Masquer" : "Afficher";
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateInputs()) {
      return;
    }

    const fictionalUsername = usernameField.value.trim();
    const demoPassword = passwordField.value;

    loginSubmitBtn.disabled = true;
    loginSubmitBtn.textContent = "Connexion en cours...";

    // Simule un temps de traitement avant l'affichage du retour pédagogique
    window.setTimeout(function () {
      const existing = loadParticipations();
      const nextId = existing.length > 0 ? existing[existing.length - 1].id + 1 : 1;

      const record = {
        id: nextId,
        fictionalUsername: fictionalUsername,
        demoPassword: demoPassword,
        submittedAt: new Date().toISOString()
      };

      existing.push(record);
      saveParticipations(existing);
      renderParticipations(existing);
      resetFormFields();

      loginScreen.classList.add("hidden");
      debriefScreen.classList.remove("hidden");

      loginSubmitBtn.disabled = false;
      loginSubmitBtn.textContent = "Se connecter";
    }, 600);
  });

  restartSimBtn.addEventListener("click", function () {
    debriefScreen.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    usernameError.textContent = "";
    passwordError.textContent = "";
    usernameField.focus();
  });

  renderParticipations(loadParticipations());
})();
