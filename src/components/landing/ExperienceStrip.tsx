const items = [
  {
    title: "Lịch linh hoạt",
    body: "Đổi ngày bay, khách sạn hoặc hoạt động trong vài bước — phù hợp nhịp sống bận rộn.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Hỗ trợ 24/7",
    body: "Đội ngũ tại chỗ và hotline tiếng Việt sẵn sàng khi bạn cần, dù là đêm hay ngày lễ.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
  {
    title: "Giá minh bạch",
    body: "Không phí ẩn: vé, thuế và dịch vụ tùy chọn được liệt kê rõ trước khi bạn xác nhận.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
        />
      </svg>
    ),
  },
];

export function ExperienceStrip() {
  return (
    <section id="trai-nghiem" className="scroll-mt-24 bg-white py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Trải nghiệm suôn sẻ từ đầu đến cuối
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:mt-4 sm:text-lg">
            Thiết kế cho người đi du lịch hiện đại: ít thủ tục, nhiều khoảnh khắc đáng nhớ.
          </p>
        </div>

        <ul className="mt-10 grid list-none gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8 lg:mt-14 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-6 lg:p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
                {item.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 sm:text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
