// Image storage utility for managing uploaded images
// Uses localStorage for development, can be easily upgraded to cloud storage

export interface StoredImage {
    id: string;
    category: 'hero' | 'trainer' | 'gallery' | 'offer' | 'other';
    name: string;
    url: string; // base64 or cloud URL
    uploadedAt: string;
}

const STORAGE_KEY = 'gymAppImages';

export const imageStore = {
    // Get all images
    getAllImages: (): StoredImage[] => {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    // Get images by category
    getImagesByCategory: (category: StoredImage['category']): StoredImage[] => {
        const allImages = imageStore.getAllImages();
        return allImages.filter(img => img.category === category);
    },

    // Save a new image
    saveImage: (image: Omit<StoredImage, 'id' | 'uploadedAt'>): StoredImage => {
        const allImages = imageStore.getAllImages();
        const newImage: StoredImage = {
            ...image,
            id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            uploadedAt: new Date().toISOString(),
        };
        allImages.push(newImage);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(allImages));
        return newImage;
    },

    // Delete an image
    deleteImage: (id: string): boolean => {
        const allImages = imageStore.getAllImages();
        const filteredImages = allImages.filter(img => img.id !== id);
        if (filteredImages.length < allImages.length) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredImages));
            return true;
        }
        return false;
    },

    // Update an image
    updateImage: (id: string, updates: Partial<Omit<StoredImage, 'id'>>): StoredImage | null => {
        const allImages = imageStore.getAllImages();
        const index = allImages.findIndex(img => img.id === id);
        if (index !== -1) {
            allImages[index] = { ...allImages[index], ...updates };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(allImages));
            return allImages[index];
        }
        return null;
    },

    // Convert file to base64
    fileToBase64: (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
    },
};
