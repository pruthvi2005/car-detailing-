// Firebase Initialization Script
// Run this in the browser console to populate your Firebase database

const firebaseConfig = {
    projectId: "ecolearn-7152f",
    appId: "1:656526494781:web:7b5034bf635e4505102e54",
    apiKey: "AIzaSyDXSltGOZOT7syzorvFFg330r4nvJ2-Zmc",
    authDomain: "ecolearn-7152f.firebaseapp.com",
    firestoreDatabaseId: "ai-studio-87d7f598-eb1f-495d-b360-67bc187ea362",
    storageBucket: "ecolearn-7152f.firebasestorage.app",
    messagingSenderId: "656526494781",
    measurementId: ""
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Default data
const defaultData = {
    heroSubtitle: "The Art of Automotive Perfection",
    heroTitle: "PREMIUM CAR DETAILING STUDIO",
    heroDesc: "Protect • Restore • Shine Your Car. Experience the ultimate in automotive care with our bespoke detailing services.",
    heroImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2070",
    beforeImage: "before detailing 1.jpg",
    afterImage: "after car 1.jpeg",
    contactAddress: "kgf car detailing planet",
    contactPhone: "123456789",
    contactEmail: "info@detailingplanet.com",
    socialInstagramUrl: "https://instagram.com/detailingplanet_studio",
    socialFacebookUrl: "https://facebook.com",
    socialTwitterUrl: "https://twitter.com",
    socialInstagramHandle: "@detailingplanet_studio",
    services: [
        { id: '1', title: 'Ceramic Coating', desc: 'Ultra-durable protection that provides a deep gloss and hydrophobic properties.', icon: 'shield', image: 'ceramic coating.jpg', price: '₹9,999', materials: '9H Ceramic Coating Fluid, Microfiber Applicators, Surface Prep Spray' },
        { id: '2', title: 'PPF Installation', desc: 'Self-healing paint protection film to guard against rock chips and scratches.', icon: 'zap', image: 'ppf installation.jpg', price: '₹45,000', materials: 'TPU Paint Protection Film, Slip Solution, Squeegees, Heat Gun' },
        { id: '3', title: 'Interior Detailing', desc: 'Deep cleaning and conditioning of all interior surfaces for a factory-fresh feel.', icon: 'wind', image: 'interior.jpg', price: '₹2,999', materials: 'Leather Conditioner, Fabric Cleaner, Steam Cleaner, Soft Brushes' },
        { id: '4', title: 'Exterior Detailing', desc: 'Meticulous hand wash and decontamination followed by high-quality wax or sealant.', icon: 'droplets', image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=800', price: '₹1,999', materials: 'pH-neutral Shampoo, Iron Remover, Clay Bar, Carnauba Wax' },
        { id: '5', title: 'Paint Correction', desc: 'Multi-stage machine polishing to remove swirls, scratches, and oxidation.', icon: 'eraser', image: 'paint correction.jpg', price: '₹7,500', materials: 'Rotary Polisher, Foam Pads, Heavy/Medium/Light Polishing Compounds' },
        { id: '6', title: 'Foam Wash', desc: 'Touchless pre-wash and gentle hand wash using premium pH-balanced soaps.', icon: 'sparkles', image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800', price: '₹999', materials: 'Snow Foam Cannon, Premium Shampoo, Microfiber Wash Mitts' }
    ],
    packages: [
        { id: '1', title: 'Basic Wash', price: '₹2,499', features: ['Hand Wash & Dry', 'Wheel & Tire Cleaning', 'Interior Vacuum', 'Window Cleaning', 'Tire Dressing'], isPopular: false },
        { id: '2', title: 'Premium Detailing', price: '₹14,999', features: ['Everything in Basic', 'Clay Bar Treatment', 'Single Stage Polish', 'Interior Steam Cleaning', 'Leather Conditioning', 'Engine Bay Cleaning'], isPopular: true },
        { id: '3', title: 'Ultimate Protection', price: '₹44,999', features: ['Everything in Premium', 'Multi-Stage Correction', 'Ceramic Coating (2 Year)', 'Interior Ceramic Coating', 'Wheel Coating', 'Glass Coating'], isPopular: false }
    ],
    instagram: [
        { id: '1', image: 'https://images.unsplash.com/photo-1597404294360-feeeda04612e?auto=format&fit=crop&q=80&w=400', likes: '1.2k', comments: '48' },
        { id: '2', image: 'car 1.jpg', likes: '950', comments: '32' },
        { id: '3', image: 'car2.jpg', likes: '2.1k', comments: '64' },
        { id: '4', image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=400', likes: '1.5k', comments: '52' },
        { id: '5', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=400', likes: '1.8k', comments: '41' },
        { id: '6', image: 'car3.jpg', likes: '3.2k', comments: '88' }
    ],
    reviews: [
        { id: '1', name: 'James Wilson', car: 'Porsche 911 GT3', review: 'The attention to detail is unmatched. My Porsche looks better than the day I picked it up from the showroom. The ceramic coating is incredible.', rating: 5, image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=200' },
        { id: '2', name: 'Sarah Chen', car: 'Tesla Model S Plaid', review: 'Detailing Planet did an amazing job with the PPF installation. You can\'t even tell it\'s there, and the peace of mind while driving is worth every rupee.', rating: 5, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=200' },
        { id: '3', name: 'Arjun Mehta', car: 'BMW M4 Competition', review: 'I\'ve tried many studios, but the level of professionalism here is superior. The interior detailing removed stains I thought were permanent. Highly recommended!', rating: 5, image: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?auto=format&fit=crop&q=80&w=200' }
    ]
};

// Initialize the database
async function initializeDatabase() {
    try {
        console.log('Initializing Firebase database...');
        await db.collection('platform').doc('globalSettings').set(defaultData);
        console.log('Database initialized successfully!');
        console.log('Refresh the page to see the content.');
    } catch (error) {
        console.error('Error initializing database:', error);
    }
}

// Run the initialization
initializeDatabase();
