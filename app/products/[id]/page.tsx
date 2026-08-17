import { products } from "@/constant/products";
import Image from "next/image";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = products.find(
    (p) => p.id === Number(id)
  );

  if (!product) {
    return <h1>Product not found</h1>;
  }

  const image = product.images[product.colors[0]];

  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div className="relative aspect-square">
        <Image
          src={image}
          alt={product.name}
          fill
          className="object-cover rounded-lg"
        />
      </div>

      <div>
        <h1 className="text-3xl font-bold mb-4">
          {product.name}
        </h1>

        <p className="text-gray-600 mb-4">
          {product.description}
        </p>

        <p className="text-2xl font-semibold mb-4">
          Rs.{product.price}
        </p>

        <p>
          Sizes: {product.sizes.join(", ")}
        </p>
      </div>
    </div>
  );
}