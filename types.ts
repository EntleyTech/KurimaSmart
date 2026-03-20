import { Chat } from "@google/genai";

export type PageID =
    | 'home-page'
    | 'weather-page'
    | 'calculators-page'
    | 'fertilizer-calculator-page'
    | 'gestation-calculator-page'
    | 'library-page'
    | 'crop-library-page'
    | 'animal-library-page'
    | 'pest-id-page'
    // Fix: Added 'ai-help-page' to the PageID type to match its usage in other components.
    | 'ai-help-page'
    | 'ai-agronomist-page'
    | 'ai-vet-page'
    // Maize
    | 'maize-disease-page'
    | 'maize-fall-armyworm-page'
    | 'maize-planting-page'
    | 'maize-harvesting-page'
    // Poultry
    | 'poultry-diseases-page'
    | 'poultry-feeding-page'
    // Soyabeans
    | 'soyabeans-planting-page'
    | 'soyabeans-disease-page'
    // Tobacco
    | 'tobacco-planting-page'
    | 'tobacco-pests-page'
    // Cotton
    | 'cotton-planting-page'
    | 'cotton-pests-page'
    // Vegetables
    | 'vegetables-general-page'
    | 'tomatoes-planting-page'
    | 'tomatoes-pests-page'
    | 'onions-planting-page'
    | 'cabbages-planting-page'
    | 'cabbages-pests-page'
    // Beans
    | 'beans-planting-page'
    | 'beans-diseases-page'
    // Cattle
    | 'cattle-diseases-page'
    | 'cattle-feeding-page'
    // Goats
    | 'goats-management-page'
    | 'goats-health-page'
    // Pigs
    | 'pigs-management-page'
    | 'pigs-diseases-page'
    // Sheep
    | 'sheep-management-page'
    | 'sheep-health-page'
    // Horses
    | 'horses-care-page'
    | 'horses-health-page'
    // Dogs
    | 'dogs-health-page'
    // Cats
    | 'cats-health-page'
    // Fish
    | 'fish-farming-page'
    | 'fish-pond-management-page'
    // Bees
    | 'bees-basics-page'
    | 'bees-harvesting-page';

export type AIType = 'agronomist' | 'vet';

export interface ContentSection {
    subtitle?: string;
    content: string | string[];
}

export interface Content {
    title: string;
    imageUrl?: string;
    imageAlt?: string;
    sections: ContentSection[];
}

export interface ChatMessage {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: string;
}

export interface AiStructuredResponse {
    answer: string;
    followUpQuestions: string[];
}