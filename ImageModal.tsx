import React, { useEffect } from 'react';

interface ImageModalProps {
    imageUrl: string | null;
    onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ imageUrl, onClose }) => {
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!imageUrl) return null;

    return (
        <div className="modal active" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="close-btn" onClick={onClose}>&times;</span>
                <img src={imageUrl} className="modal-img" alt="Zoomed Memory" />
                <a href={imageUrl} download="memory_photo.png" className="download-btn">Download Image</a>
            </div>
        </div>
    );
};

export default ImageModal;