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
      <section className="relative overflow-hidden">
        
        {/* Background glow - top left */}
        <div className="absolute left-0 top-10 h-40 w-40 rounded-full bg-[#5c5c99]/30 blur-3xl sm:h-56 sm:w-56"></div>

        {/* Background glow - right side */}
        <div className="absolute right-0 top-32 h-48 w-48 rounded-full bg-[#ccccff]/20 blur-3xl sm:h-64 sm:w-64"></div>

        {/* Main hero content */}
        <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-center gap-12 px-6 py-12 sm:px-10 lg:flex-row lg:justify-between lg:px-16">
          
          {/* ===== LEFT TEXT CONTENT ===== */}
          <div className="max-w-2xl text-center lg:text-left">
            
            {/* Small badge */}
            <p className="mb-5 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#ccccff] shadow-md backdrop-blur-sm">
              Available for Work
            </p>

            {/* Main heading */}
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Designing Digital
              <br />
              Experiences with{" "}
              <span className="bg-gradient-to-r from-[#ccccff] via-white to-[#a3a3cc] bg-clip-text text-transparent">
                Creativity
              </span>
            </h1>

            {/* Subheading */}
            <h2 className="mt-5 text-lg font-semibold text-white/90 sm:text-xl md:text-2xl">
              Frontend Developer • Python Enthusiast • Problem Solver
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base md:text-lg">
              I build modern, elegant, and responsive websites with clean UI,
              smooth experience, and strong attention to detail across mobile,
              tablet, laptop, and desktop screens.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <button className="rounded-xl bg-[#5c5c99] px-6 py-3 font-semibold text-white shadow-lg shadow-[#5c5c99]/30 hover:opacity-90">
                View My Work
              </button>

              <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur-md hover:bg-white/10">
                Get In Touch
              </button>
            </div>
          </div>

          {/* ===== RIGHT PROFILE / CARD AREA ===== */}
          <div className="relative flex w-full max-w-md items-center justify-center lg:max-w-lg">
            
            {/* Main profile circle */}
            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white/70 shadow-2xl shadow-black/30 backdrop-blur-md sm:h-80 sm:w-80 md:h-96 md:w-96">
              <span className="text-lg sm:text-xl">Your Photo</span>
            </div>

            {/* Floating top card */}
            <div className="absolute left-0 top-4 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/80 shadow-xl backdrop-blur-md sm:left-2">
              UI / UX Focus
            </div>

            {/* Floating bottom card */}
            <div className="absolute bottom-6 right-0 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/80 shadow-xl backdrop-blur-md sm:right-2">
              Responsive Design
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}