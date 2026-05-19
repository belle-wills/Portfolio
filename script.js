// Small scroll animation for the portfolio cards and sections
const revealItems = document.querySelectorAll(".section, .project-card, .timeline-item, .hero-card");

revealItems.forEach((item) => {
  item.classList.add("reveal");
});

const revealOnScroll = () => {
  const triggerPoint = window.innerHeight * 0.88;

  revealItems.forEach((item) => {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < triggerPoint) {
      item.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
