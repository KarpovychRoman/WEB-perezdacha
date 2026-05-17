export function displayImages(images) {
    const galleryContainer = document.getElementById('gallery');
    
    if (!galleryContainer) return;

    images.forEach(cat => {
        // Створюємо елемент картки
        const card = document.createElement('div');
        card.className = 'card';

        // Створюємо тег зображення
        const img = document.createElement('img');
        img.src = cat.url;
        img.alt = 'Милий котик';
        img.loading = 'lazy'; // Оптимізація завантаження

        card.appendChild(img);
        galleryContainer.appendChild(card);
    });
}