export const fetchPhotos = async (page = 1, limit = 4) => {
  try {
    const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
    
    if (!response.ok) {
      throw new Error("Не вдалося завантажити фото");
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Помилка запиту:", error);
    return [];
  }
};