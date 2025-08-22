📝 Blogging Platform — Full-Stack Application

A full-stack blogging platform built using React (frontend), Django REST Framework (backend), and MongoDB Atlas (database).
Users can register, log in, create blogs, like, comment, and manage their profiles.

🚀 Features
Frontend (React)

Responsive & modern React UI

User authentication with JWT

Create, edit, and delete blogs

Like and comment functionality

Profile management

Axios integration with the backend

Backend (Django + DRF)

RESTful API design

JWT-based authentication

Blog CRUD operations

Like and comment APIs

MongoDB Atlas integration

Optimized for scalability

🛠 Tech Stack
Frontend

React.js

React Router

Axios

Tailwind CSS / Material UI

Backend

Django

Django REST Framework

MongoDB (Atlas)

djangorestframework-simplejwt

djongo

Others

Postman for API testing

JWT for authentication

Cloudinary (optional) for image storage

📂 Project Structure
blogging-app/
│── frontend/               # React app (UI)
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page-level components
│   │   ├── context/        # Auth & state management
│   │   ├── services/       # Axios API calls
│   │   ├── App.js          # Main app file
│   │   └── index.js        # Entry point
│   ├── package.json
│   └── ...
│
│── backend/                # Django app (API)
│   ├── blogbackend/
│   ├── blogs/              # Blog CRUD APIs
│   ├── users/              # Auth APIs
│   ├── manage.py
│   └── requirements.txt
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/blogging-app.git
cd blogging-app

2️⃣ Backend Setup (Django)
cd backend
python -m venv venv
source venv/bin/activate   # Linux / Mac
venv\Scripts\activate      # Windows

pip install -r requirements.txt

Configure Environment Variables

Create a .env file inside backend/blogbackend/:

SECRET_KEY=your_secret_key
DEBUG=True
MONGO_DB_NAME=blogdb
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/blogdb

Run Database Migrations
python manage.py makemigrations
python manage.py migrate

Create Superuser
python manage.py createsuperuser

Start Backend Server
python manage.py runserver


Backend is live at: http://127.0.0.1:8000/

3️⃣ Frontend Setup (React)
cd frontend
npm install

Setup Environment Variables

Create a .env file in frontend/:

REACT_APP_API_URL=http://127.0.0.1:8000

Start React Server
npm start


Frontend is live at: http://localhost:3000/

📌 API Endpoints
Authentication APIs
Method	Endpoint	Description
POST	/api/auth/register/	Register user
POST	/api/auth/login/	Login user & get JWT
GET	/api/auth/me/	Get user profile
Blog APIs
Method	Endpoint	Description
GET	/api/blogs/	Get all blogs
POST	/api/blogs/	Create blog
GET	/api/blogs/:id/	Get single blog
PUT	/api/blogs/:id/	Update blog
DELETE	/api/blogs/:id/	Delete blog
Like & Comment APIs
Method	Endpoint	Description
POST	/api/blogs/:id/like/	Like/Unlike blog
POST	/api/blogs/:id/comment/	Add a comment
🧪 Testing APIs via Postman

Import the Postman collection (postman_collection.json)

Add the JWT token in Authorization → Bearer Token

Test all APIs easily

🛡️ JWT Authentication Flow

User registers or logs in

Receives an access token & refresh token

Include token in Authorization header:

Authorization: Bearer <your_token>


Access protected endpoints

🎨 Future Enhancements

Image uploads via Cloudinary

Social sharing of blogs

Notifications system

Infinite scrolling & search

📜 License

This project is open-source and free to use.
