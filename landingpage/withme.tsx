import Image from "next/image";

export default function Withme() {
  return (
    <section className="flex min-h-screen">
      <div className="relative w-1/2">
        <Image
          src="/images/4.webp"
          alt="Therapy session"
          fill
          className="object-cover"
        />
      </div>
      <div className="w-1/2 bg-[#E6E6FA] flex items-center">
        <div className="max-w-xl mx-auto px-12 text-neutral-900">
          <h1 className="text-5xl font-semibold leading-tight text-[#2F4F2F]">
            You don’t have to do this <br /> all alone.
          </h1>
          <p className="mt-8 text-lg">
            If you are facing any of these, there’s hope:
          </p>
          <ul className="mt-6 space-y-4 text-lg list-disc pl-6">
            <li>Persistent feelings of sadness or hopelessness</li>
            <li>Trouble focusing or making decisions</li>
            <li>Difficulty maintaining relationships</li>
            <li>Feeling constantly exhausted or unmotivated</li>
            <li>A pervasive sense of being overwhelmed</li>
          </ul>
          <p className="mt-10 text-lg">
            With empathy and guidance, we'll work together to navigate the
            challenges life throws your way.
          </p>
          <div className="mt-16 border-t border-neutral-400 pt-6 text-center">
            <a
              href="#contact"
              className="text-sm font-medium tracking-wide hover:opacity-70 hover:bg-[#4F6D63] hover:scale-[1.02]"
            >
              WORK WITH ME →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
