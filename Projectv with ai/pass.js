// Smooth scroll animation
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// DOWNLOAD COUNTER API
const downloadBtn = document.getElementById("downloadBtn");
const downloadCount = document.getElementById("downloadCount");

const API_URL = "http://localhost:5000/downloads";

// Load current count on page start
async function loadDownloadCount() {
    const res = await fetch(API_URL);
    const data = await res.json();
    downloadCount.textContent = `Downloads: ${data.count}`;
}

// Increase count when clicking download
async function increaseDownloadCount() {
    const res = await fetch(API_URL);
    const data = await res.json();
    const newCount = data.count + 1;

    // Update count in server
    await fetch(API_URL, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ count: newCount })
    });

    // Update UI instantly
    downloadCount.textContent = `Downloads: ${newCount}`;

    // Start APK download (replace with real link)
    window.location.href = "your-apk-file-link.apk";
}

// Event listener
downloadBtn.addEventListener("click", increaseDownloadCount);

// Load count immediately
loadDownloadCount();
