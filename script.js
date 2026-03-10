document.addEventListener("DOMContentLoaded", () => {
    const landingSection = document.getElementById("landing");
    const dashboardSection = document.getElementById("dashboard");
    const openDashboardBtn = document.getElementById("open-dashboard-btn");

    const startCleanupBtn = document.getElementById("start-cleanup-btn");
    const cleanupSuggestionsSection = document.getElementById("cleanup-suggestions");
    const currentDateDisplay = document.getElementById("current-date");

    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    currentDateDisplay.textContent = new Date().toLocaleDateString('en-US', options);

    openDashboardBtn.addEventListener("click", () => {
        landingSection.classList.remove("active");
        landingSection.classList.add("hidden");

        dashboardSection.classList.remove("hidden");
        dashboardSection.classList.add("active");

        setTimeout(animateMetrics, 100);
    });

    startCleanupBtn.addEventListener("click", () => {
        cleanupSuggestionsSection.classList.remove("hidden");
        cleanupSuggestionsSection.classList.add("active");

        startCleanupBtn.textContent = "Cleanup Started ✓";
        startCleanupBtn.style.background = "rgba(20, 184, 166, 0.2)";
        startCleanupBtn.style.color = "var(--accent-teal)";
        startCleanupBtn.style.borderColor = "var(--accent-teal)";

        setTimeout(() => {
            cleanupSuggestionsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    });

    function animateMetrics() {
        const allProgressBars = document.querySelectorAll(".progress-fill, .bar-fill");

        allProgressBars.forEach(bar => {
            const targetWidth = bar.getAttribute("data-target");
            bar.style.width = targetWidth;
        });

        const circularProgress = document.querySelector(".circular-progress");
        const scoreValueText = document.querySelector(".score-value");

        if (circularProgress) {
            const targetScore = parseInt(circularProgress.getAttribute("data-score"), 10);
            let currentScore = 0;

            const animationInterval = setInterval(() => {
                currentScore++;
                scoreValueText.textContent = `${currentScore}%`;
                circularProgress.style.background = `conic-gradient(var(--accent-warning) ${currentScore * 3.6}deg, rgba(255, 255, 255, 0.1) 0deg)`;

                if (currentScore >= targetScore) {
                    clearInterval(animationInterval);
                }
            }, 20);
        }
    }
});
