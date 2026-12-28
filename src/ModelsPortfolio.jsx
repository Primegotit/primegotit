import { useState, useEffect } from 'react';
import './ModelsPortfolio.css';
import './page5.css';
import { ARTWORKS, ARTWORK_TYPES } from './data/artworkDetails.js';
import { FaYoutube, FaEye, FaTimes, FaExpand, FaCube, FaPalette, FaArrowLeft } from 'react-icons/fa';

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
                <img 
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
                    <img src="/blaunx-mark.png" className="custom-my-logo-small" alt="Blaunx logo" />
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

function ModelsPortfolio({ onBack }) {
    const [lightboxModel, setLightboxModel] = useState(null);
    const [lightboxZoom, setLightboxZoom] = useState(1);
    const [activeType, setActiveType] = useState('All');
    const filteredArtworks = activeType === 'All'
        ? ARTWORKS
        : ARTWORKS.filter((artwork) => artwork.artwork_type === activeType);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            window.location.hash = '#page5';
        }
    };

    const openLightbox = (model) => {
        setLightboxZoom(1);
        setLightboxModel(model);
    };

    const closeLightbox = () => {
        setLightboxModel(null);
        setLightboxZoom(1);
    };

    return (
        <div id="models-portfolio-page">
            {/* Background Video */}
            <video autoPlay muted loop id="bg-video">
                <source src="/backvideo.mp4" type="video/mp4" />
            </video>

            {/* Custom Top Navigation Bar */}
            <nav id="portfolio-custom-nav">
                <a href="#page1" onClick={handleBack} id="logo-section">
                    <img src="/blaunx-mark.png" alt="Blaunx logo" />
                    <h3>Blaunx</h3>
                </a>

                <div className="portfolio-nav-actions">
                    <button onClick={handleBack} className="portfolio-back-btn">
                        <FaArrowLeft /> Back to Portfolio
                    </button>
                    
                </div>
            </nav>

            <div id="page5-portfolio-wrapper">
                <div id="page5-intro">
                    <h3>3D Art &amp; Graphic Design</h3>
                </div>

                <div className="artwork-filters" role="group" aria-label="Filter artwork by type">
                    {ARTWORK_TYPES.map((type) => (
                        <button
                            key={type}
                            type="button"
                            className="artwork-filter"
                            aria-pressed={activeType === type}
                            onClick={() => setActiveType(type)}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                <div id="all-page5-container">
                    {/* Glowing vertical line */}
                    <div id="page5-line"></div>

                    {/* 2-Cards-Per-Row Grid of all 3D Models */}
                    <div id="all-models-box-container">
                        <div className="models-cards-grid">
                            {filteredArtworks.map((model) => (
                                <ModelBox 
                                    key={model.id} 
                                    model={model} 
                                    onOpenLightbox={openLightbox}
                                />
                            ))}
                        </div>

                        {/* Bottom Return CTA */}
                        <div id="view-portfolio-container" className="model-portfolio-return-box">
                            <p><b>Explore other creative disciplines</b></p>
                            <button onClick={handleBack} className="portfolio-bottom-return-btn">
                                <FaArrowLeft /> Return to Main Page
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modern High-Res Lightbox Modal with Zoom/Fade Animations */}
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

                        <div className="model-lightbox-img-wrapper">
                            <img 
                                src={lightboxModel.image_src} 
                                alt={lightboxModel.name} 
                                className="model-lightbox-img" 
                                style={{ transform: `scale(${lightboxZoom})` }}
                            />
                        </div>

                        <div className="model-lightbox-caption">
                            <div className="lightbox-title-row">
                                <h2>{lightboxModel.name}</h2>
                                {lightboxModel.creation_date && <span className="lightbox-date">{lightboxModel.creation_date}</span>}
                            </div>
                            {lightboxModel.description && <p>{lightboxModel.description}</p>}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ModelsPortfolio;
