import React, { useState, useEffect } from 'react';
import { fertilizerRates, cropRequirements } from '../constants';
import Icon from './Icon';

const FertilizerCalculatorPage: React.FC = () => {
    const [crop, setCrop] = useState('Maize');
    const [landSize, setLandSize] = useState('');
    const [unit, setUnit] = useState('hectares'); // 'hectares', 'acres', or 'metres'
    const [basalFert, setBasalFert] = useState('');
    const [topDressingFert, setTopDressingFert] = useState('');
    const [results, setResults] = useState<{ basal: number | null, topDressing: number | null } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const requirements = cropRequirements[crop as keyof typeof cropRequirements];
        setBasalFert(requirements.basal.length > 0 ? requirements.basal[0] : '');
        setTopDressingFert(requirements.topDressing.length > 0 ? requirements.topDressing[0] : '');
        setResults(null);
    }, [crop]);
    
    const handleCalculate = () => {
        const size = parseFloat(landSize);
        if (isNaN(size) || size <= 0) {
            alert('Please enter a valid, positive number for the land size.');
            return;
        }

        setIsLoading(true);
        setResults(null); // Clear previous results

        let sizeInHectares;
        if (unit === 'acres') {
            sizeInHectares = size * 0.404686;
        } else if (unit === 'metres') {
            sizeInHectares = size / 10000;
        } else {
            sizeInHectares = size;
        }

        setTimeout(() => {
            const requirements = cropRequirements[crop as keyof typeof cropRequirements];
            let basalResult = null;
            if (requirements.basal.length > 0 && basalFert) {
                const basalRate = fertilizerRates[basalFert as keyof typeof fertilizerRates][crop as keyof typeof fertilizerRates['Compound D']];
                basalResult = parseFloat((basalRate * sizeInHectares).toFixed(1));
            }

            let topDressingResult = null;
            if (requirements.topDressing.length > 0 && topDressingFert) {
                const topDressingRate = fertilizerRates[topDressingFert as keyof typeof fertilizerRates][crop as keyof typeof fertilizerRates['Compound D']];
                topDressingResult = parseFloat((topDressingRate * sizeInHectares).toFixed(1));
            }

            setResults({ basal: basalResult, topDressing: topDressingResult });
            setIsLoading(false);
        }, 500);
    };

    const currentCropRequirements = cropRequirements[crop as keyof typeof cropRequirements];
    
    return (
        <div className="space-y-6 max-w-lg mx-auto">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="p-4 border-b border-slate-200 bg-green-50/50 rounded-t-xl">
                    <h2 className="text-lg font-semibold text-green-800 flex items-center">
                        <Icon name="sprout" className="w-6 h-6 mr-3 text-green-600" />
                        Fertilizer Recommendation
                    </h2>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <label htmlFor="fert-crop-type" className="block text-sm font-medium text-slate-700">1. Select Your Crop</label>
                        <select id="fert-crop-type" value={crop} onChange={e => setCrop(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                            {Object.keys(cropRequirements).map(c => <option key={c}>{c}</option>)}
                        </select>
                    </div>

                    {currentCropRequirements.basal.length > 0 && (
                        <div>
                            <label htmlFor="basal-fert-type" className="block text-sm font-medium text-slate-700">2. Select Basal Fertilizer</label>
                            <select id="basal-fert-type" value={basalFert} onChange={e => setBasalFert(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                                {currentCropRequirements.basal.map(f => <option key={f}>{f}</option>)}
                            </select>
                        </div>
                    )}

                    {currentCropRequirements.topDressing.length > 0 && (
                        <div>
                            <label htmlFor="top-dressing-fert-type" className="block text-sm font-medium text-slate-700">3. Select Top Dressing Fertilizer</label>
                            <select id="top-dressing-fert-type" value={topDressingFert} onChange={e => setTopDressingFert(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md">
                                {currentCropRequirements.topDressing.map(f => <option key={f}>{f}</option>)}
                            </select>
                        </div>
                    )}

                    <div>
                        <label htmlFor="land-size" className="block text-sm font-medium text-slate-700">4. Enter Land Size</label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                            <input 
                                type="number" 
                                id="land-size" 
                                value={landSize} 
                                onChange={e => setLandSize(e.target.value)} 
                                className="focus:ring-green-500 focus:border-green-500 flex-1 block w-full rounded-none rounded-l-md sm:text-sm border-slate-300 px-3 py-2" 
                                placeholder={
                                    unit === 'hectares' ? "e.g., 2.5" :
                                    unit === 'acres' ? "e.g., 6.2" :
                                    "e.g., 10000"
                                }
                            />
                            <select 
                                id="unit-select" 
                                value={unit} 
                                onChange={e => setUnit(e.target.value)}
                                className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-slate-300 bg-slate-50 text-slate-600 text-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
                            >
                                <option value="hectares">Hectares</option>
                                <option value="acres">Acres</option>
                                <option value="metres">Sq. Metres</option>
                            </select>
                        </div>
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
                        <Icon name="calculator" className="w-5 h-5 mr-2" /> Calculate
                    </>
                )}
            </button>

            {results && (
                <div className="pt-4">
                    <h3 className="text-lg font-semibold text-slate-800">Recommendations:</h3>
                    <div className="mt-2 bg-white p-4 rounded-xl space-y-3 border border-slate-200">
                        {results.basal !== null && (
                            <div>
                                <p className="font-semibold text-slate-600">Basal Fertilizer ({basalFert})</p>
                                <p className="text-2xl font-bold text-green-600">{results.basal} kg</p>
                            </div>
                        )}
                        {results.basal !== null && results.topDressing !== null && <div className="border-t border-slate-200 my-2"></div>}
                        {results.topDressing !== null && (
                             <div>
                                <p className="font-semibold text-slate-600">Top Dressing ({topDressingFert})</p>
                                <p className="text-2xl font-bold text-green-600">{results.topDressing} kg</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FertilizerCalculatorPage;