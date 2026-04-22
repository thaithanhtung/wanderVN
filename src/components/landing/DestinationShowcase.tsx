import Image from "next/image";

const destinations = [
  {
    name: "Kyoto",
    country: "Nhật Bản",
    tag: "Văn hóa",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Santorini",
    country: "Hy Lạp",
    tag: "Biển đảo",
    image:
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Banff",
    country: "Canada",
    tag: "Thiên nhiên",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80",
  },
];

export function DestinationShowcase() {
  return (
    <section id="diem-den" className="scroll-mt-24 bg-slate-50 py-14 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 sm:space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-600 sm:text-sm">
            Điểm đến nổi bật
          </p>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Nơi bạn sẽ muốn quay lại
          </h2>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            Chúng tôi phối hợp cùng đối tác địa phương để mỗi chuyến đi vừa an toàn vừa đậm chất trải nghiệm.
          </p>
        </div>

        <ul className="mt-10 grid list-none gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3">
          {destinations.map((d) => (
            <li
              key={d.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200/80 transition hover:shadow-md hover:ring-teal-200/60"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-teal-800 backdrop-blur sm:left-4 sm:top-4 sm:px-3 sm:text-sm">
                  {d.tag}
                </span>
              </div>
              <div className="space-y-1 px-4 py-4 sm:px-5 sm:py-5">
                <h3 className="font-display text-lg font-semibold text-slate-900 sm:text-xl">{d.name}</h3>
                <p className="text-sm text-slate-500 sm:text-base">{d.country}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
