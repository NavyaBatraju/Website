// Mock API Database Layer using LocalStorage for 100% Client-Side Runnability

const API = {
  // Default Seed Products
  defaultProducts: [
    {
      id: "prod_01",
      name: "AuraGlow 10% Niacinamide Face Serum",
      category: "Face Serums",
      price: 899,
      image: "assets/images/face_serum.png",
      description: "A clinically formulated, ultra-lightweight serum designed to restore skin barrier function, fade dark spots, and minimize pores. Formulated with high-purity Vitamin B3 (Niacinamide) and Hyaluronic Acid for intense hydration and a glass-skin finish.",
      formula: "10% Niacinamide + 1% Zinc PCA + Hyaluronic Acid",
      ingredients: "Water, Niacinamide, Glycerin, Butylene Glycol, Zinc PCA, Sodium Hyaluronate, Phenoxyethanol, Ethylhexylglycerin, Xanthan Gum, Tetrasodium Glutamate Diacetate.",
      benefits: [
        "Visibly reduces enlarged pores and controls excess sebum",
        "Fades hyperpigmentation, acne scars, and evens skin tone",
        "Strengthens the skin barrier against environmental stressors"
      ],
      usage: "Apply 3-4 drops to cleansed face and neck in the morning and evening. Gently pat into the skin until fully absorbed. Follow with moisturizer and SPF in the morning.",
      rating: 4.8,
      reviewsCount: 142,
      reviews: [
        {
          name: "Dr. Sarah Kapoor",
          rating: 5,
          comment: "As a dermatologist, I highly recommend this formula. The purity of Niacinamide is excellent, causing zero irritation.",
          date: "2026-05-15"
        },
        {
          name: "Ananya Sharma",
          rating: 4,
          comment: "My pores look noticeably smaller after 2 weeks. Love the non-sticky texture!",
          date: "2026-05-20"
        }
      ]
    },
    {
      id: "prod_02",
      name: "HydroShield Ceramide Water Gel",
      category: "Skin Care",
      price: 1199,
      image: "assets/images/skin_care.png",
      description: "An advanced oil-free moisturizer that delivers continuous hydration. Powered by a 3-Ceramide complex and botanical extracts, it locks in moisture for 72 hours, repairing the skin barrier and leaving a plump, glowing complexion.",
      formula: "Ceramide NP/AP/EOP + 2% Squalane + Centella Asiatica",
      ingredients: "Aqua, Squalane, Glycerin, Caprylic/Capric Triglyceride, Ceramide NP, Ceramide AP, Ceramide EOP, Centella Asiatica Extract, Sodium Acrylate Copolymer, Lecithin, Phytosphingosine, Cholesterol, Carbomer, Phenoxyethanol.",
      benefits: [
        "Intensely hydrates without any heavy or greasy residue",
        "Repairs and fortifies compromised skin barriers",
        "Calms redness and irritation instantly with Centella Asiatica"
      ],
      usage: "Smooth over clean skin on face and neck both AM and PM. Excellent under makeup as a smoothing primer.",
      rating: 4.9,
      reviewsCount: 98,
      reviews: [
        {
          name: "Rohan Mehra",
          rating: 5,
          comment: "This gel moisturizer is a lifesaver for my oily, acne-prone skin. It hydrates without clogging pores.",
          date: "2026-05-10"
        }
      ]
    },
    {
      id: "prod_03",
      name: "SolarGuard Invisible SPF 50+ Sunscreen",
      category: "Sunscreen",
      price: 799,
      image: "assets/images/sunscreen.png",
      description: "A breakthrough lightweight fluid sunscreen that offers high-performance broad-spectrum protection against UVA and UVB rays. Formulated to leave absolutely zero white cast, it has a satin-matte touch and is enriched with antioxidants to prevent blue-light damage.",
      formula: "SPF 50+ PA++++ + Vitamin E + Green Tea Extract",
      ingredients: "Water, Ethylhexyl Methoxycinnamate, Butyl Methoxydibenzoylmethane, Octocrylene, Phospholipids, Butylene Glycol, Glycerin, Tocopheryl Acetate, Camellia Sinensis (Green Tea) Leaf Extract, Silica, Phenoxyethanol.",
      benefits: [
        "Provides ultimate UV protection with PA++++ rating",
        "Super light fluid formula absorbs in seconds with zero white cast",
        "Antioxidant-rich to combat photoaging and pollution damage"
      ],
      usage: "Apply generously onto face, neck, and exposed skin as the final step of your skincare routine, 15 minutes before sun exposure. Reapply every 2 hours if outdoors.",
      rating: 4.7,
      reviewsCount: 210,
      reviews: [
        {
          name: "Meera Sen",
          rating: 5,
          comment: "Literally invisible! Doesn't sweat off or pill under my foundation. Best sunscreen ever.",
          date: "2026-05-18"
        }
      ]
    },
    {
      id: "prod_04",
      name: "Salicylic Clarifying Foam Cleanser",
      category: "Face Wash",
      price: 649,
      image: "assets/images/face_wash.png",
      description: "A gentle yet powerful clarifying cleanser that targets blemishes, unclogs pores, and removes excess oil without stripping the skin's natural moisture. Formulated with Salicylic Acid (BHA) and soothing Tea Tree Oil for clean, refreshed skin.",
      formula: "2% Salicylic Acid + Tea Tree Oil + Allantoin",
      ingredients: "Aqua, Cocamidopropyl Betaine, Sodium Lauroyl Sarcosinate, Salicylic Acid, Glycerin, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Allantoin, Panthenol, Citric Acid, Sodium Benzoate, Potassium Sorbate.",
      benefits: [
        "Deeply cleanses pores to eliminate acne-causing impurities",
        "Controls sebum production and prevents future breakouts",
        "Allantoin protects skin barrier and prevents dryness"
      ],
      usage: "Pump a small amount into wet hands and massage gently onto damp face. Rinse thoroughly with lukewarm water. Use twice daily, morning and night.",
      rating: 4.6,
      reviewsCount: 85,
      reviews: [
        {
          name: "Vikram Malhotra",
          rating: 4,
          comment: "Helped clear my mild acne in just a week. A bit drying if used too much, so follow with moisturizer.",
          date: "2026-05-12"
        }
      ]
    },
    {
      id: "prod_05",
      name: "Retinol Rejuvenating Night Cream",
      category: "Night Creams",
      price: 1499,
      image: "assets/images/night_cream.png",
      description: "An overnight youth elixir formulated with encapsulated Retinol to accelerate cellular turnover, reduce fine lines, and firm the skin. Nourishing botanicals and peptides work synergistically to repair skin during its natural night recovery phase.",
      formula: "0.3% Encapsulated Retinol + Matrixyl 3000 + Shea Butter",
      ingredients: "Aqua, Caprylic/Capric Triglyceride, Retinol (Encapsulated), Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Butyrospermum Parkii (Shea) Butter, Hyaluronic Acid, Cetearyl Alcohol, Dimethicone, Phenoxyethanol, Parfum.",
      benefits: [
        "Smooths the appearance of fine lines, wrinkles, and crow's feet",
        "Increases skin elasticity and firmness through cell renewal",
        "Intensly nourishes overnight for a rested, glowing morning complexion"
      ],
      usage: "In the evening, apply a pea-sized amount to clean, dry face, avoiding the eye area. Limit initial use to 2-3 nights a week, gradually increasing frequency as tolerated.",
      rating: 4.9,
      reviewsCount: 115,
      reviews: [
        {
          name: "Priya Nair",
          rating: 5,
          comment: "I'm amazed! My fine lines around the eyes have visibly softened, and my skin feels much firmer.",
          date: "2026-05-22"
        }
      ]
    },
    {
      id: "prod_06",
      name: "FollicleActin Anti-Hairfall Serum",
      category: "Hair Care",
      price: 1349,
      image: "assets/images/hair_care.png",
      description: "A scientific breakthrough in hair density. This concentrated scalp serum combines Redensyl, Procapil, and Baicapil to reactivate hair stem cells, reduce hair loss, and stimulate thicker, healthier, and stronger hair growth from the roots.",
      formula: "3% Redensyl + 3% Procapil + 2% Baicapil + Rosemary Oil",
      ingredients: "Aqua, Butylene Glycol, Glycerin, Larix Europaea Wood Extract (Redensyl), Apigenin (Procapil), Scutellaria Baicalensis Root Extract (Baicapil), Rosmarinus Officinalis (Rosemary) Leaf Oil, Caffeine, Phenoxyethanol.",
      benefits: [
        "Clinically proven to significantly reduce hair shedding and fall",
        "Promotes hair density and thicker hair strands",
        "Nourishes scalp and strengthens hair roots without grease"
      ],
      usage: "Apply a few drops directly to clean, dry scalp once daily, preferably at bedtime. Massage thoroughly. Do not rinse out.",
      rating: 4.7,
      reviewsCount: 76,
      reviews: [
        {
          name: "Karthik Iyer",
          rating: 5,
          comment: "I was skeptical, but after 3 months of consistent use, I see new hair growth and my hairline looks thicker.",
          date: "2026-05-14"
        }
      ]
    },
    {
      id: "prod_07",
      name: "AcneBane BHA Clear Spot Gel",
      category: "Anti Acne Products",
      price: 599,
      image: "assets/images/anti_acne.png",
      description: "An ultra-targeted, fast-acting treatment designed to shrink blemishes, reduce acne size, and calm swelling overnight. Powered by maximum strength Salicylic Acid and Niacinamide, it clears acne without drying out surrounding skin.",
      formula: "2% Salicylic Acid + 4% Niacinamide + Tea Tree + Zinc",
      ingredients: "Aqua, Niacinamide, Propanediol, Salicylic Acid, Zinc PCA, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Xanthan Gum, Hydroxyethylcellulose, Phenoxyethanol, Disodium EDTA.",
      benefits: [
        "Rapidly reduces active acne size, redness, and inflammation",
        "Clears clogged pores to prevent post-acne scarring",
        "Non-drying, transparent formula can be worn under makeup"
      ],
      usage: "Cleanse skin thoroughly. Apply a thin layer directly to active blemishes/spots only. Use once or twice daily.",
      rating: 4.8,
      reviewsCount: 160,
      reviews: [
        {
          name: "Sneha Sen",
          rating: 5,
          comment: "Works like magic on active pimples. They flatten in just a single night!",
          date: "2026-05-24"
        }
      ]
    },
    {
      id: "prod_08",
      name: "Kumkumadi & Vetiver Skin Brightening Elixir",
      category: "Herbal Beauty Products",
      price: 1599,
      image: "assets/images/herbal_beauty.png",
      description: "A luxury scientific-herbal oil blend that combines the ancient Ayurvedic wisdom of Kumkumadi tailam with modern phytochemistry. It enhances natural radiance, brightens dark circles, and gives a youthful, glowing, and rejuvenated complexion.",
      formula: "Saffron (Kumkumadi) + Vetiver Extract + Almond Oil",
      ingredients: "Sesamum Indicum (Sesame) Seed Oil, Crocus Sativus (Saffron) Stigma Extract, Vetiveria Zizanoides (Vetiver) Root Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Santalum Album (Sandalwood) Oil, Glycyrrhiza Glabra (Licorice) Root Extract.",
      benefits: [
        "Restores natural radiance and deep skin nourishment",
        "Reduces dark circles, fine lines, and blemishes",
        "100% natural, combining time-tested herbs and plant science"
      ],
      usage: "After cleansing, apply 2-3 drops to face and neck. Gently massage upward with fingertips. Use as the last step in your evening skincare routine.",
      rating: 4.9,
      reviewsCount: 54,
      reviews: [
        {
          name: "Devi Prasad",
          rating: 5,
          comment: "This is pure liquid gold. It smells divine and my face is glowing since I started using it.",
          date: "2026-05-19"
        }
      ]
    }
  ],

  // Load products database from LocalStorage
  getProductsList() {
    let products = localStorage.getItem('auraglow_db_products');
    if (!products) {
      localStorage.setItem('auraglow_db_products', JSON.stringify(this.defaultProducts));
      return this.defaultProducts;
    }
    return JSON.parse(products);
  },

  // Save products database to LocalStorage
  saveProductsList(products) {
    localStorage.setItem('auraglow_db_products', JSON.stringify(products));
  },

  // Load orders database from LocalStorage
  getOrdersList() {
    let orders = localStorage.getItem('auraglow_db_orders');
    if (!orders) {
      localStorage.setItem('auraglow_db_orders', JSON.stringify([]));
      return [];
    }
    return JSON.parse(orders);
  },

  // Save orders database to LocalStorage
  saveOrdersList(orders) {
    localStorage.setItem('auraglow_db_orders', JSON.stringify(orders));
  },

  // Mock API implementation methods

  // 1. Get products (with search & category filtering)
  getProducts(category = 'All', search = '') {
    let products = this.getProductsList();
    
    if (category && category !== 'All') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.formula.toLowerCase().includes(q)
      );
    }
    return Promise.resolve(products);
  },

  // 2. Get single product details
  getProductById(id) {
    const products = this.getProductsList();
    const product = products.find(p => p.id === id);
    if (product) {
      return Promise.resolve(product);
    }
    return Promise.reject(new Error('Product not found'));
  },

  // 3. Add product (Admin)
  addProduct(productData) {
    const products = this.getProductsList();
    const newProduct = {
      id: 'prod_' + Date.now(),
      name: productData.name,
      category: productData.category,
      price: parseFloat(productData.price),
      image: productData.image || 'assets/images/default.png',
      description: productData.description,
      formula: productData.formula || 'Scientific blend',
      ingredients: productData.ingredients || 'Aqua, Glycerin...',
      benefits: productData.benefits || [],
      usage: productData.usage || 'Apply as needed.',
      rating: parseFloat(productData.rating) || 5.0,
      reviewsCount: parseInt(productData.reviewsCount) || 0,
      reviews: productData.reviews || []
    };

    products.push(newProduct);
    this.saveProductsList(products);
    return Promise.resolve(newProduct);
  },

  // 4. Delete product (Admin)
  deleteProduct(id) {
    const products = this.getProductsList();
    const filtered = products.filter(p => p.id !== id);
    if (products.length !== filtered.length) {
      this.saveProductsList(filtered);
      return Promise.resolve({ success: true, message: 'Product deleted successfully' });
    }
    return Promise.reject(new Error('Product not found'));
  },

  // 5. Get orders list (Admin)
  getOrders() {
    const orders = this.getOrdersList();
    return Promise.resolve(orders);
  },

  // 6. Create order (Checkout)
  createOrder(orderData) {
    const orders = this.getOrdersList();
    const newOrder = {
      id: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString(),
      customer: {
        name: orderData.customer.name,
        email: orderData.customer.email,
        phone: orderData.customer.phone,
        address: orderData.customer.address
      },
      items: orderData.items,
      total: parseFloat(orderData.total),
      paymentMethod: orderData.paymentMethod,
      paymentStatus: orderData.paymentMethod === 'COD' ? 'Pending' : 'Paid',
      status: 'Pending',
      coupon: orderData.coupon || null
    };

    orders.push(newOrder);
    this.saveOrdersList(orders);
    return Promise.resolve(newOrder);
  },

  // 7. Update order status (Admin)
  updateOrderStatus(id, newStatus, newPaymentStatus) {
    const orders = this.getOrdersList();
    const index = orders.findIndex(o => o.id === id);

    if (index !== -1) {
      orders[index].status = newStatus || orders[index].status;
      if (newPaymentStatus) {
        orders[index].paymentStatus = newPaymentStatus;
      } else if (newStatus === 'Delivered') {
        orders[index].paymentStatus = 'Paid';
      }
      this.saveOrdersList(orders);
      return Promise.resolve(orders[index]);
    }
    return Promise.reject(new Error('Order not found'));
  },

  // 8. Analyze Skin (Interactive Home Page feature)
  analyzeSkin(skinType) {
    let scores = {};
    let recommendations = [];
    const products = this.getProductsList();

    if (skinType === 'oily') {
      scores = { Hydration: 72, OilControl: 38, SkinClarity: 55, Firmness: 88 };
      recommendations = products.filter(p => p.id === 'prod_01' || p.id === 'prod_04' || p.id === 'prod_07');
    } else if (skinType === 'dry') {
      scores = { Hydration: 32, OilControl: 90, SkinClarity: 78, Firmness: 65 };
      recommendations = products.filter(p => p.id === 'prod_02' || p.id === 'prod_08' || p.id === 'prod_05');
    } else if (skinType === 'sensitive') {
      scores = { Hydration: 58, OilControl: 65, SkinClarity: 62, Firmness: 72 };
      recommendations = products.filter(p => p.id === 'prod_02' || p.id === 'prod_03');
    } else { // combination
      scores = { Hydration: 65, OilControl: 60, SkinClarity: 82, Firmness: 80 };
      recommendations = products.filter(p => p.id === 'prod_01' || p.id === 'prod_03' || p.id === 'prod_05');
    }

    return Promise.resolve({
      diagnostics: scores,
      summary: `Based on your selection, your skin shows a profile that would benefit from targeted scientific skincare. We recommend reinforcing your moisture barrier and using high-purity active ingredients.`,
      recommendations: recommendations
    });
  }
};
