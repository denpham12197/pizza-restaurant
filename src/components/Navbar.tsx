import Link from "next/link";
import { ShoppingCart, LogIn, Phone, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* Top Bar Navigation */}
      <div className="bg-gray-100 hidden md:block border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex justify-end items-center py-2 text-sm text-gray-600 space-x-6">
          <Link href="/login" className="flex items-center hover:text-pizza-green transition-colors">
            <LogIn className="w-4 h-4 mr-2" />
            Đăng nhập / Tạo tài khoản
          </Link>
          <a href="tel:19006066" className="flex items-center hover:text-pizza-green transition-colors font-medium">
            <Phone className="w-4 h-4 mr-2" />
            1900 6066
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-pizza-green text-white">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
          {/* Mobile Menu Icon */}
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo (Text for now) */}
          <Link href="/" className="font-bold text-2xl tracking-tighter">
            THE PIZZA COMPANY
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-yellow-400 font-semibold uppercase tracking-wide transition-colors">Khuyến mãi</Link>
            <Link href="/" className="hover:text-yellow-400 font-semibold uppercase tracking-wide transition-colors">Pizza</Link>
            <Link href="/" className="hover:text-yellow-400 font-semibold uppercase tracking-wide transition-colors">Gà Ngon Vĩbe</Link>
            <Link href="/" className="hover:text-yellow-400 font-semibold uppercase tracking-wide transition-colors">Thức uống</Link>
          </nav>

          {/* Cart Section */}
          <div className="flex items-center cursor-pointer hover:bg-pizza-green-hover p-2 rounded transition-colors group relative">
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-pizza-red text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                0
              </span>
            </div>
            <span className="hidden md:block ml-3 font-semibold text-lg">
              0đ
            </span>
            <div className="absolute top-12 right-0 bg-white text-black p-4 w-64 shadow-xl rounded-md opacity-0 group-hover:opacity-100 flex-col items-center justify-center hidden group-hover:flex pointer-events-none transition-opacity">
              <p className="font-semibold text-gray-600">Rất tiếc!!!</p>
              <p className="text-sm text-gray-500">Bạn không có sản phẩm ở đây.</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
