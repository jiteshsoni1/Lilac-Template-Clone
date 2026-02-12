export default function About() {
  return (
    <section className="bg-[#E5E1D8] py-22 px-5 flex flex-col items-center">
      <h2 className="text-4xl md:text-4xl font-semibold text-[#2F4F2F] mb-12 text-center">
        My Professional Background
      </h2>
      <div className="w-full max-w-2xl border-t border-[#2F4F2F]">
        <div className="border-b border-[#2F4F2F]">
          <button className="w-full py-2 flex justify-between items-center text-left group">
            <span className="text-2xl font-medium text-[#2F4F2F] group-hover:opacity-70 transition-opacity">
              Education
            </span>
            <span className="text-2xl font-light text-[#2F4F2F]">+</span>
          </button>
        </div>
        <div className="border-b border-[#2F4F2F]">
          <button className="w-full py-2 flex justify-between items-center text-left group">
            <span className="text-2xl font-medium text-[#2F4F2F] group-hover:opacity-70 transition-opacity">
              Licensure
            </span>
            <span className="text-2xl font-light text-[#2F4F2F]">+</span>
          </button>
        </div>
        <div className="border-b border-[#2F4F2F]">
          <button className="w-full py-2 flex justify-between items-center text-left group">
            <span className="text-2xl font-medium text-[#2F4F2F] group-hover:opacity-70 transition-opacity">
              Certifications
            </span>
            <span className="text-2xl font-light text-[#2F4F2F]">+</span>
          </button>
        </div>
      </div>
    </section>
  );
}
