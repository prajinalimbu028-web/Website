import { ProductsType } from "@/app/types";
import Categories from "./categories";
import ProductCard from "./productCard";

//TEMPORARY 
const products:ProductsType =[
  {
    id: 1,
    name: "PUMA Speedcat OG Sneakers - Blue",
    shortDescription: "Stylish suede sneakers with all-day comfort and a sporty look.",
    description:
      "The PUMA Speedcat OG features a premium suede upper, cushioned insole, and durable rubber sole, making it ideal for everyday wear.",
    price: 16999,
    sizes: ["6", "7", "8", "9", "10", "11", "12"],
    colors: ["blue"],
    images: {
      blue: "/products/puma-speedcat-blue.jpg",
    },
  },

  {
    id: 2,
    name: "Classic Cotton Crew Neck T-Shirt",
    shortDescription: "Soft cotton T-shirt for everyday comfort.",
    description:
      "Made from breathable cotton with a regular fit, this T-shirt is perfect for casual wear or layering.",
    price: 1299,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["white", "black", "gray", "navy"],
    images: {
      white: "/products/tshirt-white.jpg",
      black: "/products/tshirt-black.jpg",
      gray: "/products/tshirt-gray.jpg",
      navy: "/products/tshirt-navy.jpg",
    },
  },

  {
    id: 3,
    name: "Adidas Performance Zip-Up Jacket",
    shortDescription: "Lightweight jacket for sports and daily wear.",
    description:
      "Features a full-zip design, breathable fabric, and side pockets for comfort and convenience.",
    price: 8999,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["black"],
    images: {
      black: "/products/adidas-jacket-black.jpg",
    },
  },

  {
    id: 4,
    name: "Ceramic Coffee Mug",
    shortDescription: "Durable ceramic mug for hot and cold drinks.",
    description:
      "A stylish mug with a comfortable handle that's microwave and dishwasher safe for everyday use.",
    price: 699,
    sizes: ["350ml"],
    colors: ["white"],
    images: {
      white: "/products/mug-white.jpg",
    },
  },

  {
    id: 5,
    name: "Crock-Pot 7-Quart Manual Slow Cooker",
    shortDescription: "Large-capacity slow cooker for family meals.",
    description:
      "Includes Low, High, and Warm settings with a removable stoneware pot for easy cooking and cleaning.",
    price: 8499,
    sizes: ["7 Quart"],
    colors: ["stainless steel"],
    images: {
      stainlessSteel: "/products/crockpot-stainless.jpg",
    },
  },

  {
    id: 6,
    name: "Bowstons Raw Denim Jeans",
    shortDescription: "Classic raw denim jeans with a comfortable fit.",
    description:
      "Made from durable raw denim, these jeans offer timeless style for everyday wear.",
    price: 4999,
    sizes: ["30", "32", "34", "36", "38", "40"],
    colors: ["indigo"],
    images: {
      indigo: "/products/bowstons-jeans.jpg",
    },
  },
];

const ProductList = () => {
    return(
        <div className="w-full">
            <Categories />
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
                {products.map(product=>(
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default ProductList;