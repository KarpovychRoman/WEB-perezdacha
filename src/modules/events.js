import { fetchImages } from './api.js';
import { displayImages } from './gallery.js';

let currentPage = 1;

export function initializeEventListeners() {
    const loadMoreBtn = document.getElementById('load-more-btn');

    if (!loadMoreBtn) return;

    loadMoreBtn.addEventListener('click', async () => {
        currentPage++; // Збільшуємо сторінку для пагінації
        loadMoreBtn.innerText = 'Завантаження...';
        loadMoreBtn.disabled = true;

        const nextImages = await fetchImages(currentPage);
        displayImages(nextImages);

        loadMoreBtn.innerText = 'Завантажити ще котиків';
        loadMoreBtn.disabled = false;
    });
}