# E-commerce Web Application

A modern, fully-featured e-commerce web application built with React and Node.js, featuring user and admin roles, multi-language support, and dark/light mode.

## Features

### Frontend
- ✅ React with Vite
- ✅ Tailwind CSS for styling
- ✅ React Router for navigation
- ✅ Context API for state management
- ✅ Framer Motion for animations
- ✅ i18n support (UZ / EN / RU)
- ✅ Dark / Light mode toggle
- ✅ Responsive design

### Backend
- ✅ Node.js with Express.js
- ✅ MongoDB with Mongoose
- ✅ JWT Authentication
- ✅ Multer for image uploads
- ✅ RESTful API

### User Features
- ✅ User registration and login
- ✅ Browse products by category
- ✅ Add products to cart
- ✅ Favorites/like system
- ✅ Cart management (add, remove, update quantity)
- ✅ Checkout with payment and delivery options
- ✅ Order placement
- ✅ Video lessons section
- ✅ AI Assistant chat

### Admin Features
- ✅ Protected admin routes
- ✅ Category management (CRUD)
- ✅ Product management (CRUD) with image upload
- ✅ Order management
- ✅ Order status updates

## Tech Stack

### Frontend
- React 18.2.0
- Vite 5.0.8
- Tailwind CSS 3.4.0
- React Router 6.21.0
- Framer Motion 10.16.16
- i18next 23.7.6
- Axios 1.6.2

### Backend
- Node.js
- Express.js 4.18.2
- MongoDB with Mongoose 8.0.3
- JWT (jsonwebtoken 9.0.2)
- Multer 1.4.5-lts.1
- bcryptjs 2.4.3

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory (you can copy from `env.example`):
```bash
cp env.example .env
```

Or manually create `.env` with:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key_here_change_in_production
JWT_EXPIRE=7d
```

4. Make sure MongoDB is running on your system.

5. (Optional) Seed initial categories:
```bash
npm run seed
```

6. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
.
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth & upload middleware
│   ├── uploads/         # Uploaded images
│   ├── server.js        # Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # Context providers
│   │   ├── i18n.js      # i18n configuration
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   └── package.json
│
└── README.md
```

## Default Categories

The application includes these default categories:
1. Home
2. Fashion illustration
3. Amaliy san'at
4. Grafika
5. Haykaltaroshlik
6. Temirchilik
7. Kulolchilik
8. Zardo'zlik va kashtachilik
9. Yog'och o'ymakorligi

## Creating an Admin User

To create an admin user:

1. First, register a regular user through the frontend.
2. Then use MongoDB Compass or mongo shell to update the user's role:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

Alternatively, you can use the MongoDB shell directly:
```bash
mongosh ecommerce
> db.users.updateOne({ email: "your-email@example.com" }, { $set: { role: "admin" } })
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/category/:categoryId` - Get products by category
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `GET /api/orders` - Get orders (user's orders or all for admin)
- `GET /api/orders/:id` - Get single order
- `POST /api/orders` - Create order (protected)
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Favorites
- `GET /api/favorites` - Get user's favorites (protected)
- `POST /api/favorites/:productId` - Add to favorites (protected)
- `DELETE /api/favorites/:productId` - Remove from favorites (protected)
- `GET /api/favorites/check/:productId` - Check if favorite (protected)

## Features in Detail

### Multi-language Support
The application supports three languages:
- Uzbek (UZ)
- English (EN)
- Russian (RU)

Language preference is saved in localStorage.

### Dark/Light Mode
Theme preference is saved in localStorage and persists across sessions.

### Cart System
- Products are stored in localStorage
- Quantity can be increased/decreased
- Total price is calculated automatically
- Cart persists across page refreshes

### Image Upload
Product images are uploaded using Multer and stored in the `backend/uploads` directory. Images are served statically at `/uploads/:filename`.

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

Backend:
```bash
cd backend
npm start
```

## Troubleshooting

1. **MongoDB Connection Error**: Make sure MongoDB is running and the connection string in `.env` is correct.

2. **Port Already in Use**: Change the PORT in backend `.env` or kill the process using the port.

3. **Image Upload Fails**: Make sure the `backend/uploads` directory exists and has write permissions.

4. **CORS Errors**: The backend has CORS enabled for all origins. Adjust in `server.js` if needed for production.

## License

This project is open source and available for educational purposes.

## Contributing

Feel free to fork this project and submit pull requests for any improvements.
