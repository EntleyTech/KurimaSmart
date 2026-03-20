import { PageID, Content } from './types';

/**
 * Maps PageIDs to their display titles for the header.
 */
export const pageTitles: { [key in PageID]?: string } = {
    'home-page': 'Home',
    'weather-page': 'Weather Hub',
    'calculators-page': 'Calculators',
    'fertilizer-calculator-page': 'Fertilizer Calculator',
    'gestation-calculator-page': 'Gestation Calculator',
    'library-page': 'Library',
    'crop-library-page': 'Crop Production',
    'animal-library-page': 'Animal Production',
    'pest-id-page': 'Pest & Disease ID',
    'ai-help-page': 'AI Help',
    // Crops
    'maize-disease-page': 'Maize: Grey Leaf Spot',
    'maize-fall-armyworm-page': 'Maize: Fall Armyworm',
    'maize-planting-page': 'Maize: Planting Guide',
    'maize-harvesting-page': 'Maize: Harvesting & Storage',
    'soyabeans-planting-page': 'Soyabeans: Planting Guide',
    'soyabeans-disease-page': 'Soyabeans: Common Diseases',
    'tobacco-planting-page': 'Tobacco: Planting & Curing',
    'tobacco-pests-page': 'Tobacco: Common Pests',
    'cotton-planting-page': 'Cotton: Planting Guide',
    'cotton-pests-page': 'Cotton: Common Pests',
    'vegetables-general-page': 'Starting a Vegetable Garden',
    'tomatoes-planting-page': 'Tomatoes: Planting Guide',
    'tomatoes-pests-page': 'Tomatoes: Pests & Diseases',
    'onions-planting-page': 'Onions: Planting Guide',
    'cabbages-planting-page': 'Cabbages: Planting Guide',
    'cabbages-pests-page': 'Cabbages: Common Pests',
    'beans-planting-page': 'Beans: Planting Guide',
    'beans-diseases-page': 'Beans: Common Diseases',
    // Animals
    'poultry-diseases-page': 'Poultry: Common Diseases',
    'poultry-feeding-page': 'Poultry: Feeding Guide',
    'cattle-diseases-page': 'Cattle: Common Diseases',
    'cattle-feeding-page': 'Cattle: Feeding Guide',
    'goats-management-page': 'Goats: Management & Housing',
    'goats-health-page': 'Goats: Common Health Issues',
    'pigs-management-page': 'Pigs: Housing & Feeding',
    'pigs-diseases-page': 'Pigs: Common Diseases',
    'sheep-management-page': 'Sheep: Breeds & Management',
    'sheep-health-page': 'Sheep: Common Health Issues',
    'horses-care-page': 'Horses: Basic Care',
    'horses-health-page': 'Horses: Common Health Issues',
    'dogs-health-page': 'Farm Dogs: Health & Care',
    'cats-health-page': 'Farm Cats: Role & Health',
    'fish-farming-page': 'Fish Farming: Tilapia Basics',
    'fish-pond-management-page': 'Fish Farming: Pond Management',
    'bees-basics-page': 'Beekeeping Basics',
    'bees-harvesting-page': 'Harvesting Honey',
};

/**
 * Average gestation periods for various farm animals in days.
 */
export const gestationPeriods: { [key: string]: number } = {
    'Cow': 283,
    'Goat': 150,
    'Sheep': 147,
    'Pig': 114,
    'Horse': 340,
    'Dog': 63,
    'Cat': 63,
    'Rabbit': 31,
};

/**
 * Defines fertilizer types needed for different crops.
 */
export const cropRequirements: { [key: string]: { basal: string[], topDressing: string[] } } = {
    'Maize': { basal: ['Compound D'], topDressing: ['Ammonium Nitrate'] },
    'Tobacco': { basal: ['Compound C', 'Compound S'], topDressing: ['Calcium Nitrate', 'Potassium Nitrate'] },
    'Cotton': { basal: ['Compound L'], topDressing: ['Ammonium Nitrate'] },
    'Soyabeans': { basal: ['Compound L'], topDressing: [] },
    'Wheat': { basal: ['Compound D'], topDressing: ['Ammonium Nitrate', 'Urea'] },
    'Potatoes': { basal: ['Compound C'], topDressing: ['Ammonium Nitrate'] },
    'Tomatoes': { basal: ['Compound C'], topDressing: ['Calcium Nitrate'] },
};

/**
 * Defines standard fertilizer application rates in kg per hectare.
 * These are general guidelines and can vary based on soil tests.
 */
export const fertilizerRates: { [key: string]: { [key: string]: number } } = {
    'Compound D': { 'Maize': 350, 'Wheat': 300 },
    'Ammonium Nitrate': { 'Maize': 350, 'Wheat': 150, 'Cotton': 100, 'Potatoes': 200 },
    'Urea': { 'Wheat': 100 },
    'Compound C': { 'Tobacco': 600, 'Potatoes': 1200, 'Tomatoes': 500 },
    'Compound S': { 'Tobacco': 450 },
    'Calcium Nitrate': { 'Tobacco': 200, 'Tomatoes': 150 },
    'Potassium Nitrate': { 'Tobacco': 150 },
    'Compound L': { 'Cotton': 300, 'Soyabeans': 250 },
};

/**
 * Contains the content for all offline library pages.
 */
export const libraryContent: { [key in PageID]?: Content } = {
    // MAIZE
    'maize-planting-page': {
        title: "Maize Planting & Management Guide",
        sections: [
            { subtitle: "Land Preparation", content: "Plough the land early to allow organic matter to decompose. A fine tilth is required for good germination. Consider creating ridges to improve drainage." },
            { subtitle: "Planting Time", content: "The ideal time for planting is with the first effective rains, typically from late October to early December in Zimbabwe. Early planting helps the crop to utilize the full season's rainfall." },
            { subtitle: "Spacing", content: "Recommended spacing is 75-90cm between rows and 20-25cm between plants within a row. This achieves a plant population of 45,000 to 60,000 plants per hectare." },
            { subtitle: "Weed Control", content: "Weeds compete for nutrients, water, and sunlight. Control them early, within the first 4-6 weeks after planting, using herbicides or manual cultivation." },
            { 
                subtitle: "Drought Resistance", 
                content: [
                    "Choose Drought-Tolerant Varieties: Ask your local seed supplier for hybrid varieties bred for drought tolerance. These often have deep root systems and are better at conserving water.",
                    "Water Management: Practice conservation tillage (minimum tillage) to preserve soil moisture. Apply mulch (like grass or maize stalks) between rows to reduce evaporation and suppress weeds.",
                    "Intercropping: Planting maize with cover crops like cowpeas or beans can help cover the soil, reduce water loss, and improve soil health."
                ] 
            }
        ]
    },
    'maize-disease-page': {
        title: "Managing Grey Leaf Spot in Maize",
        sections: [
            { subtitle: "Identification", content: "Grey Leaf Spot (GLS) is identified by long, narrow, rectangular lesions that are pale brown or grey, and run parallel to the leaf veins. As they mature, they become greyish and can merge, blighting the entire leaf." },
            { subtitle: "Conditions for Spread", content: "The disease thrives in warm, humid conditions with extended periods of leaf wetness. It often appears after tasseling. The fungus overwinters in maize residue on the soil surface." },
            { subtitle: "Control Measures", content: ["Plant resistant maize varieties. This is the most effective and economical control method.", "Practice crop rotation with non-host crops like soyabeans or cotton to reduce inoculum levels.", "Manage crop residue by burying it through tillage to speed up decomposition.", "Apply registered fungicides when conditions are favorable for disease development."] }
        ]
    },
    'maize-fall-armyworm-page': {
        title: "Controlling Fall Armyworm in Maize",
        sections: [
            { subtitle: "Identification", content: "Young larvae are greenish-brown, while older larvae are darker with light stripes. A key feature is an inverted 'Y' shape on their head. They cause 'window pane' damage on young leaves and ragged holes on older leaves." },
            { subtitle: "Scouting", content: "Scout fields at least twice a week, especially in the first 30 days after emergence. Check the whorl of the plant where the larvae prefer to hide." },
            { subtitle: "Control Measures", content: ["Early detection is critical. For small infestations, larvae can be hand-picked and destroyed.", "Use bio-pesticides like those containing Bacillus thuringiensis (Bt).", "For chemical control, use registered pesticides. Apply directly into the whorl, preferably late in the evening when the larvae are most active."] }
        ]
    },
    'maize-harvesting-page': {
        title: "Maize Harvesting & Storage",
        sections: [
            { subtitle: "When to Harvest", content: "Harvest when the grain has reached physiological maturity, indicated by the formation of a 'black layer' at the base of the kernels. The moisture content should ideally be below 25% for manual harvesting." },
            { subtitle: "Drying", content: "Properly dry the maize cobs to a moisture content of 12-13% before shelling and storage. This prevents the growth of molds like Aspergillus, which produces aflatoxins." },
            { subtitle: "Storage", content: "Store shelled grain in clean, dry, and cool conditions. Use hermetic bags or well-sealed containers to protect against storage pests like the maize weevil. Treat grain with a registered storage pesticide if necessary." }
        ]
    },
    // POULTRY
    'poultry-diseases-page': {
        title: "Common Poultry Diseases",
        sections: [
            { subtitle: "Newcastle Disease", content: "A highly contagious viral disease. Symptoms include respiratory distress (gasping, coughing), nervous signs (paralysis, twisted necks), and a sharp drop in egg production. Prevention is through strict biosecurity and vaccination programs." },
            { subtitle: "Gumboro Disease (Infectious Bursal Disease)", content: "A viral disease affecting young chickens (3-6 weeks). It damages the immune system. Signs include whitish watery droppings, ruffled feathers, and high mortality. Vaccination of day-old chicks is key." },
            { subtitle: "Coccidiosis", content: "Caused by a parasite that damages the gut. Symptoms include bloody droppings, reduced growth, and high mortality. Prevented by using medicated starter feeds and maintaining dry, clean litter." },
            { subtitle: "Fowl Pox", content: "A viral disease that causes wart-like lesions on the skin (dry pox) or in the mouth (wet pox). It spreads through mosquito bites and direct contact. Control is via vaccination." }
        ]
    },
    'poultry-feeding-page': {
        title: "Broiler Feeding Guide",
        sections: [
            { subtitle: "Broiler Starter (Day 1 - 21)", content: "Provide Broiler Starter crumbs, which are high in protein (around 22-24%) to support rapid early growth. Ensure clean water is always available." },
            { subtitle: "Broiler Grower (Day 22 - 35)", content: "Transition to Broiler Grower pellets. This feed has slightly less protein (around 20%) but higher energy to support muscle development." },
            { subtitle: "Broiler Finisher (Day 36 to Market)", content: "Feed Broiler Finisher pellets until the birds reach market weight. This feed is high in energy to maximize weight gain. Remember to withdraw any medicated feed a week before slaughter." },
        ]
    },
    // VEGETABLES
    'vegetables-general-page': {
        title: "Starting a Vegetable Garden",
        sections: [
            { subtitle: "Choose a Location", content: "Select a site that receives at least 6-8 hours of direct sunlight per day. It should be close to a water source and have well-drained soil." },
            { subtitle: "Prepare the Soil", content: "Improve the soil by adding plenty of compost or well-rotted manure. This improves fertility, water retention, and soil structure. Aim for a soil pH between 6.0 and 7.0." },
            { subtitle: "Planting", content: "You can start with seeds or seedlings. Follow the spacing instructions on the seed packet. Raised beds can be an excellent way to control the soil environment and improve drainage." }
        ]
    },
    'tomatoes-planting-page': {
        title: "Tomatoes: Planting Guide",
        sections: [
            { subtitle: "Planting", content: "Transplant seedlings when they are about 15cm tall. Space them about 45-60cm apart. Plant them deep, burying the stem up to the first true leaves to encourage a strong root system." },
            { subtitle: "Staking & Support", content: "Most tomato varieties (indeterminate) require staking or caging to keep the fruit off the ground, which prevents rot and disease. Install stakes at the time of planting." },
            { subtitle: "Watering & Fertilizing", content: "Water deeply and consistently, aiming for the base of the plant to keep foliage dry. Feed with a balanced fertilizer or liquid feed every 2-3 weeks once fruit starts to form." }
        ]
    },
    // CATTLE
    'cattle-diseases-page': {
        title: "Common Cattle Diseases",
        sections: [
            { subtitle: "Lumpy Skin Disease", content: "A viral disease spread by biting insects. Causes fever, reduced milk production, and characteristic lumps on the skin. Vaccination is the primary method of control." },
            { subtitle: "Foot and Mouth Disease (FMD)", content: "A severe, highly contagious viral disease causing blisters in the mouth and on the feet. Control is through vaccination and strict quarantine measures." },
            { subtitle: "Redwater (Babesiosis)", content: "A tick-borne disease that destroys red blood cells, leading to anemia and red-colored urine. Control involves regular dipping or treating cattle to control ticks." }
        ]
    },
    // SOYABEANS
    'soyabeans-planting-page': { 
        title: "Soyabeans Planting Guide", 
        sections: [
            { subtitle: "Land Preparation", content: "Soyabeans prefer well-drained loamy soils. Prepare a fine tilth to ensure good seed-to-soil contact. Avoid poorly drained or very sandy soils." },
            { subtitle: "Planting Time", content: "Plant with the first effective rains, similar to maize (late October to early December). This allows for a full growing season before the dry winter months." },
            { subtitle: "Spacing & Inoculation", content: "Plant in rows 45-60cm apart, with seeds spaced 5-8cm within the row. Crucially, treat seeds with Rhizobium inoculant just before planting. This bacterium helps the plant fix its own nitrogen, reducing the need for nitrogen fertilizers." },
            { subtitle: "Drought Tolerance", content: "Soyabeans are relatively drought-tolerant once established. However, moisture is critical during the flowering and pod-filling stages. Conserve soil moisture through mulching or conservation tillage to improve yields during dry spells." }
        ] 
    },
    'soyabeans-disease-page': { title: "Soyabeans Diseases", sections: [{ content: "Content for Soyabeans Diseases is coming soon." }] },
    'tobacco-planting-page': { title: "Tobacco Planting", sections: [{ content: "Content for Tobacco Planting is coming soon." }] },
    'tobacco-pests-page': { title: "Tobacco Pests", sections: [{ content: "Content for Tobacco Pests is coming soon." }] },
    'cotton-planting-page': { title: "Cotton Planting", sections: [{ content: "Content for Cotton Planting is coming soon." }] },
    'cotton-pests-page': { title: "Cotton Pests", sections: [{ content: "Content for Cotton Pests is coming soon." }] },
    'tomatoes-pests-page': { title: "Tomatoes Pests", sections: [{ content: "Content for Tomatoes Pests is coming soon." }] },
    'onions-planting-page': { title: "Onions Planting", sections: [{ content: "Content for Onions Planting is coming soon." }] },
    'cabbages-planting-page': { title: "Cabbages Planting", sections: [{ content: "Content for Cabbages Planting is coming soon." }] },
    'cabbages-pests-page': { title: "Cabbages Pests", sections: [{ content: "Content for Cabbages Pests is coming soon." }] },
    'beans-planting-page': { title: "Beans Planting", sections: [{ content: "Content for Beans Planting is coming soon." }] },
    'beans-diseases-page': { title: "Beans Diseases", sections: [{ content: "Content for Beans Diseases is coming soon." }] },
    'cattle-feeding-page': { title: "Cattle Feeding", sections: [{ content: "Content for Cattle Feeding is coming soon." }] },
    'goats-management-page': { title: "Goats Management", sections: [{ content: "Content for Goats Management is coming soon." }] },
    'goats-health-page': { title: "Goats Health", sections: [{ content: "Content for Goats Health is coming soon." }] },
    'pigs-management-page': { title: "Pigs Management", sections: [{ content: "Content for Pigs Management is coming soon." }] },
    'pigs-diseases-page': { title: "Pigs Diseases", sections: [{ content: "Content for Pigs Diseases is coming soon." }] },
    'sheep-management-page': { title: "Sheep Management", sections: [{ content: "Content for Sheep Management is coming soon." }] },
    'sheep-health-page': { title: "Sheep Health", sections: [{ content: "Content for Sheep Health is coming soon." }] },
    'horses-care-page': { title: "Horses Care", sections: [{ content: "Content for Horses Care is coming soon." }] },
    'horses-health-page': { title: "Horses Health", sections: [{ content: "Content for Horses Health is coming soon." }] },
    'dogs-health-page': { title: "Farm Dogs Health", sections: [{ content: "Content for Farm Dogs Health is coming soon." }] },
    'cats-health-page': { title: "Farm Cats Health", sections: [{ content: "Content for Farm Cats Health is coming soon." }] },
    'fish-farming-page': { title: "Fish Farming", sections: [{ content: "Content for Fish Farming is coming soon." }] },
    'fish-pond-management-page': { title: "Fish Pond Management", sections: [{ content: "Content for Fish Pond Management is coming soon." }] },
    'bees-basics-page': { title: "Beekeeping Basics", sections: [{ content: "Content for Beekeeping Basics is coming soon." }] },
    'bees-harvesting-page': { title: "Harvesting Honey", sections: [{ content: "Content for Harvesting Honey is coming soon." }] },
};