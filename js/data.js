const products = [
  {
    id: 1,
    name: "Kondom Dispenser",
    price: 23.99,
    description: "Condom Dispenser for all sizes of condoms",
    // images separated by color so gallery can switch with color selection
    imagesByColor: {
      "Black": ["assets/images/products/Disp_9_5_XL_S_1.jpeg"],
      "White": [
        "assets/images/products/Disp_9.5_XL_W_(1).jpg",
        "assets/images/products/Disp_9.5_XL_W_(2).jpg",
        "assets/images/products/Disp_9.5_XL_W_(3).jpg",
        "assets/images/products/Disp_9.5_XL_W_(4).jpg",
        "assets/images/products/Disp_9.5_XL_W_(5).jpg",
        "assets/images/products/Disp_9.5_XL_W_(6).jpg",
        "assets/images/products/Disp_9.5_XL_W_(7).jpg"
      ]
    },
    // optional: specific thumbnail per color
    thumbnail: "assets/images/products/Disp_9.5_XL_W_(1).jpg",
    thumbnailByColor: {
      "Black": "assets/images/products/Disp_9_5_XL_S_1.jpeg",
      "White": "assets/images/products/Disp_9.5_XL_W_(1).jpg"
    },
    options: {
      sizes: ["L","XL"],
      colors: ["Black","White"]
    }
  },
  {
    id: 2,
    name: "Phone Charger",
    price: 30.99,
    description: "Amazing Magsafe charger",
    thumbnail: "assets/images/products/decharger.jpg",
    images: ["assets/images/products/decharger.jpg", "assets/images/products/decharger-2.jpg", "assets/images/products/decharger-3.jpg"]
  }
];