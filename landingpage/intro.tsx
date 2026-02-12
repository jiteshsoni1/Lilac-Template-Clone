import Image from "next/image";

export default function IntroSection() {
  return (
    <section className="flex flex-col md:flex-row min-h-screen bg-[#F2EDE4] items-center px-8 md:px-20 py-16">
      <div className="w-full md:w-1/2 flex flex-col justify-center">
        <h1 className="text-5xl md:text-6xl font-semibold text-[#2F4F2F] mb-8">
          Hi, I&apos;m Lilac.
        </h1>
        <p className="text-lg text-[#2F4F2F] leading-relaxed max-w-lg mb-12">
          I&apos;m committed to providing a safe and supportive environment
          where we can explore your thoughts, feelings, and behaviors. With
          empathy and guidance, we&apos;ll work together to navigate the
          challenges life throws your way.
        </p>
        <a
          href="#chat"
          className="w-fit border border-[#2F4F2F] px-8 py-3 text-sm font-medium tracking-widest text-[#2F4F2F] hover:bg-[#2F4F2F] hover:text-white transition-all duration-300"
        >
          LET&apos;S CHAT →
        </a>
      </div>
      <div className="w-full md:w-1/2 relative mt-16 md:mt-0 flex justify-center items-center">
        <div className="relative w-[300px] h-[450px] md:w-[400px] md:h-[550px] overflow-hidden rounded-t-full">
          <Image
            src="/images/5.webp"
            alt="Lilac with flowers"
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-10 -right-4 md:right-10 w-40 h-40 md:w-56 md:h-56 rounded-full border-[12px] border-[#F2EDE4] overflow-hidden">
          <Image
            src="/images/lilac-detail.webp"
            alt="Lilac flowers detail"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
