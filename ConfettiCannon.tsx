import React, { useEffect, useState } from 'react';

const PARTICLE_COUNT = 150;
const COLORS = ['#FFD700', '#FF69B4', '#E6E6FA', '#FFFFFF', '#8B0000'];

interface ConfettiParticle {
    id: number;
    style: React.CSSProperties;
}

const ConfettiCannon: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [particles, setParticles] = useState<ConfettiParticle[]>([]);

    useEffect(() => {
        const generatedParticles: ConfettiParticle[] = [];
        const { innerWidth, innerHeight } = window;
        
        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const fromLeft = Math.random() > 0.5;
            const xEnd = (Math.random() - 0.5) * innerWidth * 0.6;
            generatedParticles.push({
                id: i,
                style: {
                    backgroundColor: COLORS[Math.floor(Math.random() * COLORS.length)],
                    left: fromLeft ? `${Math.random() * -20}px` : `${innerWidth + Math.random() * 20}px`,
                    top: `${Math.random() * innerHeight * 0.5 + innerHeight * 0.25}px`,
                    width: `${Math.random() * 8 + 4}px`,
                    height: `${Math.random() * 8 + 4}px`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                    animationDelay: `${Math.random() * 0.2}s`,
                    '--x-end': `${fromLeft ? xEnd + 100 : xEnd - 100}px`,
                    '--x-end-fall': `${xEnd + (Math.random() - 0.5) * 200}px`,
                } as React.CSSProperties,
            });
        }
        setParticles(generatedParticles);

        const timer = setTimeout(onComplete, 5000); // Corresponds to animation duration
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="confetti-container">
            {particles.map(p => (
                <div key={p.id} className="confetti-particle" style={p.style}></div>
            ))}
        </div>
    );
};

export default ConfettiCannon;