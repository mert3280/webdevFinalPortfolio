// main.js - Portfolio page scripts
// AUTHOR: GitHub Copilot (AI assistant) — 2025-08-28
// CITATIONS: See index.html for full provenance and references

// Image Slideshow - show all images from "personalPortfilio/images/mongerpics" folder
const images = [
    '../images/mongerpics/IMG_1873.jpeg',
    '../images/mongerpics/IMG_1886.jpeg',
    '../images/mongerpics/IMG_1890.jpeg',
    '../images/mongerpics/IMG_1896.jpeg',
    '../images/mongerpics/IMG_8738.jpeg'
];
let currentIndex = 0;
function showNextImage() {
    currentIndex = (currentIndex + 1) % images.length;
    const el = document.getElementById('slideshow-image');
    if (el) el.src = images[currentIndex];
    // small console trace to help debug if slideshow appears static
    console.log('slideshow: now showing index', currentIndex, images[currentIndex]);
}

// Start the slideshow and fetch Quote of the Day after DOM is ready to ensure elements exist
document.addEventListener('DOMContentLoaded', ()=>{
    // --- Quote of the Day (resilient) ---
    const quoteEl = document.getElementById('quote');
    const authorEl = document.getElementById('author');
    if (quoteEl) {

        fetch('https://zenquotes.io/api/random')
            .then(response => response.json())
            .then(data => {
                try {
                    let q, a;
                    if (Array.isArray(data) && data[0]) {
                        q = data[0].q; a = data[0].a;
                    } else if (data && data.q) {
                        q = data.q; a = data.a;
                    }
                    if (q) {
                        quoteEl.textContent = q;
                        if (authorEl) authorEl.textContent = a ? ('- ' + a) : '';
                    } else {
                        throw new Error('Unexpected response shape');
                    }
                } catch (err) {
                    // fallback to a local quote
                    const fb = localQuotes[Math.floor(Math.random() * localQuotes.length)];
                    quoteEl.textContent = fb.q;
                    if (authorEl) authorEl.textContent = '- ' + fb.a;
                    console.error('Quote parse error - used fallback', err, data);
                }
            })
            .catch(err => {
                // Common when opening the page as file:// — browsers block cross-origin requests.
                const fb = localQuotes[Math.floor(Math.random() * localQuotes.length)];
                quoteEl.textContent = fb.q;
                if (authorEl) authorEl.textContent = '- ' + fb.a;
                console.error('Quote fetch failed', err, '\nIf you opened this page via file:// the browser may block network requests.\nTo fix: serve the folder with a local HTTP server and open http://localhost:8000/index.html');
            });
    }

    // --- Slideshow init ---
    const imgEl = document.getElementById('slideshow-image');
    if(imgEl && images.length) imgEl.src = images[0];
    setInterval(showNextImage, 3000); // Change image every 3 seconds
});
