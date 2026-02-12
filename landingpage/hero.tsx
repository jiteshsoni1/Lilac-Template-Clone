import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex bg-[#F5F3EF] py-10 p-20">
      <div className="relative h-150 w-100 overflow-hidden rounded-t-lg">
        <Image
          src="/images/daiga-ellaby-M2P08N9zi2k-unsplash.webp"
          alt="Dr. Maya Reynolds, PsyD"
          fill
          className="object-cover"
        />
      </div>
      <div className="mx-auto text-neutral-900 max-w-4xl px-6 py-18 text-center">
        <h1 className="text-5xl font-semibold leading-tight text-[#2F2F2F] md:text-7xl">
          Live your life <br /> in full bloom
        </h1>

        <p className="mt-6 p-6 text-lg leading-relaxed text-neutral-900">
          Therapy for Adults in Minneapolis, MN.
        </p>

        <a
          href="/contact"
          className="mt-10 inline-block rounded-full bg-[#5F7F73] px-8 py-3 text-sm font-medium text-white transition-all hover:bg-[#4F6D63] hover:scale-[1.02]"
        >
          CONNECT WITH ME
        </a>
      </div>
    </section>
  );
}
