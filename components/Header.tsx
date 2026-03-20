import React from 'react';
import { PageID } from '../types';
import Icon from './Icon';

interface HeaderProps {
    pageId: PageID;
    pageTitle: string;
    navigationStack: PageID[];
    goBack: () => void;
}

const Header: React.FC<HeaderProps> = ({ pageId, pageTitle, navigationStack, goBack }) => {
    const isHomePage = navigationStack.length <= 1;

    return (
        <header className="bg-slate-50 text-slate-800 p-4 flex items-center justify-between border-b border-slate-200 sticky top-0 z-10">
            {/* Left item (back button OR brand) */}
            <div className="flex items-center z-10">
                {isHomePage ? (
                    <div className="flex items-center space-x-2">
                        <Icon name="leaf" className="w-6 h-6 text-green-600" />
                        <span className="text-xl font-bold">KurimaSmart</span>
                    </div>
                ) : (
                    <button onClick={goBack} className="text-slate-600 hover:text-slate-900">
                        <Icon name="arrow-left" className="w-6 h-6" />
                    </button>
                )}
            </div>

            {/* Center item (title) */}
            {!isHomePage && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <h1 className="text-lg font-semibold text-center px-12 truncate">
                        {pageTitle}
                    </h1>
                </div>
            )}

            {/* Right item (location or spacer) */}
            <div className="flex items-center z-10">
                {pageId === 'weather-page' ? (
                    <div id="header-location" className="flex items-center space-x-1 text-slate-600">
                        <span id="location-name" className="text-sm font-medium">...</span>
                        <Icon name="map-pin" className="w-5 h-5" />
                    </div>
                ) : (
                    // Spacer to balance the header
                    <div className="w-6 h-6"></div>
                )}
            </div>
        </header>
    );
};

export default Header;