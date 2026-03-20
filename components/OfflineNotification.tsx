import React from 'react';
import Icon from './Icon';

interface OfflineNotificationProps {
    message?: string;
}

const OfflineNotification: React.FC<OfflineNotificationProps> = ({ message }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-slate-100 rounded-xl">
            <div className="relative mb-4">
                <Icon name="wifi" className="w-16 h-16 text-slate-400" />
                <Icon name="slash" className="w-24 h-24 text-slate-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 border-2 border-slate-300 rounded-full animate-ping opacity-50"></div>
                </div>
            </div>
            <h3 className="text-xl font-semibold text-slate-700">You're Currently Offline</h3>
            <p className="text-slate-500 mt-2 max-w-xs">
                {message || "Please check your internet connection to use this feature. Some content may be unavailable."}
            </p>
        </div>
    );
};

export default OfflineNotification;