
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import PasswordPage from './components/PasswordPage';
import WelcomePage from './components/WelcomePage';
import GamePage from './components/GamePage';
import MemoriesPage from './components/MemoriesPage';
import QuestionPage from './components/QuestionPage';
import FinalSurprisePage from './components/FinalSurprisePage';
import BalloonPopPage from './components/BalloonPopPage';
import { playClickSound, playTransitionSound } from './components/sound';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>(Page.Password);

    // Global click sound listener for buttons
    useEffect(() => {
        const handleClick = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (target.closest('.btn-surprise, .swipe-btn')) {
                playClickSound();
            }
        };
        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, []);

    const showPage = (page: Page) => {
        if (currentPage !== page) {
            playTransitionSound();
        }
        window.scrollTo(0, 0);
        setCurrentPage(page);
    };

    const renderPage = () => {
        switch (currentPage) {
            case Page.Password:
                return <PasswordPage showPage={showPage} />;
            case Page.Welcome:
                return <WelcomePage showPage={showPage} />;
            case Page.Game:
                return <GamePage showPage={showPage} />;
            case Page.Memories:
                return <MemoriesPage showPage={showPage} />;
            case Page.Question:
                return <QuestionPage showPage={showPage} />;
            case Page.BalloonPop:
                return <BalloonPopPage showPage={showPage} />;
            case Page.FinalSurprise:
                return <FinalSurprisePage />;
            default:
                return <PasswordPage showPage={showPage} />;
        }
    };

    return <main>{renderPage()}</main>;
};

export default App;
