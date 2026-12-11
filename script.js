
// ========================================
// SERVED BY RHEYYA — WEBSITE FUNCTIONALITY
// ========================================

// Retrieve the elements from our HTML.
const copyButton = document.getElementById("copyButton");
const copyButtonText = document.getElementById("copyButtonText");
const serverName = document.getElementById("serverName");
const copyToast = document.getElementById("copyToast");
const toastTitle = document.getElementById("toastTitle");
const toastMessage = document.getElementById("toastMessage");
const toastIcon = document.querySelector(".toast-icon");

// Store the timer so repeated clicks don't overlap.
let resetTimer;

// Copy text using the browser's clipboard API.
async function copyName() {
    const name = serverName.textContent.trim();

    try {
        await navigator.clipboard.writeText(name);
        return true;
    } catch (error) {
        // Fallback for browsers that restrict clipboard access.
        const textArea = document.createElement("textarea");

        textArea.value = name;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";

        document.body.appendChild(textArea);
        textArea.select();

        let copied = false;

        try {
            copied = document.execCommand("copy");
        } catch (error) {
            console.error("Unable to copy name:", error);
        } finally {
            textArea.remove();
        }

        return copied;
    }
}

// Run this function whenever the copy button is clicked.
copyButton.addEventListener("click", async () => {

    const success = await copyName();

    // Clear any previous notification timer.
    clearTimeout(resetTimer);

    if (success) {

        // Update the button to show a successful copy.
        copyButton.classList.add("copied");
        copyButtonText.textContent = "Name copied!";

        // Display the success notification.
        toastIcon.textContent = "✓";
        toastTitle.textContent = "Rheyya copied!";
        toastMessage.textContent =
            "You can now paste my name into your review.";

    } else {

        // Provide instructions if clipboard access fails.
        copyButton.classList.remove("copied");
        copyButtonText.textContent = "Copy my name";

        toastIcon.textContent = "!";
        toastTitle.textContent = "Unable to copy automatically";
        toastMessage.textContent =
            "You can manually select and copy the name Rheyya.";
    }

    // Make the notification visible.
    copyToast.classList.add("show");

    // Reset the button and hide the notification after 3 seconds.
    resetTimer = setTimeout(() => {

        copyButton.classList.remove("copied");
        copyButtonText.textContent = "Copy my name";
        copyToast.classList.remove("show");

    }, 3000);
});
