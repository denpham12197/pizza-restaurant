import Image from "next/image";

interface ProductCardProps {
  product: {
    id: number;
    title: string;
    description: string;
    price: string;
    originalPrice?: string;
    image: string;
    badge?: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col group cursor-pointer">
      {/* Product Image */}
      <div className="relative w-full aspect-video overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          layout="fill"
          objectFit="cover"
          className="group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-pizza-green text-white text-xs font-bold px-2 py-1 flex items-center justify-center rounded uppercase">
            {product.badge}
          </span>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-bold text-lg text-gray-800 line-clamp-2 min-h-[56px] hover:text-pizza-green transition-colors">
          {product.title}
        </h3>
        <p className="text-gray-500 text-sm mt-2 line-clamp-3 min-h-[60px]">
          {product.description}
        </p>

        <div className="mt-auto pt-4 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-400 font-medium">Giá chỉ từ</p>
            <div className="flex items-baseline gap-2">
              <span className="text-pizza-red text-xl font-bold">{product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through font-medium">
                  {product.originalPrice}
                </span>
              )}
            </div>
          </div>
          <button className="bg-pizza-red hover:bg-pizza-red-hover text-white text-sm font-bold uppercase rounded-md px-4 py-2 transition-colors active:scale-[0.98]">
            Mua ngay
          </button>
        </div>
      </div>
    </div>
  );
}
