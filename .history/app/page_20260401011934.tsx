"use client";

import Image from "next/image";
import { useState } from "react";

import { useState } from "react";
export default function Home() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus("Failed to send message.");
      }
    } catch (error) {
      setStatus("Something went wrong.");
    }
  };

  return (
    <main className="min-h-screen text-white">
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1120]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
          {/* Logo */}
          <div className="text-2xl font-bold tracking-wide text-[#8f7cff]">
            SV
          </div>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-8 text-base font-medium text-white/80 md:flex">
            <li className="cursor-pointer transition hover:text-[#8f7cff]">Home</li>
            <li>
            <a href="#about" className="cursor-pointer transition hover:text-[#8f7cff]">
            About
            </a>
            </li>
            <li>
            <a href="#skills" className="cursor-pointer transition hover:text-[#8f7cff]">
            Skills
            </a>
            </li>
            <li>
            <a href="#services" className="cursor-pointer transition hover:text-[#8f7cff]">
            Services
            </a>
            </li>
            <li>
            <a href="#projects" className="cursor-pointer transition hover:text-[#8f7cff]">
            Projects
            </a>
            </li>
            <li>
            <a href="#contact" className="cursor-pointer transition hover:text-[#8f7cff]">
            Contact
            </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white md:hidden">
            Menu
          </button>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        {/* Left blue glow */}
        <div className="absolute left-[-120px] top-[180px] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"></div>

        {/* Right purple glow */}
        <div className="absolute right-[-140px] top-[90px] h-[430px] w-[430px] rounded-full bg-[#8f7cff]/20 blur-3xl"></div>

        {/* Main hero container */}
        <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-16">
          
          {/* ===== LEFT CONTENT ===== */}
          <div className="max-w-2xl text-center lg:text-left">
            {/* Available badge */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/90 backdrop-blur-md">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>
              Available for Work
            </div>

            {/* Main heading */}
            <h1 className="text-4xl font-extrabold leading-none sm:text-5xl md:text-6xl lg:text-[5rem]">
              <span className="block text-white">Hi, I&apos;m</span>
              <span className="block pt-2 text-[#8f7cff]">Sanika Patil</span>
            </h1>

            {/* Subtitle */}
            <h2 className="mt-6 text-xl font-bold text-white sm:text-1xl md:text-2xl">
              Python Developer &amp; Machine Learning Enthusiast
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Building intelligent applications using Python and Machine Learning. 
              Passionate about developing data-driven solutions, creating efficient web applications, 
              and solving real-world problems with clean and scalable code.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">

            {/* View My Work → Projects */}
            <a
            href="#projects"
            className="inline-block rounded-xl bg-[#7c5cff] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-[#7c5cff]/30 transition hover:opacity-90"
            >
            View My Work ↓
            </a>

            {/* Get In Touch → Contact */}
            <a
            href="#contact"
            className="inline-block rounded-xl bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-md transition hover:bg-white/10"
            >
            Get In Touch
            </a>

            </div>
          </div>

          {/* ===== RIGHT SIDE IMAGE + FLOATING CARDS (DESKTOP) ===== */}
          <div className="relative ml-auto hidden h-[520px] w-full max-w-[620px] lg:block">
            
            {/* Main profile image circle */}
            <div className="absolute left-[160px] top-[140px] z-[1] flex h-[260px] w-[260px] items-center justify-center overflow-hidden rounded-full border-[5px] border-[#8f7cff] bg-[#1b1f3b] shadow-2xl">
              <img
                  src="/profile.jpg"
                  alt="Sanika Patil"
                   fill
                   className="object-cover"
                  />
            </div>

            {/* Top card - CGPA */}
            <div className="float-one absolute left-[170px] top-[35px] z-20 rounded-3xl border border-white/10 bg-[#18233f]/95 px-6 py-4 shadow-xl backdrop-blur-md">
              <p className="text-3xl font-bold text-white">8.85</p>
              <p className="mt-1 text-lg text-white/70">CGPA Score</p>
            </div>

            {/* Right card - Web Dev */}
            <div className="float-two absolute right-[-170px] top-[150px] z-20 rounded-3xl border border-white/10 bg-[#18233f]/95 px-6 py-4 text-center shadow-xl backdrop-blur-md">
              <p className="text-3xl text-white/90">&lt;/&gt;</p>
              <p className="mt-2 text-2xl font-bold text-white">Python Developer</p>
            </div>

            {/* Left bottom card - Fast Learner */}
            <div className="float-three absolute bottom-[180px] left-[-35px] z-20 rounded-3xl border border-white/10 bg-[#18233f]/95 px-6 py-4 text-center shadow-xl backdrop-blur-md">
              <p className="text-3xl text-white/90">⚡</p>
              <p className="mt-2 text-2xl font-bold text-white">Fast Learner</p>
            </div>

            {/* Right bottom card - Creative */}
            <div className="float-one absolute bottom-[75px] right-[-45px] z-20 rounded-3xl border border-white/10 bg-[#18233f]/95 px-6 py-4 text-center shadow-xl backdrop-blur-md">
              <p className="text-3xl text-white/90">✧</p>
              <p className="mt-2 text-2xl font-bold text-white">Creative</p>
            </div>

            {/* Bottom center card - Projects */}
            <div className="float-two absolute bottom-[-10px] left-[145px] z-20 rounded-3xl border border-white/10 bg-[#18233f]/95 px-8 py-4 text-center shadow-xl backdrop-blur-md">
              <p className="text-4xl font-bold text-white">8+</p>
              <p className="mt-1 text-lg text-white/70">Projects Built</p>
            </div>
          </div>

          {/* ===== MOBILE / TABLET IMAGE ===== */}
          <div className="relative mx-auto flex h-[340px] w-full max-w-md items-center justify-center lg:hidden">
            {/* Main mobile circle */}
            <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-[5px] border-[#8f7cff] bg-[#1b1f3b] shadow-2xl sm:h-72 sm:w-72">
              <span className="text-lg text-white/70">Your Photo</span>
            </div>

            {/* Mobile top card */}
            <div className="float-one absolute left-1/2 top-0 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#18233f]/95 px-4 py-3 text-center shadow-xl backdrop-blur-md">
              <p className="text-xl font-bold text-white">8.0</p>
              <p className="text-sm text-white/70">CGPA</p>
            </div>

            {/* Mobile left card */}
            <div className="float-two absolute left-0 top-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-[#18233f]/95 px-4 py-3 text-center shadow-xl backdrop-blur-md">
              <p className="text-lg text-white">⚡</p>
              <p className="text-sm font-semibold text-white">Fast Learner</p>
            </div>

            {/* Mobile right card */}
            <div className="float-three absolute right-0 top-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-[#18233f]/95 px-4 py-3 text-center shadow-xl backdrop-blur-md">
              <p className="text-lg text-white">&lt;/&gt;</p>
              <p className="text-sm font-semibold text-white">Web Dev</p>
            </div>

            {/* Mobile bottom card */}
            <div className="float-one absolute bottom-0 left-1/2 -translate-x-1/2 rounded-2xl border border-white/10 bg-[#18233f]/95 px-5 py-3 text-center shadow-xl backdrop-blur-md">
              <p className="text-2xl font-bold text-white">4+</p>
              <p className="text-sm text-white/70">Projects</p>
            </div>
          </div>
        </div>
      </section>



      {/* ===== ABOUT SECTION ===== */}
<section id="about" className="mx-auto max-w-6xl px-6 py-20 sm:px-10 lg:px-16">
  
  {/* Heading */}
  <div className="text-center">
    <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-white/80">
      Introduction
    </p>

    <h2 className="text-4xl font-bold sm:text-5xl">
      About <span className="text-[#8f7cff]">Me</span>
    </h2>

    <p className="mt-4 text-white/60">
      Get to know me better and what drives my passion for technology
    </p>
  </div>

  {/* Stats */}
  <div className="mt-12 grid gap-6 sm:grid-cols-3">
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6 text-center">
      <p className="text-3xl font-bold text-[#8f7cff]">8.85</p>
      <p className="text-white/70">CGPA</p>
    </div>

    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6 text-center">
      <p className="text-3xl font-bold text-[#8f7cff]">8+</p>
      <p className="text-white/70">Projects</p>
    </div>

    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6 text-center">
      <p className="text-3xl font-bold text-[#8f7cff]">Intern</p>
      <p className="text-white/70">Experience</p>
    </div>
  </div>

  {/* About text */}
  <div className="mt-10 rounded-2xl border border-white/10 bg-[#18233f]/80 p-8 text-white/80">
    <p>
      I am a dedicated <span className="text-[#8f7cff]">IT student</span> with a passion for Python Developer and machine learning. I am eager to secure my first professional opportunity where I can contribute my skills in building intuitive front-end experiences and data-driven applications.
    </p>

    <p className="mt-4">
      I am a quick learner committed to continuous growth and achieving new heights in the tech industry.
    </p>
  </div>

  {/* Education & Experience */}
<div className="mt-10 grid gap-6 lg:grid-cols-2">

  {/* Education Card */}
  <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6">
    <h3 className="text-xl font-bold text-white mb-4">📍 Education</h3>

    <p className="text-lg font-semibold">BscIT, Information Technology</p>
    <p className="text-white/70">Mumbai University</p>
    <p className="text-white/60">2025</p>

    <div className="mt-4 inline-block rounded-full border border-white/10 px-4 py-1 text-sm text-white/80">
      🎓 8.85 CGPA
    </div>
  </div>

  {/* Experience Card */}
  <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6">
    <h3 className="text-xl font-bold text-white mb-4">➕ Experience</h3>

    <p className="text-lg font-semibold">Python Programming Intern</p>
    <p className="text-white/70">Motion Cut</p>

    <p className="mt-3 text-white/60">
      Gained hands-on experience in Python development, data analysis, and working with real-world programming challenges.
    </p>
  </div>

</div>
</section>

{/* ===== SKILLS SECTION ===== */}
<section id="skills" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">
  {/* Section Heading */}
  <div className="text-center">
    <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-white/80">
      Tech Stack
    </p>

    <h2 className="text-4xl font-bold sm:text-5xl">
      My <span className="text-[#8f7cff]">Skills</span>
    </h2>

    <p className="mt-4 text-white/60">
      Technologies and tools I use to bring ideas to life
    </p>
  </div>

  {/* Skills Cards */}
  <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
    
    {/* Languages */}
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6">
      <h3 className="mb-5 text-2xl font-bold text-white">{"< >"} Languages</h3>

      <div className="flex flex-wrap gap-3">
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Python</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">SQL</span> 
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">HTML</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">CSS</span>
        {/*<span className="rounded-full border border-white/10 px-4 py-2 text-white/80">TypeScript</span> */}
      </div>
    </div>

    {/* Frameworks & Tools */}
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6">
      <h3 className="mb-5 text-2xl font-bold text-white">Frameworks &amp; Tools</h3>

      <div className="flex flex-wrap gap-3">
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">React</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Tailwind CSS</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Git</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Vite</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">FastAPI</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Flask</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Django</span>
      </div>
    </div>

    {/* Machine Learning */}
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6">
      <h3 className="mb-5 text-2xl font-bold text-white">Machine Learning</h3>

      <div className="flex flex-wrap gap-3">
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Scikit-learn</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Pandas</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">NumPy</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">TF-IDF</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Logistic Regression</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Data Preprocessing</span>
      </div>
    </div>

    {/* Expertise */}
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-6">
      <h3 className="mb-5 text-2xl font-bold text-white">Expertise</h3>

      <div className="flex flex-wrap gap-3">
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Python Development</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Data Analysis</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Machine Learning</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Web Development</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Front-End Design</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">Responsive Design</span>
        <span className="rounded-full border border-white/10 px-4 py-2 text-white/80">UI/UX</span>
      </div>
    </div>
  </div>
</section>


{/* ===== SERVICES SECTION ===== */}
<section id="services" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">

  {/* Heading */}
  <div className="text-center">
    <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-white/80">
      Services
    </p>

    <h2 className="text-4xl font-bold sm:text-5xl">
      My <span className="text-[#8f7cff]">Services</span>
    </h2>

    <p className="mt-4 text-white/60">
      What I can do for you and your business
    </p>
  </div>

  {/* Cards */}
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

    {/* Frontend card 1*/}
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-8">
      <h3 className="text-2xl font-bold text-white mb-4">
        💻 Front-End Development
      </h3>

      <p className="text-white/60 mb-6">
        Crafting responsive, user-friendly, and visually appealing websites and web applications.
      </p>

      <ul className="space-y-2 text-white/80">
        <li>✔ React Applications</li>
        <li>✔ Responsive Design</li>
        <li>✔ Modern UI/UX</li>
        <li>✔ Performance Optimization</li>
      </ul>
    </div>

    {/* Data card 2*/}
    <div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-8">
      <h3 className="text-2xl font-bold text-white mb-4">
        📊 Data Analysis Applications
      </h3>

      <p className="text-white/60 mb-6">
        Developing applications using Python and ML to analyze data and generate insights.
      </p>

      <ul className="space-y-2 text-white/80">
        <li>✔ Python Development</li>
        <li>✔ Machine Learning</li>
        <li>✔ Data Visualization</li>
        <li>✔ Predictive Analytics</li>
      </ul>
    </div>


    {/* Card 3 */}
<div className="rounded-2xl border border-white/10 bg-[#18233f] p-8">
  <h3 className="text-2xl font-bold text-white mb-4">
    🔗 API Development
  </h3>

  <p className="text-white/60 mb-6">
        Building fast and scalable backend APIs using FastAPI to handle data, logic, and seamless frontend integration..
  </p>

  <ul className="space-y-2 text-white/80">
    <li>✔ FastAPI Development</li>
    <li>✔ REST API Integration</li>
    <li>✔ Backend Logic</li>
  </ul>
</div>

{/* Card 4 */}
<div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-8">
  <h3 className="text-2xl font-bold text-white mb-4">
    🗄️ Database Management
  </h3>

  <p className="text-white/60 mb-6">
        Designing and managing databases to efficiently store, retrieve, and handle structured data for applications.
      </p>

  <ul className="space-y-2 text-white/80">
    <li>✔ PostgreSQL / MySQL</li>
    <li>✔ CRUD Operations</li>
    <li>✔ Data Storage</li>
  </ul>
</div>

{/* Card 5 */}
<div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-8">
  <h3 className="text-2xl font-bold text-white mb-4">
    🤖 Machine Learning Solutions
  </h3>

  <p className="text-white/60 mb-6">
        Creating intelligent systems using machine learning models to make predictions and solve real-world problems..
      </p>

  <ul className="space-y-2 text-white/80">
    <li>✔ Model Building</li>
    <li>✔ NLP</li>
    <li>✔ Prediction System</li>
  </ul>
</div>

{/* Card 6 */}
<div className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-8">
  <h3 className="text-2xl font-bold text-white mb-4">
    ⚙️ Python Automation
  </h3>

  <p className="text-white/60 mb-6">
        Automating repetitive tasks using Python scripts to improve efficiency, reduce manual work, and save time..
      </p>

  <ul className="space-y-2 text-white/80">
    <li>✔ Automation Scripts</li>
    <li>✔ File Handling</li>
    <li>✔ Task Automation</li>
  </ul>
</div>

  </div>
</section>

{/* ===== PROJECTS SECTION ===== */}
<section id="projects" className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-16">

  {/* Heading */}
  <div className="text-center">
    <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm text-white/80">
      Projects
    </p>

    <h2 className="text-4xl font-bold sm:text-5xl">
      Featured <span className="text-[#8f7cff]">Projects</span>
    </h2>

    <p className="mt-4 text-white/60">
      Check out my recent work and creative solutions
    </p>
  </div>

  {/* Projects Data */}
  {(() => {
    const projects = [
      { title: "FurSaver", link: "https://github.com/Sanika12-art/FurSaver" },
      { title: "Fake News Detection", link: "https://github.com/Sanika12-art/Sprint1" },
      { title: "CSV Explorer", link: "https://github.com/Sanika12-art/csv-explorer-web-app" },
      { title: "Resume Analyzer", link: "https://github.com/Sanika12-art/smart-resume-analyzer" },
      { title: "Portfolio Website", link: "#" },
      { title: "FileFlow Manager", link: "https://github.com/Sanika12-art/FileFlow-File-Manager-Web-Application" },
      { title: "AutoFlow Automation", link: "https://github.com/Sanika12-art/autoflow-python-automation" },
      { title: "Cat Dog Classifier", link: "https://github.com/Sanika12-art/Cat-Dog_image_classification" },
      { title: "Job Market Analyzer", link: "#" },
      { title: "Customer Churn Dashboard", link: "https://github.com/Sanika12-art/Customer_Churn_Dashboard" },
    ];

    return (
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div
            key={i}
            className="rounded-2xl border border-white/10 bg-[#18233f]/80 p-5 hover:scale-105 transition"
          >

            {/* Image Placeholder */}
            <div className="h-32 rounded-xl bg-[#0f172a] flex items-center justify-center text-2xl font-bold text-[#8f7cff]">
              {project.title[0]}
            </div>

            {/* Title */}
            <h3 className="mt-4 text-lg font-semibold text-white">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mt-2 text-sm text-white/60">
              Short description about the project.
            </p>

            {/* Tech */}
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="border border-white/10 px-3 py-1 rounded-full">HTML</span>
              <span className="border border-white/10 px-3 py-1 rounded-full">CSS</span>
              <span className="border border-white/10 px-3 py-1 rounded-full">JS</span>
            </div>

            {/* View Code Button */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 w-full text-center rounded-lg border border-white/10 py-2 text-sm hover:bg-[#8f7cff]/20 transition"
            >
              View Code
            </a>

          </div>
        ))}
      </div>
    );
  })()}

</section>



{/* ===== CONTACT SECTION ===== */}
<section id="contact" className="mx-auto max-w-5xl px-6 py-20 sm:px-10 lg:px-16">
  {/* Heading */}
  <div className="text-center">
    <h2 className="text-4xl font-bold sm:text-5xl">
      Let&apos;s <span className="text-[#8f7cff]">Connect</span>
    </h2>

    <p className="mx-auto mt-4 max-w-3xl text-white/60">
      I&apos;m actively seeking opportunities to contribute and grow. Feel free to
      reach out for collaborations, freelance work, or just to say hello!
    </p>
  </div>

  {/* Contact Form Box */}
  <div className="mt-12 rounded-2xl border border-white/10 bg-[#18233f]/80 p-6 shadow-xl sm:p-8">
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-white/90">
          Name
        </label>
        <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Your name"
        className="w-full rounded-xl border border-white/10 bg-[#1d2942] px-4 py-4 text-white outline-none placeholder:text-white/40 focus:border-[#8f7cff]"
        />
      </div>

      {/* Email */}
      <div>
        <label className="mb-2 block text-sm font-medium text-white/90">
          Email
        </label>
        <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="your.email@example.com"
        className="w-full rounded-xl border border-white/10 bg-[#1d2942] px-4 py-4 text-white outline-none placeholder:text-white/40 focus:border-[#8f7cff]"
        />
      </div>

      {/* Message */}
      <div>
        <label className="mb-2 block text-sm font-medium text-white/90">
          Message
        </label>
        <textarea
        name="message"
        rows={5}
        value={formData.message}
        onChange={handleChange}
        placeholder="Tell me about your project or opportunity..."
        className="w-full rounded-xl border border-white/10 bg-[#1d2942] px-4 py-4 text-white outline-none placeholder:text-white/40 focus:border-[#8f7cff]"
        ></textarea>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full rounded-xl bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] px-6 py-4 text-lg font-semibold text-white transition hover:opacity-90"
      >
        Send Message
      </button>

      {status && (
       <p className="text-center text-sm text-white/80">
       {status}
       </p>
       )}

    </form>
  </div>
</section>


{/* ===== FOOTER ===== */}
<footer className="mt-10 border-t border-white/10 py-8 text-center">

  {/* Icons */}
  <div className="mb-4 flex justify-center gap-6 text-xl text-white/70">

    {/* GitHub */}
    <a
      href="https://github.com/Sanika12-art"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-[#8f7cff] transition"
    >
      🐙
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="hover:text-[#8f7cff] transition"
    >
      💼
    </a>

  </div>

  {/* Copyright */}
  <p className="text-sm text-white/50">
    © 2026 Sanika Patil.
  </p>

</footer>

    </main>
  );
}