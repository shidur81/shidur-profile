const yearElement = document.getElementById("year");
const copyButton = document.getElementById("copyEmailBtn");
const copyStatus = document.getElementById("copyStatus");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const email = "shidur.rahman20@gmail.com";

    try {
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = "Email address copied.";
    } catch {
      copyStatus.textContent = "Could not copy automatically. Please copy manually: " + email;
    }
  });
}

const heroElement = document.querySelector(".hero");

const heroThemes = [
  {
    image: "formal-and-informal-translation.webp",
    baseStart: "#dbeaf6",
    baseEnd: "#f1f6fb",
    glowOne: "rgba(25, 136, 142, 0.32)",
    glowTwo: "rgba(221, 171, 74, 0.3)",
  },
  {
    image: "formal-and-informal-translation.webp",
    baseStart: "#d6ece8",
    baseEnd: "#edf8f5",
    glowOne: "rgba(31, 114, 122, 0.32)",
    glowTwo: "rgba(155, 197, 85, 0.24)",
  },
  {
    image: "formal-and-informal-translation.webp",
    baseStart: "#dfe6f4",
    baseEnd: "#f2f5fb",
    glowOne: "rgba(47, 82, 138, 0.3)",
    glowTwo: "rgba(244, 186, 103, 0.22)",
  },
];

if (heroElement) {
  let currentThemeIndex = 0;

  const applyHeroTheme = (theme) => {
    heroElement.style.setProperty("--hero-photo", `url(\"${theme.image}\")`);
    heroElement.style.setProperty("--hero-base-start", theme.baseStart);
    heroElement.style.setProperty("--hero-base-end", theme.baseEnd);
    heroElement.style.setProperty("--hero-glow-one", theme.glowOne);
    heroElement.style.setProperty("--hero-glow-two", theme.glowTwo);
  };

  applyHeroTheme(heroThemes[currentThemeIndex]);

  setInterval(() => {
    currentThemeIndex = (currentThemeIndex + 1) % heroThemes.length;
    applyHeroTheme(heroThemes[currentThemeIndex]);
  }, 7000);
}
