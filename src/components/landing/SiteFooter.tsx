import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-slate-900">
            Wander<span className="text-teal-600">VN</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-slate-600">
            Đồng hành cùng bạn trên mọi cung đường — từ chuyến nghỉ ngắn đến vòng quanh thế giới.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm sm:gap-16">
          <div>
            <p className="font-semibold text-slate-900">Khám phá</p>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li>
                <Link href="#diem-den" className="hover:text-teal-700">
                  Điểm đến
                </Link>
              </li>
              <li>
                <Link href="#trai-nghiem" className="hover:text-teal-700">
                  Dịch vụ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Pháp lý</p>
            <ul className="mt-3 space-y-2 text-slate-600">
              <li>
                <span className="cursor-default">Chính sách bảo mật</span>
              </li>
              <li>
                <span className="cursor-default">Điều khoản sử dụng</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl border-t border-slate-200/80 px-4 pt-6 text-center text-xs text-slate-500 sm:mt-10 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} WanderVN — Landing demo Next.js.
      </p>
    </footer>
  );
}
