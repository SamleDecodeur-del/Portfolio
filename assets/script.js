// Animation des barres de compétences
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level + "%";
      }
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll(".progress-bar")
  .forEach((bar) => skillObserver.observe(bar));

// Gestion du Scrollytelling
const mapDisplay = document.getElementById("map-display");
const steps = document.querySelectorAll(".step");

const stepObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // Activation du changement quand l'élément occupe le milieu de l'écran
      if (entry.isIntersecting) {
        const imagePath = entry.target.getAttribute("data-map");

        // Lancement du fondu
        mapDisplay.style.opacity = 0;

        setTimeout(() => {
          mapDisplay.style.backgroundImage = `url('${imagePath}')`;
          mapDisplay.style.opacity = 1;
        }, 300);
      }
    });
  },
  {
    threshold: 0.5, // Déclanchement quand 50% du bloc texte est visible
  },
);

steps.forEach((step) => stepObserver.observe(step));

// Bouton Partager
document.getElementById("shareBtn").onclick = () => {
  navigator.clipboard.writeText(window.location.href);
  alert("Lien copié !");
};

// Scroll smooth flèche
document.getElementById("scrollToAbout").onclick = () => {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
};
