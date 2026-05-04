# URL Shortener (Node.js SSR)

A scalable URL shortening service built using Node.js and Express with Server-Side Rendering (SSR).  
This project demonstrates clean backend architecture using **MVC Architecture**, **Service Layer Pattern**, and **SSR with EJS**.

---

## 🚀 Features

- 🔗 Generate short URLs from long links
- ⚡ Server-Side Rendering (EJS) for fast page load
- 📋 Clean layered architecture (MVC + Service Layer) 
- 📊 Basic analytics (click tracking)
- 🧩 Modular and scalable folder structure
- 🌐 Environment-based configuration

---

## 🛠️ Technologies Used

- **Runtime:** Node.js
- **Framework:** Express.js
- **Template Engine:** EJS
- **Database:** MongoDB (via Mongoose)
- **Environment Management:** Dotenv

---

## ⚙️ Setup & Installation

1. **Clone the repo:**
   ```bash
   git clone https://github.com/rahulkumarmahato-code/url-shortener.git
   cd url-shortener
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file in the root directory (see `.env.example`):
   ```env
   PORT=3000
   BASE_URL=http://localhost:3000
   MONGO_URI=mongodb://127.0.0.1:27017/short-url
   NODE_ENV=development
   ```

4. **Run the app:**
   ```bash
   # Development 
   npm run dev

   # Production
   npm start
   ```

---

## 📡 API Endpoints

- `GET  /`              : Renders the home page.
- `POST /url`           : Generates a new short URL.
- `GET  /url/:shortId`  : Redirects to the original destination URL.
- `GET  /url/analytics/:shortId` : Returns click counts and visit timestamps.

---

## ⭐ Highlights & Key Concepts

- Built using **Layered Architecture** (Route → Controller → Service → Model) with **MVC pattern**  
- Implemented **Service Layer Pattern** for clean separation of concerns  
- Used **SSR with EJS** for faster initial load  
- Designed **RESTful APIs** with a modular and scalable backend structure  

---

## 🚀 Future Enhancements
- 🔐 JWT-based authentication and user-specific dashboards
- 🎯 Custom alias support
- ⏳ Expiring links
- 📈 Advanced analytics dashboard
- 🚀 Redis caching & rate limiting

## 👨‍💻 Author

Rahul Kumar Mahato
