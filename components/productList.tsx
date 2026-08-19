import Categories from "./categories";
import ProductCard from "./productCard";
import Link from "next/link";
import Filter from "@/components/filter";
import { products } from "@/constant/products";

const ProductList = ({
  category,
  params,
}: {
  category: string;
  params: "homepage" | "products";
}) => {

  const filteredProducts =
    !category || category === "all"
      ? products
      : products.filter(
          (product) => product.category === category
        );

    console.log("filteredProducts:", filteredProducts)
    console.log("category:", category);
    console.log("products:", products);

  return (
    <div className="w-full">
      <Categories />
      {params === "products" && <Filter />}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Link
        href={category ? `/products/?category=${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        View all products
      </Link>
    </div>
  );
};

export default ProductList;