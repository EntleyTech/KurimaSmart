import React from 'react';
import { PageID } from '../types';
import Icon from './Icon';

interface LibraryPageProps {
    navigateTo: (pageId: PageID) => void;
}

const LibraryCard: React.FC<{ page: PageID; icon: string; title: string; subtitle: string; color: string; onClick: () => void; }> = ({ icon, title, subtitle, color, onClick }) => (
    <div onClick={onClick} className="bg-white p-4 rounded-xl shadow-sm cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all flex items-center group border border-slate-200">
        <div className={`bg-${color}-100 p-3 rounded-lg mr-4 transition-colors group-hover:bg-${color}-200`}>
            <Icon name={icon} className={`w-10 h-10 text-${color}-600`} />
        </div>
        <div className="text-left">
            <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
            <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
        <Icon name="chevron-right" className="w-5 h-5 text-slate-400 ml-auto" />
    </div>
);

const LibraryPage: React.FC<LibraryPageProps> = ({ navigateTo }) => {
    return (
        <div className="space-y-4">
            <LibraryCard 
                page="crop-library-page"
                icon="sprout"
                title="Crop Production"
                subtitle="View guides for common crops."
                color="green"
                onClick={() => navigateTo('crop-library-page')}
            />
            <LibraryCard
                page="animal-library-page"
                icon="beef"
                title="Animal Production"
                subtitle="View guides for livestock."
                color="red"
                onClick={() => navigateTo('animal-library-page')}
            />
        </div>
    );
};

export default LibraryPage;