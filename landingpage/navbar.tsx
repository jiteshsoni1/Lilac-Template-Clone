export default function Navbar() {
  return (
    <header className=" bg-[#F5F3EF]">
      <div className="mx-auto font-bold max-w-8xl px-9 py-5 flex items-center justify-between">
        <span className="text-xl text-black font-large tracking-wide">
          <a href="/" className="hover:opacity-70 ">
            Lilac Template{" "}
          </a>
        </span>
        <nav className="hidden md:flex items-center gap-8 text-sm text-black">
          <a href="#blog" className="hover:opacity-70">
            Blog
          </a>
          <a href="#contact" className="hover:opacity-70">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
