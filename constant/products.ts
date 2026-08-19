import { ProductsType } from "@/app/types";

export const products: ProductsType =[
  {
    id: 1,
    category: "shoes",
    name: "PUMA Speedcat OG Sneakers - Blue",
    shortDescription: "Stylish suede sneakers with all-day comfort and a sporty look.",
    description:
      "The PUMA Speedcat OG features a premium suede upper, cushioned insole, and durable rubber sole, making it ideal for everyday wear.",
    price: 16999,
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["blue"],
    images: {
      blue: "/products/puma.jpg",
    },
  },

  {
    id: 2,
    category: "shirt",
    name: "Classic Cotton Crew Neck T-Shirt",
    shortDescription: "Soft cotton T-shirt for everyday comfort.",
    description:
      "Made from breathable cotton with a regular fit, this T-shirt is perfect for casual wear or layering.",
    price: 1299,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["white", "black", "green", "navy"],
    images: {
      white: "/products/tshirt-white.jpg",
      black: "/products/tshirt-black.jpg",
      green: "/products/tshirt-green.jpg",
      navy: "/products/tshirt-navy.jpg",
    },
  },

  {
    id: 3,
    category: "jackets",
    name: "Adidas Performance Zip-Up Jacket",
    shortDescription: "Lightweight jacket for sports and daily wear.",
    description:
      "Features a full-zip design, breathable fabric, and side pockets for comfort and convenience.",
    price: 8999,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["navy"],
    images: {
      navy: "/products/adidas.jpg",
    },
  },

  {
    id: 4,
    category: "mug",
    name: "Ceramic Coffee Mug",
    shortDescription: "Durable ceramic mug for hot and cold drinks.",
    description:
      "A stylish mug with a comfortable handle that's microwave and dishwasher safe for everyday use.",
    price: 699,
    sizes: ["350ml"],
    colors: ["white"],
    images: {
      white: "/products/mug.jpg",
    },
  },

  {
    id: 5,
    category: "pot",
    name: "Crock-Pot 7-Quart Manual Slow Cooker",
    shortDescription: "Large-capacity slow cooker for family meals.",
    description:
      "Includes Low, High, and Warm settings with a removable stoneware pot for easy cooking and cleaning.",
    price: 8499,
    sizes: ["7 Quart"],
    colors: ["stainlessSteel"],
    images: {
      stainlessSteel: "/products/pot.jpg",
    },
  },

  {
    id: 6,
    category: "jeans",
    name: "Bowstons Raw Denim Jeans",
    shortDescription: "Classic raw denim jeans with a comfortable fit.",
    description:
      "Made from durable raw denim, these jeans offer timeless style for everyday wear.",
    price: 4999,
    sizes: ["30", "32", "34", "36", "38", "40"],
    colors: ["indigo"],
    images: {
      indigo: "/products/pants.jpg",
    },
  },
];