# 🌐 Personal Portfolio – Sanika Patil

## 📌 About the Project

This is a modern, fully responsive **Personal Portfolio Website** built to showcase my skills, projects, and experience as a **Python Developer & Machine Learning Enthusiast**.

The portfolio includes multiple sections like About, Skills, Services, Projects, and Contact, with smooth navigation and a clean UI.

---

## 🚀 Features

* Responsive design (Mobile, Tablet, Laptop, Desktop)
* Modern UI with gradient and glassmorphism effects
* Interactive Hero section with floating elements
* Skills section with categorized tech stack
* Services section to showcase capabilities
* Projects section with GitHub integration (View Code button)
* Contact form with email functionality (Resend API)
* Smooth scrolling navigation
* Footer with social links (GitHub & LinkedIn)

---

## 🛠️ Tech Stack

* **Frontend:** Next.js, React, Tailwind CSS
* **Backend:** Next.js API Routes
* **Email Service:** Resend API
* **Deployment:** Vercel

---

## 📂 Project Structure

portfolio/
│── app/
│   ├── page.tsx          # Main portfolio page
│   ├── api/
│   │   └── send/
│   │       └── route.ts  # Email sending API
│
│── public/               # Images & assets
│── styles/               # Global styles (if any)
│── .env.local            # Environment variables
│── package.json

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

git clone https://github.com/your-username/your-portfolio.git
cd your-portfolio

---

### 2️⃣ Install Dependencies

npm install

---

### 3️⃣ Setup Environment Variables

Create a file:

.env.local

Add:

RESEND_API_KEY=your_api_key_here

---

### 4️⃣ Run Project

npm run dev

Open in browser:

http://localhost:3000

---

## 📧 Contact Form (Working)

* User enters name, email, and message
* Data is sent to /api/send
* Email is delivered using Resend API
* Success message shown on same page (no reload)

---

## 📌 Sections Overview

### 🏠 Home

* Introduction
* Quick highlights (CGPA, Projects, Skills)

### 👩‍💻 About

* Education
* Experience

### 🧠 Skills

* Languages
* Frameworks & Tools
* Machine Learning
* Expertise

### 💼 Services

* Frontend Development
* Data Analysis & ML Applications

### 📁 Projects

* 10 projects displayed in grid (3 per row)
* Each project has **View Code → GitHub**

### 📬 Contact

* Working contact form
* Sends email directly

---

## 🔗 Social Links

* GitHub: https://github.com/your-username
* LinkedIn: https://linkedin.com/in/your-profile

---

## 🎯 Future Improvements

* Add animations (Framer Motion)
* Add project filtering
* Add dark/light mode toggle
* Add blog section
* Improve accessibility

---

## 👩‍💻 Author

**Sanika Patil**
Python Developer | Machine Learning Enthusiast

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and share it!
