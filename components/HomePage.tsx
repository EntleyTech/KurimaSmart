import React from 'react';
import { PageID } from '../types';
import Icon from './Icon';

interface HomePageProps {
    navigateTo: (pageId: PageID) => void;
    showModal: (title: string, text: string) => void;
}

interface HomeCardProps {
    page?: PageID;
    icon: string;
    title: string;
    subtitle: string;
    color: string;
    onClick: () => void;
}

const HomeCard: React.FC<HomeCardProps> = ({ icon, title, subtitle, color, onClick }) => (
    <div onClick={onClick} className="bg-white p-4 rounded-xl shadow-sm text-center flex flex-col items-center justify-center h-40 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all group">
        <div className={`bg-${color}-100 p-3 rounded-full mb-3 transition-colors group-hover:bg-${color}-200`}>
            <Icon name={icon} className={`w-10 h-10 text-${color}-600`} />
        </div>
        <span className="font-semibold text-slate-800">{title}</span>
        <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
    </div>
);

const LockedCard: React.FC<{ icon: string; title: string; subtitle: string; onClick: () => void; }> = ({ icon, title, subtitle, onClick }) => (
    <div onClick={onClick} className="bg-slate-100 p-4 rounded-xl shadow-sm text-center flex flex-col items-center justify-center h-40 cursor-pointer relative overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all">
        <div className="absolute inset-0 bg-slate-200 bg-opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="bg-slate-300 p-3 rounded-full mb-3">
                 <Icon name={icon} className="w-10 h-10 text-slate-500" />
            </div>
            <span className="font-semibold text-slate-600">{title}</span>
            <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
        </div>
        <div className="absolute top-2 right-2 z-10 bg-slate-400 p-1 rounded-full">
            <Icon name="lock" className="w-4 h-4 text-white" />
        </div>
    </div>
);


const HomePage: React.FC<HomePageProps> = ({ navigateTo, showModal }) => {
    const handleLockedFeatureClick = () => {
        showModal('Feature Unavailable', 'Sorry, this service is not available in your region yet. We are working hard to bring it to you soon!');
    };
    
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <HomeCard page="weather-page" icon="cloud-sun" title="Weather Hub" subtitle="Forecasts & Alerts" color="blue" onClick={() => navigateTo('weather-page')} />
            <HomeCard page="calculators-page" icon="calculator" title="Calculators" subtitle="Farm Management" color="green" onClick={() => navigateTo('calculators-page')} />
            <HomeCard page="library-page" icon="book-open" title="Library" subtitle="Offline Guides" color="yellow" onClick={() => navigateTo('library-page')} />
            <HomeCard page="ai-help-page" icon="bot" title="AI Help" subtitle="Smart Assistant" color="purple" onClick={() => navigateTo('ai-help-page')} />
            <HomeCard page="pest-id-page" icon="scan-line" title="Pest & Disease ID" subtitle="Identify by Photo" color="red" onClick={() => navigateTo('pest-id-page')} />
            <LockedCard icon="shopping-cart" title="Farmer's Connect" subtitle="Marketplace" onClick={handleLockedFeatureClick} />
        </div>
    );
};

export default HomePage;