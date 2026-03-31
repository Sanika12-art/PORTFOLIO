export default function Home() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-10 lg:flex-row lg:justify-between">
        
        <div className="max-w-2xl text-center lg:text-left">
          <p className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#ccccff]">
            Available for Work
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&apos;m{" "}
            <span className="text-[#a3a3cc]">Your Name</span>
          </h1>

          <h2 className="mt-4 text-lg font-semibold text-white/90 sm:text-xl md:text-2xl">
            Front-End Developer & Machine Learning Enthusiast
          </h2>

          <p className="mt-6 text-sm leading-7 text-white/70 sm:text-base md:text-lg">
            Building digital experiences with code and data. I create modern,
            clean, and user-friendly applications with a focus on design,
            performance, and real-world problem solving.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <button className="rounded-xl bg-[#5c5c99] px-6 py-3 font-semibold text-white transition hover:opacity-90">
              View My Work
            </button>
            <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
              Get In Touch
            </button>
          </div>
        </div>

        <div className="flex w-full max-w-md items-center justify-center lg:max-w-lg">
          <div className="flex h-72 w-72 items-center justify-center rounded-full border-4 border-[#5c5c99] bg-white/10 text-center text-white/70 shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96">
            Your Photo
          </div>
        </div>
      </section>
    </main>
  );
}