export default function Office() {
  return (
    <section className="bg-[#82864B] min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <div className="max-w-3xl">
        <h2 className="text-4xl md:text-4xl font-semibold text-white mb-8">
          Get started today.
        </h2>
        <p className="text-white text-lg md:text-1xl leading-relaxed mb-10 opacity-90">
          Ready to take the first step towards a happier, healthier you?{" "}
          <br className="hidden md:block" />
          Contact me to book your first session. I look forward to starting this
          therapeutic journey with you.
        </p>
        <div className="flex justify-center">
          <a
            href="#contact"
            className="border border-white text-white px-1 py-1 text-sm font-small tracking-widest hover:bg-white hover:text-[#82864B] transition-all duration-300"
          >
            GET IN TOUCH →
          </a>
        </div>
      </div>
    </section>
  );
}
