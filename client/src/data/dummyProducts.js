export const DUMMY_CATEGORIES = [
  {
    _id: "cat-1",
    id: "cat-1",
    name: "Ethnic Wear",
    slug: "ethnic-wear",
    description: "Traditional grace and handcrafted ethnic ensembles.",
    image: "/Images/ethinic.png",
    itemCount: 12
  },
  {
    _id: "cat-2",
    id: "cat-2",
    name: "Western Wear",
    slug: "western-wear",
    description: "Modern silhouettes, dresses, and chic contemporary styling.",
    image: "/Images/western.png",
    itemCount: 16
  },
  {
    _id: "cat-3",
    id: "cat-3",
    name: "Casual Wear",
    slug: "casual-wear",
    description: "Effortless everyday comfort without compromising on elegance.",
    image: "/Images/casual.png",
    itemCount: 14
  },
  {
    _id: "cat-4",
    id: "cat-4",
    name: "Party Wear",
    slug: "party-wear",
    description: "Showstopping evening gowns and occasion couture.",
    image: "/Images/party.png",
    itemCount: 10
  }
];

export const DUMMY_PRODUCTS = [
  {
    _id: "prod-1",
    id: "prod-1",
    name: "Tailored Trench Coat",
    slug: "tailored-trench-coat",
    category: "Western Wear",
    subcategory: "Coats",
    price: 4499,
    originalPrice: 5999,
    rating: 4.9,
    reviewsCount: 38,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    description: "An impeccably structured outerwear piece crafted from rich premium fabric with refined lapels and classic button closures.",
    details: [
      "Premium blended wool finish",
      "Tailored structural fit",
      "Dual deep side pockets",
      "Dry clean recommended"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Camel Brown", code: "#C19A6B" },
      { name: "Classic Black", code: "#18181A" }
    ],
    images: [
      { url: "/Images/brown.png" },
      { url: "/Images/coat.jpg" }
    ],
    inStock: true
  },
  {
    _id: "prod-2",
    id: "prod-2",
    name: "Western Blue Flare Dress",
    slug: "western-blue-flare-dress",
    category: "Western Wear",
    subcategory: "Dresses",
    price: 2999,
    originalPrice: 3999,
    rating: 5.0,
    reviewsCount: 52,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    description: "Flowing western dress designed with an ethereal flare and vibrant blue hue for modern day-to-evening style.",
    details: [
      "Breathable crepe fabric",
      "Flattering cinched waist",
      "Full flare silhouette"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Royal Blue", code: "#1D4ED8" },
      { name: "Navy Blue", code: "#1E3A8A" }
    ],
    images: [
      { url: "/Images/blueWestern.png" },
      { url: "/Images/Blue.png" }
    ],
    inStock: true
  },
  {
    _id: "prod-3",
    id: "prod-3",
    name: "Embroidered Ethnic Kurti Set",
    slug: "embroidered-ethnic-kurti-set",
    category: "Ethnic Wear",
    subcategory: "Kurties",
    price: 2499,
    originalPrice: 3299,
    rating: 4.8,
    reviewsCount: 44,
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    description: "Graceful ethnic kurti ensemble detailed with artisanal embroidery on breathable premium cotton.",
    details: [
      "100% Pure Cotton with threadwork",
      "Side slits with reinforced seams",
      "Comfortable all-day fit"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Teal Green", code: "#008080" },
      { name: "Maroon", code: "#800000" }
    ],
    images: [
      { url: "/Images/kurthi.png" },
      { url: "/Images/ethinic.png" }
    ],
    inStock: true
  },
  {
    _id: "prod-4",
    id: "prod-4",
    name: "Classic Striped Linen Shirt",
    slug: "classic-striped-linen-shirt",
    category: "Casual Wear",
    subcategory: "Tops",
    price: 1899,
    originalPrice: 2499,
    rating: 4.8,
    reviewsCount: 29,
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    description: "Effortlessly tailored vertical stripe linen shirt featuring classic collar and breathable weave.",
    details: [
      "100% Organic Linen Blend",
      "Full button-down placket",
      "Relaxed modern fit"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Sky Blue Stripe", code: "#93C5FD" },
      { name: "Sandstone", code: "#D8CCBC" }
    ],
    images: [
      { url: "/Images/casual.png" },
      { url: "/Images/casualWear.png" }
    ],
    inStock: true
  },
  {
    _id: "prod-5",
    id: "prod-5",
    name: "Designer Party Wear Gown",
    slug: "designer-party-wear-gown",
    category: "Party Wear",
    subcategory: "Gowns",
    price: 3999,
    originalPrice: 5499,
    rating: 5.0,
    reviewsCount: 31,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    description: "A showstopping party silhouette cut to impress at evening galas and festive celebrations.",
    details: [
      "Shimmer-infused premium fabric",
      "Full length sweeping hem",
      "Concealed back zipper"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Rose Wine", code: "#722F37" },
      { name: "Midnight Black", code: "#111111" }
    ],
    images: [
      { url: "/Images/party.png" },
      { url: "/Images/partywear.jpg" }
    ],
    inStock: true
  },
  {
    _id: "prod-6",
    id: "prod-6",
    name: "Emerald Green Silk Top",
    slug: "emerald-green-silk-top",
    category: "Western Wear",
    subcategory: "Tops",
    price: 1499,
    originalPrice: 1999,
    rating: 4.8,
    reviewsCount: 19,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    description: "Lustrous emerald satin top that adds a touch of understated glamour to any outfit.",
    details: [
      "Silky satin sheen",
      "Comfortable relaxed fit",
      "V-neckline"
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Emerald Green", code: "#046A38" }
    ],
    images: [
      { url: "/Images/greenTop.png" }
    ],
    inStock: true
  },
  {
    _id: "prod-7",
    id: "prod-7",
    name: "Classic Noir Evening Dress",
    slug: "classic-noir-evening-dress",
    category: "Western Wear",
    subcategory: "Dresses",
    price: 3499,
    originalPrice: 4299,
    rating: 4.9,
    reviewsCount: 35,
    isFeatured: false,
    isBestSeller: true,
    isNewArrival: false,
    description: "Timeless black silhouette designed with minimalist tailoring and flattering fit.",
    details: [
      "Premium stretch crepe",
      "Midi length elegance",
      "Dry clean recommended"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Noir Black", code: "#111111" }
    ],
    images: [
      { url: "/Images/black.png" }
    ],
    inStock: true
  },
  {
    _id: "prod-8",
    id: "prod-8",
    name: "Bohemian Western Maxi Dress",
    slug: "bohemian-western-maxi-dress",
    category: "Western Wear",
    subcategory: "Dresses",
    price: 2799,
    originalPrice: 3599,
    rating: 4.8,
    reviewsCount: 27,
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    description: "A breezy, flared western maxi dress crafted for casual strolls and weekend brunches.",
    details: [
      "Soft breathable fabric",
      "Tiered bohemian hem",
      "Machine wash cold"
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Sunset Crimson", code: "#B91C1C" }
    ],
    images: [
      { url: "/Images/western.png" }
    ],
    inStock: true
  }
];
