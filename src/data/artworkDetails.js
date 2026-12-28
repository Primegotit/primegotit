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

    '3d/nowhere 2.png': {
        title: 'Nowhere',
        creation_date: '2026',
        artwork_type: '3D Art',
        category: 'Environment Art',
        description: 'A nighttime urban courtyard render with the Blaunx wordmark, warm window lights, and a star-filled sky.',
    },


    // 3D Art (placed in src/assets/artworks/3d/)
    '3d/he-is-our-refuge.png': {
        title: 'He Is Our Refuge',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Illuminated doorway scene set against dark architecture.',
    },
    '3d/lost-final-2.png': {
        title: 'Lost',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Lighthouse and coastal scene with glowing green accents.',
    },
    '3d/missed-car.png': {
        title: 'Missed Car',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Nighttime street/garage composition with low-key lighting.',
    },
    '3d/moonlight.png': {
        title: 'Moonlight',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Reflective blue lunar composition.',
    },
    '3d/noone-cares-official.png': {
        title: 'Noone Cares',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Dramatic cloud and coastal horizon render.',
    },
    '3d/noone-left-2.png': {
        title: 'Noone Left',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Landscape render with dark silhouette elements.',
    },
    '3d/running-from-the-past.png': {
        title: 'Running from the Past',
        creation_date: '2026',
        artwork_type: 'Graphic Design',
        category: 'Graphic Design',
        description: 'Symmetrical framed composition with glowing lower highlights.',
    },
  
};

const uploadedImageUrls = import.meta.glob(
    '../assets/artworks/**/*.{png,jpg,jpeg,webp}',
    { eager: true, query: '?url', import: 'default' }
);

const normalizeArtworkFilename = (path) => path
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const uploadedArtworks = Object.entries(uploadedImageUrls).map(([sourcePath, imageSrc]) => {
    const relativePath = sourcePath.replace('../assets/artworks/', '');
    const fileName = relativePath.split('/').pop() || 'untitled-artwork';
    const detectedArtworkType = relativePath.startsWith('graphic-design/') ? 'Graphic Design' : '3D Art';
    const matchingDetails = Object.entries(ARTWORK_DETAILS).find(
        ([detailsPath]) => normalizeArtworkFilename(detailsPath) === normalizeArtworkFilename(fileName)
    );
    const details = ARTWORK_DETAILS[relativePath] || (matchingDetails ? matchingDetails[1] : {});
    const artworkType = details.artwork_type || detectedArtworkType;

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

const artworkVariantSuffixPattern = /[\s_-]+(?:\d+|offi+cial|final|alternate|alt|version|v\d+)$/i;

const stripArtworkVariantSuffixes = (value) => {
    let baseName = value.trim();
    let previousName;

    do {
        previousName = baseName;
        baseName = baseName.replace(artworkVariantSuffixPattern, '').trim();
    } while (baseName && baseName !== previousName);

    return baseName;
};

const getArtworkFileStem = (artwork) => (artwork.id || artwork.image_src)
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '');

export const groupArtworkVariants = (artworks) => {
    const artworkGroups = new Map();

    artworks.forEach((artwork) => {
        const fileStem = getArtworkFileStem(artwork);
        const baseStem = stripArtworkVariantSuffixes(fileStem) || fileStem;
        const groupId = `${artwork.artwork_type}:${normalizeArtworkFilename(baseStem)}`;
        const variants = artworkGroups.get(groupId) || [];
        variants.push(artwork);
        artworkGroups.set(groupId, variants);
    });

    return Array.from(artworkGroups, ([groupId, variants]) => {
        const baseStem = stripArtworkVariantSuffixes(getArtworkFileStem(variants[0]));
        const getVariantOrder = (artwork) => {
            const fileStem = getArtworkFileStem(artwork);
            if (normalizeArtworkFilename(fileStem) === normalizeArtworkFilename(baseStem)) {
                return 0;
            }

            const suffix = fileStem.slice(baseStem.length).replace(/^[\s_-]+/, '');
            const number = suffix.match(/^(?:v)?(\d+)/i);
            return number ? Number(number[1]) : Number.MAX_SAFE_INTEGER;
        };
        const sortedVariants = [...variants].sort((first, second) => {
            const orderDifference = getVariantOrder(first) - getVariantOrder(second);
            return orderDifference || first.id.localeCompare(second.id);
        });
        const primaryArtwork = sortedVariants[0];

        return {
            ...primaryArtwork,
            id: groupId,
            name: stripArtworkVariantSuffixes(primaryArtwork.name),
            variants: sortedVariants,
        };
    });
};

export const ARTWORK_GROUPS = groupArtworkVariants(ARTWORKS);

export const ARTWORK_TYPES = ['All', '3D Art', 'Graphic Design'];
