export default function Contact() {
  return (
    <footer className="bg-[#F2EDE4] py-20 px-8 md:px-24 border-t border-[#2F4F2F]/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-[#2F4F2F]">
        <div className="flex flex-col gap-6">
          <h2 className="text-4xl font-semibold tracking-tight">
            Lilac Template
          </h2>
          <div className="text-lg leading-relaxed">
            <p>123 Example Road</p>
            <p>Minneapolis, MN</p>
          </div>
          <div className="text-lg flex flex-col gap-1">
            <a
              href="mailto:email@example.com"
              className="underline hover:opacity-70 transition-opacity"
            >
              email@example.com
            </a>
            <a
              href="tel:5555555555"
              className="underline hover:opacity-70 transition-opacity"
            >
              (555) 555-5555
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-6 md:pl-12">
          <h3 className="text-3xl font-medium">Hours</h3>
          <div className="text-lg leading-relaxed">
            <p>Monday – Friday</p>
            <p>10am – 6pm</p>
          </div>
        </div>
        <div className="flex flex-col gap-6 md:items-end">
          <h3 className="text-3xl font-medium">Find</h3>
          <nav className="flex flex-col gap-2 text-lg md:items-end">
            <a
              href="/"
              className="underline hover:opacity-70 transition-opacity"
            >
              Home
            </a>
            <a
              href="/contact"
              className="underline hover:opacity-70 transition-opacity"
            >
              Contact
            </a>
            <a
              href="/blog"
              className="underline hover:opacity-70 transition-opacity"
            >
              Blog
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
