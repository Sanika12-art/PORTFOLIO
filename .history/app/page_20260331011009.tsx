export default function Home() {
  return (
    <main className="min-h-screen text-white">
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1120]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
          {/* Logo */}
          <div className="text-2xl font-bold tracking-wide text-[#8f7cff]">
            SK
          </div>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-8 text-base font-medium text-white/80 md:flex">
            <li className="cursor-pointer transition hover:text-[#8f7cff]">Home</li>
            <li className="cursor-pointer transition hover:text-[#8f7cff]">About</li>
            <li className="cursor-pointer transition hover:text-[#8f7cff]">Skills</li>
            <li className="cursor-pointer transition hover:text-[#8f7cff]">Services</li>
            <li className="cursor-pointer transition hover:text-[#8f7cff]">Projects</li>
            <li className="cursor-pointer transition hover:text-[#8f7cff]">Contact</li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white md:hidden">
            Menu
          </button>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        {/* Left side soft glow */}
        <div className="absolute left-[-80px] top-[140px] h-72 w-72 rounded-full bg-[#1d4ed8]/20 blur-3xl"></div>

        {/* Right side purple glow */}
        <div className="absolute right-[-100px] top-[80px] h-96 w-96 rounded-full bg-[#7c3aed]/20 blur-3xl"></div>

        {/* Main container */}
        <div className="mx-auto grid min-h-[calc(100vh-85px)] max-w-7xl items-center gap-16 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:px-16">
          
          {/* ===== LEFT CONTENT ===== */}
          <div className="text-center lg:text-left">
            {/* Work badge */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/90 backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>
              Available for Work
            </div>

            {/* Main heading */}
            <h1 className="text-5xl font-extrabold leading-none sm:text-6xl md:text-7xl">
              <span className="block text-white">Hi, I&apos;m</span>
              <span className="block pt-2 text-[#8f7cff]">Shubham Kumar</span>
            </h1>

            {/* Title */}
            <h2 className="mt-6 text-xl font-bold text-white sm:text-2xl md:text-3xl">
              Front-End Developer &amp; Machine Learning Enthusiast
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Building digital experiences with code and data. Computer Science
              student passionate about creating intuitive web applications and
              solving real-world problems.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
              <button className="rounded-xl bg-[#7c5cff] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-[#7c5cff]/30 transition hover:opacity-90">
                View My Work ↓
              </button>

              <button className="rounded-xl bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md transition hover:bg-white/10">
                Get In Touch
              </button>
            </div>
          </div>

          {/* ===== RIGHT IMAGE + FLOATING CARDS ===== */}
          <div className="relative mx-auto flex h-[520px] w-full max-w-[560px] items-center justify-center">
            
            {/* Main image circle */}
            <div className="relative z-10 flex h-72 w-72 items-center justify-center overflow-hidden rounded-full border-[5px] border-[#8f7cff] bg-[#1b1f3b] shadow-2xl sm:h-80 sm:w-80 md:h-[320px] md:w-[320px]">
              <span className="text-lg text-white/70">Your Photo</span>
            </div>

            {/* Top Left Card */}
            <div className="absolute left-4 top-10 rounded-3xl border border-white/10 bg-[#18233f]/90 px-6 py-5 shadow-xl backdrop-blur-md">
              <p className="text-3xl font-bold text-white">8.0</p>
              <p className="mt-1 text-lg text-white/70">CGPA Score</p>
            </div>

            {/* Top Right Card */}
            <div className="absolute right-4 top-24 rounded-3xl border border-white/10 bg-[#18233f]/90 px-8 py-6 text-center shadow-xl backdrop-blur-md">
              <p className="text-3xl text-white/90">&lt;/&gt;</p>
              <p className="mt-2 text-2xl font-bold text-white">Web Dev</p>
            </div>

            {/* Bottom Left Card */}
            <div className="absolute bottom-28 left-0 rounded-3xl border border-white/10 bg-[#18233f]/90 px-8 py-6 text-center shadow-xl backdrop-blur-md">
              <p className="text-3xl text-white/90">⚡</p>
              <p className="mt-2 text-2xl font-bold text-white">Fast Learner</p>
            </div>

            {/* Bottom Right Card */}
            <div className="absolute bottom-20 right-0 rounded-3xl border border-white/10 bg-[#18233f]/90 px-8 py-6 text-center shadow-xl backdrop-blur-md">
              <p className="text-3xl text-white/90">✧</p>
              <p className="mt-2 text-2xl font-bold text-white">Creative</p>
            </div>

            {/* Bottom Center Card */}
            <div className="absolute bottom-0 right-24 rounded-3xl border border-white/10 bg-[#18233f]/90 px-10 py-5 text-center shadow-xl backdrop-blur-md">
              <p className="text-4xl font-bold text-white">4+</p>
              <p className="mt-1 text-lg text-white/70">Projects Built</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}