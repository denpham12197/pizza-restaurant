import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] bg-pizza-green overflow-hidden">
      {/* Background Banner Image */}
      <Image
        src="https://images.unsplash.com/photo-1544982503-9f984c14501a?w=1600&auto=format&fit=crop&q=80"
        alt="Pizza Banner Promotion"
        layout="fill"
        objectFit="cover"
        className="opacity-70"
        priority
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-black/40">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-xl animate-fade-in-up">
          THƯỞNG THỨC MÓN NGON
        </h1>
        <p className="text-lg md:text-2xl font-semibold text-yellow-300 drop-shadow-md mb-8 max-w-2xl animate-fade-in-up delay-100">
          Chỉ từ 169.000đ - Giao hàng cực nhanh 30 phút. Nóng hổi và trọn vẹn hương vị Ý!
        </p>
        <button className="bg-pizza-red hover:bg-pizza-red-hover text-white px-8 py-3 rounded-full font-bold text-lg md:text-xl transition-all shadow-lg transform hover:scale-105 active:scale-95 animate-fade-in-up delay-200">
          ĐẶT HÀNG NGAY
        </button>
      </div>

      {/* Tailwind classes for custom animations aren't fully set up yet, but generic transitions work. We will use simple transforms here. */}
    </section>
  );
}
