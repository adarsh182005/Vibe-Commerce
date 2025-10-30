🛒 Vibe Commerce

A simple Full Stack E-Commerce Cart Application built for the Vibe Commerce Internship Assignment.
It demonstrates core e-commerce functionalities like product listing, cart management, and mock checkout using the MERN stack.

🔧 Tech Stack
Layer	Technology Used
Frontend	React.js (Vite), Tailwind CSS
Backend	Node.js, Express.js
Database	MongoDB Atlas
Other Tools	Axios, CORS, dotenv
⚙️ Setup Instructions
1️⃣ Clone the repository
git clone https://github.com/adarsh182005/Vibe-Commerce.git
cd Vibe-Commerce

2️⃣ Install dependencies

Backend

cd server
npm install


Frontend

cd ../client
npm install

3️⃣ Setup environment variables

Create a .env file inside the server folder:

MONGO_URI=your_mongodb_connection_string
PORT=5000

4️⃣ Run the project

Start Backend

cd server
npm start


Start Frontend

cd ../client
npm run dev


The app will be available at 👉 http://localhost:5173

🧩 Project Structure
Vibe-Commerce/
├── client/       # Frontend (React + Tailwind)
│   ├── src/
│   ├── public/
│   └── package.json
├── server/       # Backend (Express + MongoDB)
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
└── README.md

🌟 Features

Product Listing with Name, Price, and Image

Add to Cart / Remove from Cart

Dynamic Cart Total Calculation

Mock Checkout Button

Responsive UI (Tailwind CSS)

MongoDB Integration

📸 Preview

(You can replace the image link above later with your actual screenshot.)

👨‍💻 Author

Adarsh Nalawade
📧 adarshnalawadejob@gmail.com

🔗 GitHub Profile

✅ Submission Info

This project was built as part of the Full Stack Developer Internship Assignment for Vibe Commerce, demonstrating understanding of:

React + Node.js Integration

MongoDB CRUD Operations

State Management & UI Design
