🚀 CommunityHub - Full-Stack Discussion Forum & Real-Time Chat

CommunityHub is a modern, industry-level platform built with the MERN stack and Socket.IO. It combines the persistent, threaded nature of a discussion forum with the instant engagement of real-time chat, providing a centralized hub for developers, students, and communities to connect.

## ✨ Key Features
* **Secure Authentication:** JWT-based user registration and login with encrypted passwords (bcrypt).
* **Role-Based Access Control (RBAC):** Dedicated Admin panel for user management and content moderation.
* **Real-Time Live Chat:** Instant messaging across multiple channels (`#general`, `#mern-help`, etc.) using Socket.IO.
* **Live Presence Indicator:** See who is currently online in real-time.
* **Discussion Forums:** Create, read, and delete detailed forum posts with categories and tags.
* **Interactive Comment System:** Engage with community posts through threaded replies.
* **Premium UI/UX:** Built with Tailwind CSS, featuring glassmorphism, vibrant mesh gradients, and fully responsive design.

## 🛠️ Tech Stack
* **Frontend:** React.js, Vite, Tailwind CSS, React Router, Lucide Icons, Axios.
* **Backend:** Node.js, Express.js, JWT, Bcrypt.js.
* **Database:** MongoDB & Mongoose.
* **Real-Time Communication:** Socket.IO.

## ⚙️ Local Setup & Installation

**1. Clone the repository:**
`git clone https://github.com/your-username/CommunityHub.git`
`cd CommunityHub`

**2. Setup Environment Variables:**
Create a `.env` file in the `server` directory and add:
`PORT=5000`
`MONGO_URI=your_mongodb_connection_string`
`JWT_SECRET=your_jwt_secret_key`

**3. Run the Backend Server:**
`cd server`
`npm install`
`npm run dev`

**4. Run the Frontend Client:**
`cd client`
`npm install`
`npm run dev`

## 📸 Screenshots
![alt text](images/create_account.png)
![alt text](images/Create_Discusion_Page.png)
![
](images/Dashboard.png)
![alt text](images/Discusion_Comments.png)
![alt text](images/Loig_in_page.png)
![alt text](images/Profile_Page.png)
![alt text](images/Real_Time_Chart.png)

## 🎯 Learning Outcomes
Developed a deep understanding of RESTful APIs, real-time bidirectional communication, state management in React, robust database schema design in MongoDB, and modern UI implementation using Tailwind CSS.