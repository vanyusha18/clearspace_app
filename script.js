/**
 * ClearSpace - Digital Cleanup Dashboard Javascript
 * Simple, vanilla JS for UI interactions and animations.
 */

// Wait for the HTML elements to fully load
document.addEventListener("DOMContentLoaded", () => {
  
  // Select DOM Elements needed for interactions
  const landingSection = document.getElementById("landing");
  const dashboardSection = document.getElementById("dashboard");
  const openDashboardBtn = document.getElementById("open-dashboard-btn");
  
  const startCleanupBtn = document.getElementById("start-cleanup-btn");
  const cleanupSuggestionsSection = document.getElementById("cleanup-suggestions");
  const currentDateDisplay = document.getElementById("current-date");
  
  // Set the current date nicely formatted
  const options = { weekday: 'long', month: 'short', day: 'numeric' };
  currentDateDisplay.textContent = new Date().toLocaleDateString('en-US', options);

  // 1. Navigation: Hide Landing, Show Dashboard
  openDashboardBtn.addEventListener("click", () => {
    
    // Hide landing layout
    landingSection.classList.remove("active");
    landingSection.classList.add("hidden");
    
    // Show dashboard layout
    dashboardSection.classList.remove("hidden");
    dashboardSection.classList.add("active");
    
    // Animate the metrics when the dashboard opens
    // We add a tiny delay to ensure the DOM has rendered the new layout so animations are visible
    setTimeout(animateMetrics, 100);
  });

  // 2. Action: Reveal Cleanup Suggestions
  startCleanupBtn.addEventListener("click", () => {
    
    // Unhide the suggestions grid
    cleanupSuggestionsSection.classList.remove("hidden");
    cleanupSuggestionsSection.classList.add("active");
    
    // Give feedback to the user that action was taken
    startCleanupBtn.textContent = "Cleanup Started ✓";
    startCleanupBtn.style.background = "rgba(20, 184, 166, 0.2)"; // Teal background shade
    startCleanupBtn.style.color = "var(--accent-teal)";
    startCleanupBtn.style.borderColor = "var(--accent-teal)";
    
    // Smoothly scroll down so the user can see what just appeared
    setTimeout(() => {
      cleanupSuggestionsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  });

  // 3. Logic: Animate UI Metrics dynamically
  function animateMetrics() {
    
    // Animate horizontal progress bars (Screen Time, App Usage)
    const allProgressBars = document.querySelectorAll(".progress-fill, .bar-fill");
    
    allProgressBars.forEach(bar => {
      // Get the target percentage from the HTML "data-target" attribute
      const targetWidth = bar.getAttribute("data-target");
      
      // Update the CSS width, which triggers the CSS transition automatically
      bar.style.width = targetWidth;
    });

    // Animate the Circular Clutter Score
    const circularProgress = document.querySelector(".circular-progress");
    const scoreValueText = document.querySelector(".score-value");
    
    if (circularProgress) {
      // Get target score from data attribute
      const targetScore = parseInt(circularProgress.getAttribute("data-score"), 10);
      let currentScore = 0;
      
      // Use setInterval to count up over time
      const animationInterval = setInterval(() => {
        currentScore++;
        scoreValueText.textContent = `${currentScore}%`;
        
        // Update the CSS background gradient dynamically to match percentage
        // 3.6 degrees = 1% of a circle
        circularProgress.style.background = `conic-gradient(var(--accent-warning) ${currentScore * 3.6}deg, rgba(255, 255, 255, 0.1) 0deg)`;
        
        // Stop the animation once target is reached
        if (currentScore >= targetScore) {
          clearInterval(animationInterval);
        }
      }, 20); // ms per step (controls speed)
    }
  }

});
