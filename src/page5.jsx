import { useRef, useState } from 'react';
import './page5.css';
import { ARTWORK_GROUPS } from './data/artworkDetails.js';
import { FaYoutube, FaEye, FaTimes, FaExpand, FaCube, FaPalette, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function ModelBox({ model, onOpenLightbox }) {
    const CategoryIcon = model.artwork_type === 'Graphic Design' ? FaPalette : FaCube;

    return (
        <div className="custom-model-box">
            {/* 3D Image Banner with Zoom Effect */}
            <div 
                className="custom-model-image-container"
                onClick={() => onOpenLightbox(model)}
                title="Click to view full render"
            >
                <img loading="lazy" 
                    src={model.image_src} 
                    alt={model.name} 
                    className="custom-model-banner-img"
                />
                
                <div className="custom-model-overlay-gradient"></div>

                <div className="custom-model-image-top">
                    {(model.artwork_type || model.category) && (
                        <span className="custom-model-category-tag">
                        <CategoryIcon style={{ marginRight: '4px', fontSize: '10px' }} />
                            {model.artwork_type}
                            {model.category && model.category !== model.artwork_type && ` · ${model.category}`}
                        </span>
                    )}
                    <span className="custom-model-expand-hint">
                        <FaExpand />
                    </span>
                </div>

            </div>

            {/* Model Details Body */}
            <div className="custom-model-image-text">
                <div className="custom-model-heading-con1">
                    <h1>{model.name}</h1>
                    <div className="custom-model-heading-line"></div>
                    <img loading="lazy" src="/blaunx-mark.png" className="custom-my-logo-small" alt="Blaunx logo" />
                </div>

                {model.description && <p>{model.description}</p>}

                <div className="custom-model-visit-container">
                    <div className="custom-logo-with-line-con">
                        {model.creation_date && <h5>{model.creation_date}</h5>}
                    </div>

                    <div className="custom-model-button-container">
                        {model.video_url && (
                            <a 
                                href={model.video_url} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="custom-model-video-btn"
                            >
                                Video <FaYoutube className="model-btn-icon-yt" />
                            </a>
                        )}
                        <button 
                            onClick={() => onOpenLightbox(model)} 
                            className="custom-model-view-btn"
                        >
                            {model.artwork_type === 'Graphic Design' ? 'View' : 'Render'} <FaEye className="model-btn-icon-eye" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function VisitPortfolio({ onOpenModels }) {
    const handleClick = (e) => {
        if (onOpenModels) {
            e.preventDefault();
            onOpenModels();
        }
    };

    return (
        <div id="view-portfolio-container" className="model-portfolio-cta">
            <div className="model-portfolio-cta-icons">
                <span>
                    <FaCube aria-hidden="true" />
                    <small>3D Art</small>
                </span>
                <span>
                    <FaPalette aria-hidden="true" />
                    <small>Graphic Design</small>
                </span>
            </div>
            <p>View 3D art &amp; graphic design portfolio</p>
            <a href="#/3d-models" onClick={handleClick}>
                View
            </a>
        </div>
    );
}

function Page5({ onOpenModels }) {
    const [lightboxModel, setLightboxModel] = useState(null);
    const [activeVariantIndex, setActiveVariantIndex] = useState(0);
    const [lightboxZoom, setLightboxZoom] = useState(1);
    const [isPanning, setIsPanning] = useState(false);
    const panStart = useRef(null);
    const featured3D = ARTWORK_GROUPS.filter((artwork) => artwork.artwork_type === '3D Art').slice(0, 2);
    const featuredGraphicDesign = ARTWORK_GROUPS.filter((artwork) => artwork.artwork_type === 'Graphic Design').slice(0, 2);
    const featuredModels = [
        ...featured3D,
        ...featuredGraphicDesign,
        ...ARTWORK_GROUPS
            .filter((artwork) => artwork.artwork_type === '3D Art' && !featured3D.includes(artwork))
            .slice(0, Math.max(0, 4 - featured3D.length - featuredGraphicDesign.length)),
    ];

    const openLightbox = (model) => {
        setActiveVariantIndex(0);
        setLightboxZoom(1);
        panStart.current = null;
        setIsPanning(false);
        setLightboxModel(model);
    };

    const closeLightbox = () => {
        setLightboxModel(null);
        setActiveVariantIndex(0);
        setLightboxZoom(1);
        panStart.current = null;
        setIsPanning(false);
    };

    const showVariant = (index) => {
        setActiveVariantIndex(index);
        setLightboxZoom(1);
        panStart.current = null;
        setIsPanning(false);
    };

    const handleImagePointerDown = (event) => {
        if (lightboxZoom <= 1 || event.button !== 0) {
            return;
        }

        const wrapper = event.currentTarget;
        panStart.current = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            scrollLeft: wrapper.scrollLeft,
            scrollTop: wrapper.scrollTop,
        };
        wrapper.setPointerCapture(event.pointerId);
        setIsPanning(true);
        event.preventDefault();
    };

    const handleImagePointerMove = (event) => {
        const start = panStart.current;
        if (!start || start.pointerId !== event.pointerId) {
            return;
        }

        const wrapper = event.currentTarget;
        wrapper.scrollLeft = start.scrollLeft - (event.clientX - start.x);
        wrapper.scrollTop = start.scrollTop - (event.clientY - start.y);
    };

    const handleImagePointerEnd = (event) => {
        const start = panStart.current;
        if (!start || start.pointerId !== event.pointerId) {
            return;
        }

        panStart.current = null;
        setIsPanning(false);
    };

    const lightboxVariants = lightboxModel ? lightboxModel.variants : [];
    const activeLightboxArtwork = lightboxModel
        ? lightboxVariants[activeVariantIndex] || lightboxModel
        : null;

    return (
        <>
            <video autoPlay muted loop id="bg-video">
                <source src="/backvideo.mp4" type="video/mp4" />
            </video>

            <div id="page5">
                <div id="page5-intro">
                    <h3>3D Art &amp; Graphic Design</h3>
                </div>

                <div id="all-page5-container">
                    {/* Glowing orange gradient timeline line */}
                    <div id="page5-line"></div>

                    {/* 2-Cards-Per-Row Grid Container (4 Featured Models) */}
                    <div id="all-models-box-container">
                        <div className="models-cards-grid">
                            {featuredModels.map((model) => (
                                <ModelBox 
                                    key={model.id} 
                                    model={model} 
                                    onOpenLightbox={openLightbox}
                                />
                            ))}
                        </div>

                        <VisitPortfolio onOpenModels={onOpenModels} />
                    </div>
                </div>
            </div>

            {/* Modern High-Res Lightbox Modal with Smooth Scale-In Animation */}
            {lightboxModel && (
                <div className="model-lightbox-overlay" onClick={closeLightbox}>
                    <div 
                        className="model-lightbox-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button 
                            className="model-lightbox-close-btn"
                            onClick={closeLightbox}
                            aria-label="Close Preview"
                        >
                            <FaTimes />
                        </button>

                        <div className="model-lightbox-zoom-controls" role="group" aria-label="Image zoom controls">
                            <button
                                type="button"
                                className="model-lightbox-zoom-btn"
                                onClick={() => setLightboxZoom((zoom) => Math.max(1, zoom - 0.25))}
                                disabled={lightboxZoom <= 1}
                                aria-label="Zoom out"
                            >
                                -
                            </button>
                            <output className="model-lightbox-zoom-level" aria-live="polite">
                                {Math.round(lightboxZoom * 100)}%
                            </output>
                            <button
                                type="button"
                                className="model-lightbox-zoom-btn"
                                onClick={() => setLightboxZoom((zoom) => Math.min(4, zoom + 0.25))}
                                disabled={lightboxZoom >= 4}
                                aria-label="Zoom in"
                            >
                                +
                            </button>
                            <button
                                type="button"
                                className="model-lightbox-zoom-reset"
                                onClick={() => setLightboxZoom(1)}
                                disabled={lightboxZoom === 1}
                            >
                                Reset
                            </button>
                        </div>

                        {lightboxVariants.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    className="model-lightbox-nav-btn model-lightbox-prev-btn"
                                    onClick={() => showVariant((activeVariantIndex - 1 + lightboxVariants.length) % lightboxVariants.length)}
                                    aria-label="Previous image"
                                >
                                    <FaChevronLeft />
                                </button>
                                <button
                                    type="button"
                                    className="model-lightbox-nav-btn model-lightbox-next-btn"
                                    onClick={() => showVariant((activeVariantIndex + 1) % lightboxVariants.length)}
                                    aria-label="Next image"
                                >
                                    <FaChevronRight />
                                </button>
                            </>
                        )}

                        <div
                            key={activeVariantIndex}
                            className={`model-lightbox-img-wrapper${lightboxZoom > 1 ? ' model-lightbox-img-wrapper-zoomed' : ''}${isPanning ? ' model-lightbox-img-wrapper-panning' : ''}`}
                            onPointerDown={handleImagePointerDown}
                            onPointerMove={handleImagePointerMove}
                            onPointerUp={handleImagePointerEnd}
                            onPointerCancel={handleImagePointerEnd}
                            onLostPointerCapture={handleImagePointerEnd}
                        >
                            <img 
                                src={activeLightboxArtwork.image_src}
                                alt={lightboxModel.name} 
                                className="model-lightbox-img" 
                                style={{ transform: `scale(${lightboxZoom})` }}
                                draggable={false}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Page5;