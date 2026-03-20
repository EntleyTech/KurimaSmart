import React, { useState } from 'react';
import Icon from './Icon';

interface OnboardingPageProps {
    onComplete: () => void;
}

const onboardingSteps = [
    {
        icon: (
             <div className="bg-green-100 p-6 rounded-full">
                 <div className="animate-pulse">
                    <Icon name="leaf" className="w-24 h-24 text-green-600" />
                 </div>
             </div>
        ),
        title: "Welcome to KurimaSmart!",
        text: "Your all-in-one smart farming assistant. Get ready to boost your yields and manage your farm with ease.",
    },
    {
        icon: (
            <div className="relative w-40 h-40">
                <div className="absolute top-0 left-10" style={{ animation: 'bounce 1.5s infinite' }}>
                    <div className="bg-green-100 p-4 rounded-full shadow-md">
                        <Icon name="calculator" className="w-8 h-8 text-green-600" />
                    </div>
                </div>
                 <div className="absolute bottom-5 left-0" style={{ animation: 'bounce 1.5s infinite 0.3s' }}>
                    <div className="bg-yellow-100 p-4 rounded-full shadow-md">
                        <Icon name="book-open" className="w-8 h-8 text-yellow-600" />
                    </div>
                </div>
                 <div className="absolute bottom-5 right-0" style={{ animation: 'bounce 1.5s infinite 0.6s' }}>
                    <div className="bg-purple-100 p-4 rounded-full shadow-md">
                        <Icon name="bot" className="w-8 h-8 text-purple-600" />
                    </div>
                </div>
            </div>
        ),
        title: "Powerful Features",
        text: "Access real-time weather forecasts, essential agri-calculators, offline guides, and an AI assistant for instant help.",
    },
    {
        icon: (
             <div className="bg-green-100 p-6 rounded-full">
                <div className="animate-bounce" style={{ animationDuration: '2s' }}>
                    <Icon name="sprout" className="w-24 h-24 text-green-600" />
                </div>
             </div>
        ),
        title: "Ready to Start?",
        text: "Join a community of smart farmers. Let's start this journey together and make every season a success.",
    },
];

const OnboardingPage: React.FC<OnboardingPageProps> = ({ onComplete }) => {
    const [step, setStep] = useState(0);

    const handleNext = () => {
        if (step < onboardingSteps.length - 1) {
            setStep(step + 1);
        }
    };

    const currentStep = onboardingSteps[step];

    return (
        <div className="flex flex-col h-screen justify-between p-8 bg-white text-center">
            {/* Main Content */}
            <div className="flex flex-col items-center justify-center flex-grow">
                 <div className="mb-12 flex items-center justify-center h-40">
                    {currentStep.icon}
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-4">{currentStep.title}</h2>
                <p className="text-slate-500 max-w-sm mx-auto">{currentStep.text}</p>
            </div>
            
            {/* Footer with progress dots and buttons */}
            <div className="pb-4">
                 {/* Progress Dots */}
                <div className="flex justify-center space-x-2 mb-8">
                    {onboardingSteps.map((_, index) => (
                        <div
                            key={index}
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                                step === index ? 'bg-green-600 w-6' : 'bg-slate-300'
                            }`}
                        ></div>
                    ))}
                </div>

                {/* Buttons */}
                {step < onboardingSteps.length - 1 ? (
                    <button
                        onClick={handleNext}
                        className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
                    >
                        Next
                    </button>
                ) : (
                    <button
                        onClick={onComplete}
                        className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg"
                    >
                        Get Started
                    </button>
                )}
            </div>
        </div>
    );
};

export default OnboardingPage;