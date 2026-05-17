export const imagesPerRow = 4; // Скільки картинок завантажувати за раз

export async function fetchImages(page) {
    try {
        // Використовуємо безкоштовне API котиків з пагінацією та лімітом
        const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=${imagesPerRow}&page=${page}`);
        if (!response.ok) {
            throw new Error('Помилка завантаження даних');
        }
        return await response.json();
    } catch (error) {
        console.error("Помилка в api.js:", error);
        return [];
    }
}