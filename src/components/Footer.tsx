import Link from "next/link";
import { PhoneCall, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-pizza-green text-white pt-12 pb-6 w-full font-sans border-t-[8px] border-pizza-red mt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 text-sm leading-relaxed">
        {/* Giới thiệu */}
        <div>
          <h4 className="font-bold text-lg mb-4 uppercase tracking-wide flex items-center gap-2 border-l-4 border-yellow-400 pl-2">
            Giới Thiệu
          </h4>
          <ul className="space-y-3 font-medium text-gray-200">
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Hệ thống nhà hàng</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Câu chuyện thương hiệu</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Tin tức & sự kiện</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Tuyển dụng</Link></li>
          </ul>
        </div>

        {/* Liên hệ */}
        <div>
          <h4 className="font-bold text-lg mb-4 uppercase tracking-wide flex items-center gap-2 border-l-4 border-yellow-400 pl-2">
            Liên Hệ
          </h4>
          <ul className="space-y-3 font-medium text-gray-200">
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Hướng dẫn mua hàng</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Chính sách giao hàng</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Chính sách bảo mật</Link></li>
            <li><Link href="#" className="hover:text-yellow-400 transition-colors">Điều khoản và Điều kiện</Link></li>
          </ul>
        </div>

        {/* Tổng đài */}
        <div>
          <h4 className="font-bold text-lg mb-4 uppercase tracking-wide flex items-center gap-2 border-l-4 border-yellow-400 pl-2">
            Tổng Đài Hỗ Trợ
          </h4>
          <div className="space-y-4 text-gray-200">
            <p className="flex items-start gap-3 bg-pizza-green-hover p-4 rounded-lg shadow-inner border border-pizza-green-hover">
              <PhoneCall className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-gray-300 mb-1">Đặt Hàng</span>
                <a href="tel:19006066" className="text-xl font-bold font-mono text-yellow-400 hover:text-white transition-colors">1900 6066</a>
                <span className="block text-xs mt-1 text-gray-400">(9:30 – 21:30)</span>
              </span>
            </p>
            <p className="flex items-start gap-3 bg-pizza-green-hover p-4 rounded-lg shadow-inner border border-pizza-green-hover">
              <PhoneCall className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
              <span>
                <span className="block text-xs uppercase tracking-wider text-gray-300 mb-1">CSKH</span>
                <a href="tel:1900633606" className="text-xl font-bold font-mono hover:text-white transition-colors">1900 633 606</a>
                <span className="block text-xs mt-1 text-gray-400">(9:30 – 21:30)</span>
              </span>
            </p>
          </div>
        </div>

        {/* Văn phòng đại diện */}
        <div>
          <h4 className="font-bold text-lg mb-4 uppercase tracking-wide flex items-center gap-2 border-l-4 border-yellow-400 pl-2">
            Văn Phòng Đại Diện
          </h4>
          <div className="space-y-3 font-medium text-gray-200">
            <p className="font-bold text-white uppercase text-xs tracking-wider opacity-90">Công ty Cổ phần Pizza Ngon</p>
            <p className="flex items-start gap-2 pt-1">
              <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
              <span>77 Trần Nhân Tôn, Phường 9, Quận 5, Thành phố Hồ Chí Minh</span>
            </p>
            <p className="pt-2 text-gray-300"><span className="text-gray-400 uppercase text-xs mr-2">SĐT:</span> +84 (028) 7308 3377</p>
            <p className="pt-1 text-gray-300"><span className="text-gray-400 uppercase text-xs mr-2">MST:</span> 0104115527</p>
            <p className="text-xs text-gray-400 mt-4 leading-snug">Cấp lần đầu ngày 17 tháng 08 năm 2009 và có thể được sửa đổi vào từng thời điểm</p>
          </div>
        </div>
      </div>

      <div className="border-t border-pizza-green-hover pt-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-300 space-y-3 md:space-y-0 text-center md:text-left">
          <p className="font-medium">Bản quyền © 2026 The Pizza Company. Đã đăng ký bản quyền.</p>
          <p>© 2026 Pizza Ngon Joint Stock Company.</p>
        </div>
      </div>
    </footer>
  );
}
