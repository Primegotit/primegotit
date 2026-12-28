/*
 * This is the single source for the art portfolio.
 * Existing public images use root paths such as `/Untitled.png`.
 * Uploaded images use paths relative to `src/assets/artworks`, such as
 * `3d/my-render.png` or `graphic-design/my-poster.png`.
 * Add optional title, date, category, description, and video_url details for
 * each uploaded image here.
 */
export const ARTWORK_DETAILS = {
    '/Untitled.png': {
        title: 'Silence of Solitude',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'Created in Blender using Cycles rendering. Features cinematic volumetric fog, moody lighting, and detailed textures.',
        video_url: 'https://youtube.com/shorts/bLof_CE92hw?si=8EluIHKXcBj4dTrL',
    },
    '/headphones2.png': {
        title: 'Echoes in the Void',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: '3D Artwork',
        description: 'A cinematic 3D composition exploring silence, isolation, and hidden thoughts. Built with atmospheric lighting, metallic materials, and subtle reflections to create a scene that feels suspended between reality and memory.',
        video_url: 'https://youtube.com/shorts/bLof_CE92hw?si=8EluIHKXcBj4dTrL',
    },
    '/HALLWAY_IMAGE4.png': {
        title: 'Design Space Leak',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Architectural Sci-Fi',
        description: 'Sci-fi environment study exploring color temperature, contrast, and interior architecture pacing.',
        video_url: 'https://youtube.com/shorts/bLof_CE92hw?si=8EluIHKXcBj4dTrL',
    },
    '/female3.png': {
        title: 'Practice Makes Perfect',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Character Sculpt',
        description: 'Sculpting and topology study focusing on facial anatomy, expressive features, and realistic skin shading.',
        video_url: 'https://youtube.com/shorts/H6c_pa8Y_k8?si=EWGHjKKobxeWuPRC',
    },
    '/female4.png': {
        title: 'Press',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Character Art',
        description: 'Exploration of silhouette, edge rim lighting, and character personality through digital 3D sculpting.',
        video_url: 'https://youtube.com/shorts/bLof_CE92hw?si=8EluIHKXcBj4dTrL',
    },
    '/mycity.png': {
        title: 'Neon Metropolis',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Cityscape',
        description: 'Large-scale urban environment featuring towering skyscrapers, flying conduits, and glowing billboard advertisements.',
        video_url: 'https://youtube.com/shorts/bLof_CE92hw?si=8EluIHKXcBj4dTrL',
    },
    '/graphicdesign1.jpg': {
        title: 'Graphic Design Showcase',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Graphic design work exploring typography, color, and layout.',
    },


    // 3D Art (placed in src/assets/artworks/3d/)
    '3d/artboard-1.png': {
        title: 'Artboard 1',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: '3D Artwork',
        description: 'Red-lit atmospheric 3D figure composition.',
    },

    '3d/he-is-our-refuge.png': {
        title: 'He Is Our Refuge',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'Illuminated doorway scene set against dark architecture.',
    },
    '3d/he-will-never-leave-you.png': {
        title: 'He Will Never Leave You',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'Forest scene with warm highlights contrasting dense shadows.',
    },
    '3d/leap-in-the-opposite-direction.png': {
        title: 'Leap in the Opposite Direction',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: '3D Artwork',
        description: 'Vertical composition with cool blue volumetric lighting.',
    },
    '3d/lost-final-2.png': {
        title: 'Lost',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'Lighthouse and coastal scene with glowing green accents.',
    },
    '3d/missed-car.png': {
        title: 'Missed Car',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'Nighttime street/garage composition with low-key lighting.',
    },
    '3d/moonlight.png': {
        title: 'Moonlight',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: '3D Artwork',
        description: 'Reflective blue lunar composition.',
    },
    '3d/noone-cares-official.png': {
        title: 'Noone Cares',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: '3D Artwork',
        description: 'Dramatic cloud and coastal horizon render.',
    },
    '3d/noone-left-2.png': {
        title: 'Noone Left',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'Landscape render with dark silhouette elements.',
    },
    '3d/running-from-the-past.png': {
        title: 'Running from the Past',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: '3D Artwork',
        description: 'Symmetrical framed composition with glowing lower highlights.',
    },
  
};

const uploadedImageUrls = import.meta.glob(
    '../assets/artworks/**/*.{png,jpg,jpeg,webp}',
    { eager: true, query: '?url', import: 'default' }
);

const uploadedArtworks = Object.entries(uploadedImageUrls).map(([sourcePath, imageSrc]) => {
    const relativePath = sourcePath.replace('../assets/artworks/', '');
    const fileName = relativePath.split('/').pop() || 'untitled-artwork';
    const artworkType = relativePath.startsWith('graphic-design/') ? 'Graphic Design' : '3D Art';
    const details = ARTWORK_DETAILS[relativePath] || {};

    return {
        id: relativePath,
        name: details.title || fileName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()),
        creation_date: details.creation_date || '',
        image_src: imageSrc,
        artwork_type: artworkType,
        category: details.category || (artworkType === 'Graphic Design' ? 'Graphic Design' : '3D Artwork'),
        description: details.description || '',
        video_url: details.video_url || '',
    };
});

const existingArtworks = Object.entries(ARTWORK_DETAILS)
    .filter(([sourcePath]) => sourcePath.startsWith('/'))
    .map(([imageSrc, details]) => ({
        ...details,
        id: imageSrc,
        name: details.title,
        image_src: imageSrc,
    }));

export const ARTWORKS = [...existingArtworks, ...uploadedArtworks];
export const ARTWORK_TYPES = ['All', '3D Art', 'Graphic Design'];
