import React from 'react';
import { Content } from '../types';

interface ContentPageProps {
    content: Content;
}

const ContentPage: React.FC<ContentPageProps> = ({ content }) => {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
            <h3 className="text-2xl font-bold text-slate-800">{content.title}</h3>
            {content.imageUrl && (
                <img src={content.imageUrl} alt={content.imageAlt || content.title} className="rounded-lg w-full object-cover" />
            )}
            {content.sections.map((section, index) => (
                <div key={index} className="pt-2">
                    {section.subtitle && <h4 className="font-semibold text-slate-700 text-lg mb-1">{section.subtitle}</h4>}
                    {typeof section.content === 'string' ? (
                        <p className="text-slate-600 leading-relaxed">{section.content}</p>
                    ) : (
                        <ul className="list-disc list-inside text-slate-600 space-y-2 pl-2">
                            {section.content.map((item, itemIndex) => (
                                <li key={itemIndex} className="leading-relaxed">{item}</li>
                            ))}
                        </ul>
                    )}
                </div>
            ))}
        </div>
    );
};

export default ContentPage;