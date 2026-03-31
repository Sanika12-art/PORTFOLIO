export default function Home() {
  return (
    <main className="min-h-screen">
      
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1120]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-16">
          
          {/* Logo */}
          <div className="text-2xl font-bold tracking-wide text-[#ccccff]">
            SP
          </div>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
            <li className="cursor-pointer hover:text-[#ccccff]">Home</li>
            <li className="cursor-pointer hover:text-[#ccccff]">About</li>
            <li className="cursor-pointer hover:text-[#ccccff]">Skills</li>
            <li className="cursor-pointer hover:text-[#ccccff]">Projects</li>
            <li className="cursor-pointer hover:text-[#ccccff]">Contact</li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white md:hidden">
            Menu
          </button>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-center gap-10 px-6 py-10 sm:px-10 lg:flex-row lg:justify-between lg:px-16">
        
        {/* LEFT SIDE TEXT */}
        <div className="max-w-2xl text-center lg:text-left">
          
          {/* Badge */}
          <p className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#ccccff]">
            Available for Work
          </p>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="text-[#a3a3cc]">Your Name</span>
          </h1>

          {/* Subheading */}
          <h2 className="mt-4 text-lg font-semibold text-white/90 sm:text-xl md:text-2xl">
            Front-End Developer & Machine Learning Enthusiast
          </h2>

          {/* Description */}
          <p className="mt-6 text-sm leading-7 text-white/70 sm:text-base md:text-lg">
            Building digital experiences with code and data. I create modern,
            clean, and user-friendly applications with a focus on design,
            performance, and real-world problem solving.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <button className="rounded-xl bg-[#5c5c99] px-6 py-3 font-semibold text-white hover:opacity-90">
              View My Work
            </button>

            <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white hover:bg-white/10">
              Get In Touch
            </button>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="flex w-full max-w-md items-center justify-center lg:max-w-lg">
          
          {/* Profile Circle */}
          <div className="flex h-72 w-72 items-center justify-center rounded-full border-4 border-[#5c5c99] bg-white/10 text-white/70 shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96">
            Your Photo
          </div>
        </div>
      </section>
    </main>
  );
}