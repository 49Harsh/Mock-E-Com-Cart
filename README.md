# Nexora E-Commerce Shopping Cart

A full-stack e-commerce shopping cart application built for Vibe Commerce screening. Features product browsing, cart management, and mock checkout functionality with MongoDB persistence.

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Axios for API calls
- CSS3 with responsive design

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled

## ✨ Features

- ✅ Browse 10 mock products with images
- ✅ Add products to cart with quantity management
- ✅ Update/remove items from cart
- ✅ Real-time cart total calculation
- ✅ Checkout form with validation
- ✅ Mock receipt generation
- ✅ MongoDB persistence for products, cart, and orders
- ✅ Responsive design (mobile & desktop)
- ✅ Error handling throughout
- ✅ Mock user system

## 📁 Project Structure

```
nexora-ecom/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── Product.js            # Product schema
│   │   ├── Cart.js               # Cart schema
│   │   └── Order.js              # Order schema
│   ├── routes/
│   │   ├── products.js           # Product API routes
│   │   ├── cart.js               # Cart API routes
│   │   └── checkout.js           # Checkout API route
│   ├── scripts/
│   │   └── seedProducts.js       # Database seeding script
│   ├── .env.example              # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Express server entry point
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductGrid.js    # Product listing component
│   │   │   ├── ProductGrid.css
│   │   │   ├── Cart.js           # Cart view component
│   │   │   ├── Cart.css
│   │   │   ├── CheckoutModal.js  # Checkout form modal
│   │   │   ├── ReceiptModal.js   # Order confirmation modal
│   │   │   └── Modal.css
│   │   ├── App.js                # Main App component
│   │   ├── App.css
│   │   └── index.js
│   ├── .gitignore
│   └── package.json
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### 1. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB from https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB

   # macOS/Linux
   sudo systemctl start mongod
   ```

#### Option B: MongoDB Atlas (Cloud)
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string (replace `<password>` with your password)

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
# OR on macOS/Linux: cp .env.example .env

# Edit .env file with your MongoDB URI
# For local MongoDB:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexora-ecom

# For MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:<password>@cluster.mongodb.net/nexora-ecom

# Seed the database with products
npm run seed

# Start the backend server
npm start
# OR for development with auto-reload:
npm run dev
```

Backend will run on http://localhost:5000

### 3. Frontend Setup

```bash
# Open new terminal, navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

Frontend will run on http://localhost:3000

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product

### Cart
- `GET /api/cart` - Get cart with total
- `POST /api/cart` - Add item to cart
  ```json
  {
    "productId": 1,
    "quantity": 2
  }
  ```
- `PUT /api/cart/:id` - Update item quantity
  ```json
  {
    "quantity": 3
  }
  ```
- `DELETE /api/cart/:id` - Remove item from cart

### Checkout
- `POST /api/checkout` - Process checkout
  ```json
  {
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "cartItems": [...]
  }
  ```

### Health Check
- `GET /api/health` - Server health status

## 🎨 Features Demonstration

### 1. Product Browsing
- Grid layout with 10 products
- Product images, names, descriptions, and prices
- "Add to Cart" button for each product

### 2. Cart Management
- View all cart items with images
- Quantity controls (increase/decrease)
- Remove individual items
- Real-time total calculation
- Empty cart state

### 3. Checkout Process
- Form validation (name & email)
- Order summary with line items
- Mock payment processing
- Receipt generation with order ID

### 4. Responsive Design
- Mobile-friendly interface
- Tablet and desktop optimized
- Touch-friendly controls

## 🧪 Testing the Application

1. **Add Products to Cart:**
   - Click "Add to Cart" on any product
   - Click cart button to view cart

2. **Manage Cart:**
   - Increase/decrease quantities using +/- buttons
   - Remove items using "Remove" button
   - View updated total

3. **Checkout:**
   - Click "Proceed to Checkout"
   - Fill in name and email
   - Click "Place Order"
   - View receipt with order details

4. **Database Verification:**
   ```bash
   # Connect to MongoDB
   mongosh
   use nexora-ecom
   
   # View collections
   db.products.find().pretty()
   db.carts.find().pretty()
   db.orders.find().pretty()
   ```

## 🔧 Configuration

### Backend Environment Variables
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nexora-ecom
NODE_ENV=development
```

### Frontend API Configuration
The frontend is configured to proxy API requests to `http://localhost:5000` in development (see `frontend/package.json`).

## 📦 Database Schema

### Product
```javascript
{
  id: Number (unique),
  name: String,
  price: Number,
  description: String,
  image: String (URL),
  category: String
}
```

### Cart
```javascript
{
  userId: String (default: 'mock-user-1'),
  items: [{
    productId: Number,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: Number
}
```

### Order
```javascript
{
  orderId: String (unique),
  userId: String,
  customerName: String,
  customerEmail: String,
  items: [...],
  total: Number,
  timestamp: Date
}
```

## 🎯 Bonus Features Implemented

- ✅ **MongoDB Persistence:** All data stored in MongoDB
- ✅ **Mock User System:** Single mock user (`mock-user-1`) for cart persistence
- ✅ **Error Handling:** Comprehensive error handling on frontend and backend
- ✅ **Form Validation:** Client-side validation for checkout form
- ✅ **Responsive Design:** Mobile-first design approach
- ✅ **Loading States:** UI feedback during async operations
- ✅ **Receipt Generation:** Unique order IDs with timestamps

## 🚀 Deployment Notes

### Backend Deployment
1. Set environment variables on hosting platform
2. Ensure MongoDB Atlas connection string is configured
3. Deploy to Heroku, Railway, or Render

### Frontend Deployment
1. Update API_URL in `frontend/src/App.js` to production backend URL
2. Build: `npm run build`
3. Deploy to Netlify, Vercel, or GitHub Pages

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify MongoDB is running: `mongod --version`
- Check connection string in `.env`
- For Atlas: Ensure IP whitelist includes your IP

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

### CORS Issues
- Backend CORS is configured to allow all origins in development
- For production, update CORS settings in `server.js`

## 📝 Notes

- This is a **mock application** for screening purposes
- No real payment processing implemented
- Uses single mock user for demonstration
- Images sourced from Unsplash
- No authentication/authorization implemented

## 👨‍💻 Author

Built for Vibe Commerce Technical Screening

## 📄 License

MIT
