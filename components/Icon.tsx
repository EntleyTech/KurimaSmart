
import React, { useEffect, useRef } from 'react';

declare global {
    interface Window {
        lucide: {
            createIcons: () => void;
        };
    }
}

interface IconProps {
    name: string;
    className?: string;
}

const Icon: React.FC<IconProps> = ({ name, className }) => {
    const iconRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (iconRef.current && typeof window.lucide?.createIcons === 'function') {
            window.lucide.createIcons();
        }
    }, [name, className]);

    return (
        <div ref={iconRef} className="inline-flex items-center justify-center">
            <i data-lucide={name} className={className}></i>
        </div>
    );
};

export default Icon;
