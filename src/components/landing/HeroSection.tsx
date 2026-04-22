import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=80"
          alt="Đường ven núi và hồ"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300 sm:text-sm">
          Du lịch có gu · An toàn · Linh hoạt
        </p>
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl sm:leading-tight lg:text-5xl lg:leading-[1.1]">
            Khám phá thế giới theo nhịp của riêng bạn
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Lịch trình tùy chỉnh, hỗ trợ 24/7 và những điểm đến được tuyển chọn cho hành trình đáng nhớ — từ
            phố cổ đến biển xanh.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href="#dat-lich"
            className="inline-flex items-center justify-center rounded-full bg-teal-500 px-6 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:bg-teal-400 sm:px-7 sm:py-3.5 sm:text-base"
          >
            Bắt đầu lên kế hoạch
          </Link>
          <Link
            href="#diem-den"
            className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5 sm:px-7 sm:py-3.5 sm:text-base"
          >
            Xem điểm đến
          </Link>
        </div>

        <dl className="grid grid-cols-3 gap-3 border-t border-white/10 pt-8 sm:max-w-lg sm:gap-6 sm:pt-10">
          <div>
            <dt className="text-xs text-slate-400 sm:text-sm">Khách hài lòng</dt>
            <dd className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">12k+</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400 sm:text-sm">Quốc gia</dt>
            <dd className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">48</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-400 sm:text-sm">Đánh giá</dt>
            <dd className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">4.9</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
