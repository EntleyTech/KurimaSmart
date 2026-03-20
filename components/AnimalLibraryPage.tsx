

import React from 'react';
import { PageID } from '../types';
import Icon from './Icon';


interface AnimalLibraryPageProps {
    navigateTo: (pageId: PageID) => void;
}

const GuideLink: React.FC<{ page: PageID, title: string, onClick: () => void }> = ({ title, onClick }) => (
    <li onClick={onClick} className="bg-white p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors border border-slate-200">
        <span className="text-red-600 font-medium">{title}</span>
        <Icon name="chevron-right" className="w-5 h-5 text-slate-400" />
    </li>
);

const DisabledGuideLink: React.FC<{ title: string }> = ({ title }) => (
     <li className="bg-slate-100 p-4 rounded-lg flex items-center justify-between cursor-not-allowed">
        <span className="text-slate-500">{title}</span>
    </li>
);

const AnimalLibraryPage: React.FC<AnimalLibraryPageProps> = ({ navigateTo }) => {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Poultry (Broilers)</h3>
                <ul className="space-y-2">
                    <GuideLink page="poultry-diseases-page" title="Common Diseases" onClick={() => navigateTo('poultry-diseases-page')} />
                    <GuideLink page="poultry-feeding-page" title="Feeding Guide" onClick={() => navigateTo('poultry-feeding-page')} />
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Cattle</h3>
                <ul className="space-y-2">
                    <GuideLink page="cattle-diseases-page" title="Common Diseases" onClick={() => navigateTo('cattle-diseases-page')} />
                    <GuideLink page="cattle-feeding-page" title="Supplementary Feeding Guide" onClick={() => navigateTo('cattle-feeding-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Goats</h3>
                <ul className="space-y-2">
                    <GuideLink page="goats-management-page" title="Basic Management & Housing" onClick={() => navigateTo('goats-management-page')} />
                    <GuideLink page="goats-health-page" title="Common Health Issues" onClick={() => navigateTo('goats-health-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Pigs</h3>
                <ul className="space-y-2">
                    <GuideLink page="pigs-management-page" title="Housing & Feeding" onClick={() => navigateTo('pigs-management-page')} />
                    <GuideLink page="pigs-diseases-page" title="Common Diseases" onClick={() => navigateTo('pigs-diseases-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Sheep</h3>
                <ul className="space-y-2">
                    <GuideLink page="sheep-management-page" title="Breeds & Management" onClick={() => navigateTo('sheep-management-page')} />
                    <GuideLink page="sheep-health-page" title="Common Health Issues" onClick={() => navigateTo('sheep-health-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Horses</h3>
                <ul className="space-y-2">
                    <GuideLink page="horses-care-page" title="Basic Care" onClick={() => navigateTo('horses-care-page')} />
                    <GuideLink page="horses-health-page" title="Common Health Issues" onClick={() => navigateTo('horses-health-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Farm Dogs & Cats</h3>
                <ul className="space-y-2">
                    <GuideLink page="dogs-health-page" title="Farm Dogs: Health & Care" onClick={() => navigateTo('dogs-health-page')} />
                    <GuideLink page="cats-health-page" title="Farm Cats: Role & Health" onClick={() => navigateTo('cats-health-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Fish Farming (Aquaculture)</h3>
                <ul className="space-y-2">
                    <GuideLink page="fish-farming-page" title="Tilapia Farming Basics" onClick={() => navigateTo('fish-farming-page')} />
                    <GuideLink page="fish-pond-management-page" title="Pond Management" onClick={() => navigateTo('fish-pond-management-page')} />
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Beekeeping (Apiculture)</h3>
                <ul className="space-y-2">
                    <GuideLink page="bees-basics-page" title="Beekeeping Basics" onClick={() => navigateTo('bees-basics-page')} />
                    <GuideLink page="bees-harvesting-page" title="Harvesting Honey" onClick={() => navigateTo('bees-harvesting-page')} />
                </ul>
            </div>
        </div>
    );
};

export default AnimalLibraryPage;
