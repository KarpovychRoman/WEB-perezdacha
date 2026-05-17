import { fetchImages } from './modules/api.js';
import { displayImages } from './modules/gallery.js';
import { initializeEventListeners } from './modules/events.js';

export async function init() {
    // Завантажуємо першу порцію картинок (сторінка 1)
    const images = await fetchImages(1);
    displayImages(images);
    
    // Включаємо кнопку "Завантажити ще"
    initializeEventListeners();
}

// Запускаємо додаток
init();