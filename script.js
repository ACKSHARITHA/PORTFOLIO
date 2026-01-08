// Optional: Add interactive effects if needed
document.addEventListener("DOMContentLoaded", () => {
    const skillBars = document.querySelectorAll(".skill-progress");
    skillBars.forEach(bar => {
        bar.style.width = bar.style.width; // triggers animation
    });
});
