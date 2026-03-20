import React, { useState } from 'react';
import { useNavigation } from './hooks/useNavigation';
import { pageTitles } from './constants';

import Header from './components/Header';
import HomePage from './components/HomePage';
import WeatherPage from './components/WeatherPage';
import CalculatorsPage from './components/CalculatorsPage';
import FertilizerCalculatorPage from './components/FertilizerCalculatorPage';
import GestationCalculatorPage from './components/GestationCalculatorPage';
import LibraryPage from './components/LibraryPage';
import CropLibraryPage from './components/CropLibraryPage';
import AnimalLibraryPage from './components/AnimalLibraryPage';
import ContentPage from './components/ContentPage';
import AiHelpPage from './components/AiHelpPage';
import Modal from './components/Modal';
import OnboardingPage from './components/OnboardingPage';
import PestIDPage from './components/PestIDPage';

import { libraryContent } from './constants';

const App: React.FC = () => {
    const [showOnboarding, setShowOnboarding] = useState(() => {
        return localStorage.getItem('onboardingComplete') !== 'true';
    });
    
    const { currentPage, navigationStack, navigateTo, goBack } = useNavigation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState({ title: '', text: '' });

    const handleOnboardingComplete = () => {
        localStorage.setItem('onboardingComplete', 'true');
        setShowOnboarding(false);
    };

    const showModal = (title: string, text: string) => {
        setModalContent({ title, text });
        setIsModalOpen(true);
    };

    const hideModal = () => {
        setIsModalOpen(false);
    };

    const renderPage = () => {
        // Check if it's a dynamic content page
        if (libraryContent[currentPage]) {
            return <ContentPage content={libraryContent[currentPage]} />;
        }

        switch (currentPage) {
            case 'home-page':
                return <HomePage navigateTo={navigateTo} showModal={showModal} />;
            case 'weather-page':
                return <WeatherPage showModal={showModal}/>;
            case 'calculators-page':
                return <CalculatorsPage navigateTo={navigateTo} />;
            case 'fertilizer-calculator-page':
                return <FertilizerCalculatorPage />;
            case 'gestation-calculator-page':
                return <GestationCalculatorPage />;
            case 'library-page':
                return <LibraryPage navigateTo={navigateTo} />;
            case 'crop-library-page':
                return <CropLibraryPage navigateTo={navigateTo} />;
            case 'animal-library-page':
                return <AnimalLibraryPage navigateTo={navigateTo} />;
            case 'ai-help-page':
                return <AiHelpPage />;
            case 'pest-id-page':
                return <PestIDPage />;
            default:
                return <HomePage navigateTo={navigateTo} showModal={showModal} />;
        }
    };
    
    if (showOnboarding) {
        return <OnboardingPage onComplete={handleOnboardingComplete} />;
    }
    
    const isChatPage = currentPage === 'ai-help-page';

    return (
        <div className="max-w-md sm:max-w-xl md:max-w-4xl mx-auto bg-slate-50 shadow-lg min-h-screen flex flex-col">
            <Header
                pageId={currentPage}
                pageTitle={pageTitles[currentPage] || 'KurimaSmart'}
                navigationStack={navigationStack}
                goBack={goBack}
            />
            <main className={`flex-grow flex flex-col ${isChatPage ? 'overflow-hidden' : 'p-4 md:p-6 lg:p-8 overflow-y-auto scrollbar-hide'}`}>
                {renderPage()}
            </main>
            <Modal
                isOpen={isModalOpen}
                onClose={hideModal}
                title={modalContent.title}
                text={modalContent.text}
            />
        </div>
    );
};

export default App;