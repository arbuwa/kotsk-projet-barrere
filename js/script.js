
// Recuperation du bouton
const themeToggle = document.getElementById("themeToggle");

// Recuperation du theme enregistre
let theme = localStorage.getItem("theme");

// Mode sombre par defaut
if (theme === null) {
    theme = "dark";
}

// Fonction pour appliquer le theme
function appliquerTheme() {

    if (theme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "☾ Mode sombre";
    } else {
        document.body.classList.remove("light-mode");
        themeToggle.textContent = "☀ Mode clair";
    }

}

// Application du theme au chargement
appliquerTheme();

// Changement de theme au clic
themeToggle.addEventListener("click", function () {

    if (theme === "dark") {
        theme = "light";
    } else {
        theme = "dark";
    }

    // Sauvegarde du choix
    localStorage.setItem("theme", theme);

    // Mise a jour de la page
    appliquerTheme();

});
