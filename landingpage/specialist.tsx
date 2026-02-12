import Image from "next/image";

export default function Specialties() {
  return (
    <section className="bg-[#F5F2ED] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-center text-black mb-16 opacity-100">
          My Specialties
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div className="border border-[#2F4F2F] p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-medium text-[#2F4F2F]">
                Self-Esteem
              </h3>
              <p className="mt-4 text-sm text-[#2F4F2F]">
                Building a strong sense of self-worth is key to living a
                fulfilled life. Let's work together to bolster your self-esteem.
              </p>
            </div>
            <div className="relative mt-12 w-64 h-64 mx-auto rounded-full overflow-hidden">
              <Image
                src="/images/s1.webp"
                alt="Self Esteem"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="border border-[#2F4F2F] p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-medium text-[#2F4F2F]">
                Relationships
              </h3>
              <p className="mt-4 text-sm text-[#2F4F2F]">
                Navigating relationships can be complex. I'm here to guide you
                through these complexities to help you form healthier
                connections.
              </p>
            </div>
            <div className="relative mt-12 w-64 h-64 mx-auto rounded-full overflow-hidden">
              <Image
                src="/images/s2.webp"
                alt="Relationships"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <div className="border border-[#2F4F2F] p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-medium text-[#2F4F2F]">Burnout</h3>
              <p className="mt-4 text-sm text-[#2F4F2F]">
                Feeling overwhelmed by your career is more common than you
                think. Together, we'll identify strategies to manage and prevent
                burnout.
              </p>
            </div>
            <div className="relative mt-12 w-64 h-64 mx-auto rounded-full overflow-hidden">
              <Image
                src="/images/s3.webp"
                alt="Burnout"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
