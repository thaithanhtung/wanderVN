import Link from "next/link";

export function CtaBanner() {
  return (
    <section id="dat-lich" className="scroll-mt-24 bg-slate-950 py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-teal-600 via-teal-700 to-slate-900 px-5 py-10 sm:rounded-3xl sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl sm:h-64 sm:w-64"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-teal-300/20 blur-3xl"
            aria-hidden
          />

          <div className="relative max-w-2xl space-y-4 sm:space-y-5">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Sẵn sàng cho chuyến đi tiếp theo?
            </h2>
            <p className="text-base leading-relaxed text-teal-50 sm:text-lg">
              Để lại thông tin — chuyên gia lịch trình sẽ gọi lại trong 30 phút làm việc để lên ý tưởng cùng bạn.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="mailto:hello@wandervn.example"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50 sm:px-7 sm:text-base"
              >
                hello@wandervn.example
              </Link>
              <span className="text-center text-sm text-teal-100 sm:text-left">Hoặc gọi 1900 0000 (8:00–22:00)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
