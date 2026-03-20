

import React from 'react';
import { PageID } from '../types';
import Icon from './Icon';

interface CropLibraryPageProps {
    navigateTo: (pageId: PageID) => void;
}

const GuideLink: React.FC<{ page: PageID, title: string, onClick: () => void }> = ({ title, onClick }) => (
    <li onClick={onClick} className="bg-white p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors border border-slate-200">
        <span className="text-green-600 font-medium">{title}</span>
        <Icon name="chevron-right" className="w-5 h-5 text-slate-400" />
    </li>
);

const DisabledGuideLink: React.FC<{ title: string }> = ({ title }) => (
     <li className="bg-slate-100 p-4 rounded-lg flex items-center justify-between cursor-not-allowed">
        <span className="text-slate-500">{title}</span>
    </li>
);

const CropLibraryPage: React.FC<CropLibraryPageProps> = ({ navigateTo }) => {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Maize</h3>
                <ul className="space-y-2">
                    <GuideLink page="maize-planting-page" title="Planting & Management Guide" onClick={() => navigateTo('maize-planting-page')} />
                    <GuideLink page="maize-disease-page" title="Grey Leaf Spot" onClick={() => navigateTo('maize-disease-page')} />
                    <GuideLink page="maize-fall-armyworm-page" title="Fall Armyworm" onClick={() => navigateTo('maize-fall-armyworm-page')} />
                    <GuideLink page="maize-harvesting-page" title="Harvesting & Storage" onClick={() => navigateTo('maize-harvesting-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Vegetables</h3>
                <ul className="space-y-2">
                    <GuideLink page="vegetables-general-page" title="Starting a Vegetable Garden" onClick={() => navigateTo('vegetables-general-page')} />
                    <GuideLink page="tomatoes-planting-page" title="Tomatoes: Planting Guide" onClick={() => navigateTo('tomatoes-planting-page')} />
                    <GuideLink page="tomatoes-pests-page" title="Tomatoes: Pests & Diseases" onClick={() => navigateTo('tomatoes-pests-page')} />
                    <GuideLink page="onions-planting-page" title="Onions: Planting Guide" onClick={() => navigateTo('onions-planting-page')} />
                    <GuideLink page="cabbages-planting-page" title="Cabbages: Planting Guide" onClick={() => navigateTo('cabbages-planting-page')} />
                    <GuideLink page="cabbages-pests-page" title="Cabbages: Common Pests" onClick={() => navigateTo('cabbages-pests-page')} />
                </ul>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Beans</h3>
                <ul className="space-y-2">
                    <GuideLink page="beans-planting-page" title="Planting Guide" onClick={() => navigateTo('beans-planting-page')} />
                    <GuideLink page="beans-diseases-page" title="Common Diseases" onClick={() => navigateTo('beans-diseases-page')} />
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Soyabeans</h3>
                <ul className="space-y-2">
                    <GuideLink page="soyabeans-planting-page" title="Planting & Management" onClick={() => navigateTo('soyabeans-planting-page')} />
                    <GuideLink page="soyabeans-disease-page" title="Common Diseases" onClick={() => navigateTo('soyabeans-disease-page')} />
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Tobacco</h3>
                <ul className="space-y-2">
                    <GuideLink page="tobacco-planting-page" title="Planting & Curing" onClick={() => navigateTo('tobacco-planting-page')} />
                    <GuideLink page="tobacco-pests-page" title="Common Pests" onClick={() => navigateTo('tobacco-pests-page')} />
                </ul>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-3">Cotton</h3>
                <ul className="space-y-2">
                    <GuideLink page="cotton-planting-page" title="Planting & Management" onClick={() => navigateTo('cotton-planting-page')} />
                    <GuideLink page="cotton-pests-page" title="Common Pests" onClick={() => navigateTo('cotton-pests-page')} />
                </ul>
            </div>
        </div>
    );
};

export default CropLibraryPage;