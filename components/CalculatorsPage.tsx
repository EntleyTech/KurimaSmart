import React from 'react';
import { PageID } from '../types';
import Icon from './Icon';

interface CalculatorsPageProps {
    navigateTo: (pageId: PageID) => void;
}

const CalculatorCard: React.FC<{ page: PageID; icon: string; title: string; color: string; onClick: () => void; }> = ({ icon, title, color, onClick }) => (
    <div onClick={onClick} className="bg-white p-4 rounded-xl shadow-sm text-center flex flex-col items-center justify-center h-32 cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all group border border-slate-200">
        <div className={`bg-${color}-100 p-3 rounded-full mb-3 transition-colors group-hover:bg-${color}-200`}>
            <Icon name={icon} className={`w-8 h-8 text-${color}-600`} />
        </div>
        <span className="font-semibold text-slate-700">{title}</span>
    </div>
);

const DisabledCalculatorCard: React.FC<{ icon: string; title: string; color: string; }> = ({ icon, title, color }) => (
     <div className="bg-slate-100 p-4 rounded-xl shadow-sm text-center flex flex-col items-center justify-center h-32 cursor-not-allowed relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-200 bg-opacity-50"></div>
        <div className="relative z-10 flex flex-col items-center">
            <div className="bg-slate-300 p-3 rounded-full mb-3">
                 <Icon name={icon} className={`w-8 h-8 text-slate-500`} />
            </div>
            <span className="font-semibold text-slate-600">{title}</span>
        </div>
        <div className="absolute top-2 right-2 z-10 bg-slate-400 p-1 rounded-full">
            <Icon name="lock" className="w-3 h-3 text-white" />
        </div>
    </div>
);


const CalculatorsPage: React.FC<CalculatorsPageProps> = ({ navigateTo }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            <CalculatorCard page="fertilizer-calculator-page" icon="sprout" title="Fertilizer" color="green" onClick={() => navigateTo('fertilizer-calculator-page')} />
            <CalculatorCard page="gestation-calculator-page" icon="calendar-plus" title="Gestation" color="purple" onClick={() => navigateTo('gestation-calculator-page')} />
            <DisabledCalculatorCard icon="seedling" title="Seed Rate" color="yellow" />
            <DisabledCalculatorCard icon="test-tube-2" title="Chemical Mixer" color="indigo" />
            <DisabledCalculatorCard icon="beef" title="Feed Formulation" color="red" />
            <DisabledCalculatorCard icon="ruler" title="Livestock Weight" color="orange" />
        </div>
    );
};

export default CalculatorsPage;