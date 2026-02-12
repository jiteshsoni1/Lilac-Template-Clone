export default function Faq() {
  return (
    <section className="bg-[#F5F5F5] py-24">
      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        <div className="flex justify-center">
          <img
            src="/images/s4.webp"
            alt="FAQ"
            className="w-[420px] h-[590px] object-cover rounded-t-[220px]"
          />
        </div>
        <div>
          <h2 className="text-5xl font-medium text-green-900 mb-12">FAQs</h2>
          <div className="space-y-8 text-green-900">
            <div className="border-t border-green-900 pt-6 flex justify-between items-center text-2xl">
              <span>Do you take insurance?</span>
              <span className="text-3xl">+</span>
            </div>
            <div className="border-t border-green-900 pt-6 flex justify-between items-center text-2xl">
              <span>What are your rates?</span>
              <span className="text-3xl">+</span>
            </div>
            <div className="border-t border-green-900 border-b pt-6 pb-6 flex justify-between items-center text-2xl">
              <span>Do you have any openings?</span>
              <span className="text-3xl">+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
