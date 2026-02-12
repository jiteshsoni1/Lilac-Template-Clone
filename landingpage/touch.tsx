import Image from "next/image";

export default function Touch() {
  return (
    <section className="flex flex-row-reverse min-h-screen">
      <div className="relative w-1/2">
        <Image
          src="/images/3.webp"
          alt="Therapy session"
          fill
          className="object-cover"
        />
      </div>
      <div className="w-1/2 bg-[#F5F5F5] flex items-center">
        <div className="max-w-xl mx-auto px-12 text-neutral-900">
          <h1 className="text-5xl font-semibold leading-tight text-[#2F4F2F]">
            Live a fulfilling life.
          </h1>

          <p className="mt-8 text-lg">
            Life can be challenging—especially when you're trying to balance
            your personal
            <br /> and professional life.
          </p>

          <p className="mt-10 text-lg">
            It's easy to feel like you're alone in facing these challenges, but
            I want you to know
            <br /> that I'm here to help.
          </p>

          <div className="mt-16 border-t border-neutral-400 pt-6 text-center">
            <a
              href="#contact"
              className="text-sm font-medium tracking-wide hover:opacity-70 hover:bg-[#4F6D63] hover:scale-[1.02]"
            >
              GET IN TOUCH →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

