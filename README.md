Sofrik Services – Project Management MERN Web App
📌 About the Project

Sofrik Services is a full-stack project management web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js).
The application allows users to register, login, and manage projects efficiently.
It also includes JWT-based authentication for both users and admins.

🚀 Features

User registration & login with JWT authentication

Secure role-based access (Admin & User)

Project creation, updating, and management

Profile management

Responsive UI built with React

Backend API using Express & MongoDB

🖼 Screenshots
🔑 Login Page

📊 Dashboard

👥 User Page

👤 Profile Page

⚙️ Installation & Setup

Clone the repository:

git clone https://github.com/surjeetkumar8006/Sofrik-Services.git
cd Sofrik-Services

1️⃣ Install server dependencies
cd server
npm install

2️⃣ Install client dependencies
cd ../client
npm install

3️⃣ Run the app

Start the server:

cd ../server
npm run dev


Start the client:

cd ../client
npm run dev

📂 Tech Stack

Frontend: React.js, Tailwind CSS / CSS

Backend: Node.js, Express.js

Database: MongoDB (Mongoose ODM)

Authentication: JWT (JSON Web Tokens)

📜 Scripts

Add "type": "module" in package.json for ES Modules.

Example package.json:

{
  "name": "sofrik-services",
  "version": "1.0.0",
  "main": "app.js",
  "type": "module",
  "scripts": {
    "dev": "nodemon app.js"
  },
  "devDependencies": {
    "nodemon": "^2.0.15"
  },
  "dependencies": {
    "express": "^4.17.3",
    "mongoose": "^7.0.0",
    "config": "^3.3.6",
    "jsonwebtoken": "^9.0.0"
  }
}

<<<<<<< HEAD
```
=======
🔗 Links

GitHub Repo: Sofrik Services

Author: Surjeet Kumar
>>>>>>> 3d2bc58 (compelete)
