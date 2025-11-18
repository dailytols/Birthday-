
import React, { useEffect, useRef } from 'react';

interface HeartsContainerProps {
    emoji?: string;
    count?: number;
}

const HeartsContainer: React.FC<HeartsContainerProps> = ({ emoji = '❤️', count = 30 }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const createHeart = () => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.textContent = emoji;

            const size = Math.random() * 2 + 1;
            const startX = Math.random() * 100;
            const duration = Math.random() * 10 + 10;

            heart.style.fontSize = `${size}rem`;
            heart.style.left = `${startX}vw`;
            heart.style.animationDuration = `${duration}s`;
            heart.style.setProperty('--wobble-x', `${(Math.random() - 0.5) * 40}px`);
            heart.style.setProperty('--rotation', `${(Math.random() - 0.5) * 30}deg`);

            container.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        };

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createHeart();
            }, i * 300);
        }

        const intervalId = setInterval(createHeart, 300);

        return () => {
            clearInterval(intervalId);
            if (container) {
                container.innerHTML = '';
            }
        };
    }, [emoji, count]);

    return <div ref={containerRef} className="hearts-container"></div>;
};

export default HeartsContainer;
