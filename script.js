const API_KEY = "0BnbDBGX1RCfFwxkwGLmmn11JNNwoWbNDwXGA9xPN1Ndx9da7taWnNp8"; // ← replace this

let page = 1;
let query = "";

const gallery = document.getElementById("gallery");
const loadMoreBtn = document.getElementById("loadMore");

// Fetch images
async function fetchImages(url) {
    const res = await fetch(url, {
        headers: {
            Authorization: API_KEY
        }
    });

    const data = await res.json();
    displayImages(data.photos);
}

// Display images
function displayImages(photos) {
    photos.forEach(photo => {
        const img = document.createElement("img");
        img.src = photo.src.medium;
        gallery.appendChild(img);
    });
}

// Load trending images
function loadTrending() {
    page = 1;
    gallery.innerHTML = "";
    fetchImages(`https://api.pexels.com/v1/curated?page=${page}&per_page=20`);
}

// Search images
function searchImages() {
    query = document.getElementById("searchInput").value;
    page = 1;
    gallery.innerHTML = "";

    fetchImages(`https://api.pexels.com/v1/search?query=${query}&page=${page}&per_page=20`);
}

// Load more button
loadMoreBtn.addEventListener("click", () => {
    page++;

    if (query) {
        fetchImages(`https://api.pexels.com/v1/search?query=${query}&page=${page}&per_page=20`);
    } else {
        fetchImages(`https://api.pexels.com/v1/curated?page=${page}&per_page=20`);
    }
});

// Initial load
loadTrending();