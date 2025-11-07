document.addEventListener("DOMContentLoaded", () => {
    // Screen Elements
    const welcomeScreen = document.getElementById("welcome-screen");
    const presentationScreen = document.getElementById("presentation-screen");
    const endScreen = document.getElementById("end-screen");

    // Form & Button Elements
    const setupForm = document.getElementById("setup-form");
    const pptUrlInput = document.getElementById("ppt-url");
    const timeInput = document.getElementById("time-input");
    const restartBtn = document.getElementById("restart-btn");

    // Display Elements
    const slideViewer = document.getElementById("slide-viewer");
    const timerDisplay = document.getElementById("timer-display");

    let timerInterval = null;

    // --- Event Listeners ---

    // Handle form submission to start the presentation
    setupForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const presentationUrl = pptUrlInput.value.trim();
        const totalMinutes = parseInt(timeInput.value, 10);

        // --- Validation ---
        if (isNaN(totalMinutes) || totalMinutes <= 0) {
            alert("Error: Please enter a valid number of minutes.");
            return;
        }

        // Validate that the URL is a proper Google Slides embed link
        if (!presentationUrl.startsWith("https://docs.google.com/presentation/") || !(presentationUrl.includes("/embed") || presentationUrl.includes("/pub"))) {
            alert('Error: Please provide a valid Google Slides "Publish to the web" embed URL.');
            return;
        }
        
        startPresentation(presentationUrl, totalMinutes);
    });

    // Handle restart button click
    restartBtn.addEventListener("click", () => {
        resetApplication();
    });

    // --- Core Functions ---

    /**
     * Starts the presentation view and timer.
     * @param {string} url - The URL of the Google Slides presentation.
     * @param {number} durationMinutes - The total duration for the timer in minutes.
     */
    function startPresentation(url, durationMinutes) {
        // Switch screens with fade effect
        welcomeScreen.classList.remove("active");
        presentationScreen.classList.add("active");

        // Embed the user-provided presentation
        slideViewer.innerHTML = `<iframe src="${url}" frameborder="0" allowfullscreen="true" mozallowfullscreen="true" webkitallowfullscreen="true"></iframe>`;

        // Start the countdown timer
        startTimer(durationMinutes);
    }

    /**
     * Initializes and runs the countdown timer.
     * @param {number} durationMinutes - The total duration.
     */
    function startTimer(durationMinutes) {
        let totalSeconds = durationMinutes * 60;
        clearInterval(timerInterval); // Clear any existing timer

        timerInterval = setInterval(() => {
            if (totalSeconds <= 0) {
                endPresentation();
                return;
            }
            totalSeconds--;
            updateTimerDisplay(totalSeconds);
        }, 1000);

        updateTimerDisplay(totalSeconds); // Initial display
    }

    /**
     * Updates the timer display element with formatted time.
     * @param {number} seconds - The remaining seconds.
     */
    function updateTimerDisplay(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(remainingSeconds).padStart(2, '0');
        
        timerDisplay.textContent = `${formattedMinutes}:${formattedSeconds}`;
    }

    /**
     * Ends the presentation and shows the end screen.
     */
    function endPresentation() {
        clearInterval(timerInterval);
        presentationScreen.classList.remove("active");
        endScreen.classList.add("active");
        slideViewer.innerHTML = ""; // Clear the iframe to stop the presentation
    }

    /**
     * Resets the application to its initial state.
     */
    function resetApplication() {
        endScreen.classList.remove("active");
        welcomeScreen.classList.add("active");

        setupForm.reset();
        timerDisplay.textContent = "00:00";
    }
});