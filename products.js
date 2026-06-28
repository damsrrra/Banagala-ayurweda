// Banagala Products Database
const PRODUCTS = [
    {
        id: "p1",
        name: "Banagala Asamodagam Spirit",
        category: "tinctures",
        categoryName: "Tinctures & Extracts",
        price: 28.00,
        rating: 5,
        ratingCount: 42,
        image: "images/temp3.jpg",
        badge: "Best Seller",
        description: "A time-tested traditional Sri Lankan herbal preparation distilled from Ajwain seeds (Asamodagam). Highly effective for quick relief from gastritis, indigestion, flatulence, and stomach discomfort.",
        ingredients: "Distilled Asamodagam (Ajwain) Seed Extract, Spring Water.",
        dosage: "For adults, take 1-2 tablespoons (15-30ml) in warm water. For children, 1-2 teaspoons.",
        size: "375ml",
        benefits: ["Relieves Gastritis & Bloating", "Aids Quick Digestion", "Soothes Stomach Discomfort"]
    },
    {
        id: "p2",
        name: "Banagala Watharaja Sandi Paththuwa",
        category: "supplements",
        categoryName: "Daily Supplements",
        price: 34.00,
        rating: 4.8,
        ratingCount: 56,
        image: "images/temp6.jpg",
        badge: "Joint Relief",
        description: "An authentic Ayurvedic herbal formulation for joint care. Prepared with deep-acting herbs to relieve joint pain, arthritis discomfort, muscular cramps, and inflammation.",
        ingredients: "Watharaja Herbal Extract, Ginger Root Oil, Eucalyptus Oil, Camphor, Menthol, Traditional Base.",
        dosage: "Apply a thin layer to the affected joint areas and massage gently. For best results, wrap with a warm cloth.",
        size: "250g",
        benefits: ["Relieves Joint & Muscle Pain", "Reduces Arthritis Swelling", "Improves Mobility & Flexibility"]
    },
    {
        id: "p3",
        name: "Banagala kassa paniya",
        category: "teas",
        categoryName: "Herbal ",
        price: 18.00,
        rating: 4.9,
        ratingCount: 31,
        image: "images/temp7.jpg",
        badge: "common cold",
        description: "A calming Herbal paniya blend crafted with  herbs.",
        ingredients: "Herbal paniya Extract, Spring Water.",
        dosage: "1-2 tablespoons for adults, 1-2 teaspoons for children, mixed with warm water.",
        size: "100g / 3.5 oz loose tea",
        benefits: ["Encourages restful sleep", "Calms the nervous system", "Supports digestive comfort"]
    },
    {
        id: "p4",
        name: "Banagala Neelyadi Thailaya",
        category: "oils",
        categoryName: "Essential Oils & Balms",
        price: 22.00,
        rating: 4.7,
        ratingCount: 28,
        image: "images/temp4.jpg",
        badge: "Hair Care",
        description: "A prestigious traditional Ayurvedic hair oil. Promotes healthy hair growth, prevents premature graying, reduces hair fall, and cools the head, providing relief from stress and insomnia.",
        ingredients: "Neelyadi (Indigofera tinctoria) Extract, Coconut Oil base, Amla, Gotu Kola, Sesame Oil.",
        dosage: "Apply daily on the scalp and massage gently for 10-15 minutes before bathing or sleep.",
        size: "100ml",
        benefits: ["Promotes Hair Growth", "Prevents Premature Graying", "Cools & Calms the Mind"]
    },
    {
        id: "p5",
        name: "Diva osu diva bojun",
        category: "supplements",
        categoryName: "Daily Supplements",
        price: 32.00,
        rating: 5,
        ratingCount: 19,
        image: "images/temp8.jpg",
        badge: "Immune Boost",
        description: "Rich in vitamins, minerals, and essential amino acids, our Moringa capsules provide an organic shield of nutrient-dense greens to nourish every cell.",
        ingredients: "100% garlic and bee honey.",
        dosage: "Take 2 capsules in the morning with a full glass of water.",
        size: "120 Capsules",
        benefits: ["Provides high-potency antioxidants", "Nourishes skin and cell health", "Supports natural immune defense"]
    },
    {
        id: "p6",
        name: "Banagala lada pas mal",
        category: "tinctures",
        categoryName: "Tinctures & Extracts",
        price: 26.00,
        rating: 4.8,
        ratingCount: 22,
        image: "images/temp9.jpg",
        badge: "Restorative",
        description: "Deeply restorative.",
        ingredients: "Lada pas mal,Spring Water.",
        size: "50ml / 1.7 fl oz",
    },
    {
        id: "p7",
        name: "Banagala Kesha Thel",
        category: "oils",
        categoryName: "Essential Oils & Balms",
        price: 32.00,
        rating: 5,
        ratingCount: 19,
        image: "images/temp1.jpg",
        badge: "Nourishing",
        description: "A premium nourishing hair oil enriched with generational Sri Lankan herbs. Deeply conditions dry hair, controls dandruff, and leaves hair silky, shiny, and strong from root to tip.",
        ingredients: "Kesha Herbal Extract, Pure Coconut Oil, Keekirindiya (Bhringraj), Nilavariya, Vetiver Roots.",
        dosage: "Apply a generous amount to hair and scalp, massage thoroughly. Leave on for at least 30 minutes before washing.",
        size: "100ml",
        benefits: ["Deeply Conditions Hair", "Controls Dandruff & Flakes", "Strengthens Hair Roots"]
    },
    {
        id: "p8",
        name: "Banagala Mosquito Repellent Spray",
        category: "tinctures",
        categoryName: "Tinctures & Extracts",
        price: 26.00,
        rating: 4.8,
        ratingCount: 22,
        image: "images/temp2.jpg",
        badge: "100% Natural",
        description: "An all-natural mosquito repellent spray formulated with pure citronella oil. Offers safe, chemical-free protection for the whole family, leaving a refreshing herbal scent.",
        ingredients: "Natural Citronella Oil, Lemongrass Oil, Eucalyptus Oil, Isopropyl Alcohol base, Spring Water.",
        dosage: "Spray evenly onto exposed skin or clothing. Reapply every 2-3 hours or as needed.",
        size: "50ml",
        benefits: ["Chemical-Free (No DEET)", "Long-Lasting Protection", "Refreshing Citronella Aroma"]
    }
];

// Helper functions for products
const getProductById = (id) => PRODUCTS.find(p => p.id === id);

const getProductsByCategory = (cat) => {
    if (!cat || cat === "all") return PRODUCTS;
    return PRODUCTS.filter(p => p.category === cat);
};
