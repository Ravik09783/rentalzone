// Plain helpers shared by the server view and the client grid.

export const usablePhotos = (photos) => (Array.isArray(photos) ? photos.filter((p) => p && p.image) : []);

export const photoCategory = (photo) => (photo?.category ?? "").trim();

export const photoCategories = (photos) => [...new Set(photos.map(photoCategory).filter(Boolean))];
