import React, { useState } from 'react';
import { gestationPeriods } from '../constants';
import Icon from './Icon';

const GestationCalculatorPage: React.FC = () => {
    const [animal, setAnimal] = useState('Cow');
    const [matingDate, setMatingDate] = useState('');
    const [dueDate, setDueDate] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleCalculate = () => {
        if (!matingDate) {
            alert('Please select a mating date.');
            return;
        }

        setIsLoading(true);
        setDueDate(null);

        setTimeout(() => {
            const period = gestationPeriods[animal as keyof typeof gestationPeriods];
            const startDate = new Date(matingDate);
            startDate.setDate(startDate.getDate() + period);

            const calculatedDueDate = startDate.toLocaleDateString('en-GB', {
                year: 'numeric', month: 'long', day: 'numeric'
            });
            setDueDate(calculatedDueDate);
            setIsLoading(false);
        }, 500);
    };

    return (
        <div className="space-y-6 max-w-lg mx-auto">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="p-4 border-b border-slate-200 bg-purple-50/50 rounded-t-xl">
                    <h2 className="text-lg font-semibold text-purple-800 flex items-center">
                        <Icon name="calendar-plus" className="w-6 h-6 mr-3 text-purple-600" />
                        Gestation Due Date
                    </h2>
                </div>
                <div className="p-6 space-y-4">
                    <div>
                        <label htmlFor="animal-type" className="block text-sm font-medium text-slate-700">Animal Type</label>
                        <select id="animal-type" value={animal} onChange={e => setAnimal(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                            {Object.keys(gestationPeriods).map(a => <option key={a}>{a}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="mating-date" className="block text-sm font-medium text-slate-700">Mating Date</label>
                        <input type="date" id="mating-date" value={matingDate} onChange={e => setMatingDate(e.target.value)} className="mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-slate-300 rounded-md px-3 py-2" />
                    </div>
                </div>
            </div>

            <button onClick={handleCalculate} className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center disabled:bg-green-400 disabled:cursor-not-allowed shadow-sm" disabled={isLoading}>
                {isLoading ? (
                     <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Calculating...
                    </>
                ) : (
                    <>
                        <Icon name="calculator" className="w-5 h-5 mr-2" /> Calculate Due Date
                    </>
                )}
            </button>
            
            {dueDate && (
                 <div className="pt-4">
                    <h3 className="text-lg font-semibold text-slate-800">Estimated Due Date:</h3>
                    <div className="mt-2 bg-white p-4 rounded-xl text-center border border-slate-200">
                        <p className="text-2xl font-bold text-green-600">{dueDate}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GestationCalculatorPage;