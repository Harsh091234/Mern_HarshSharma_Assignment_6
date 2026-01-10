
## 🚀 Live Preview
**Site Url:** [https://mern-harshsharma-assignment-6.onrender.com/seller](https://mern-harshsharma-assignment-6.onrender.com/seller)

---

## 🚀 Getting Started


### Prerequisites
- Node.js (version specified in package.json)
- npm 
- MongoDB database (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Harsh091234/Mern_HarshSharma_Assignment_6.git .

   ```

2. **Backend Setup**
   ```bash
   cd server
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd client
   npm install
   ```

###  Environment Variables Setup

#### Server (.env)
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGO_URI=mongodb+srv://<your_username>:<your_password>@cluster0.mongodb.net/ecommerce

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

#### Client (.env)
Create a `.env` file in the `client` directory:
```env
MODE=development
```

### 🚀 Running the Application

#### Development Mode (Live Preview)

1. **Start the Backend Server**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the Frontend Development Server**
   ```bash
   cd client
   npm run dev
   ```

3. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`

---

## API Documentation


### Auth

- Base Url: /api/auth

####  Register User

**POST** `/register`
Create a new user account and log in automatically.

- Request Body
{
  "name": "Harsh",
  "email": "harsh@example.com",
  "password": "password123"
}

 - Success Response (201)
{
  "_id": "65a1f1c9e1c1c2a123456789",
  "name": "Harsh",
  "email": "harsh@example.com",
  "role": "buyer"
}

- Error Responses
400 – User already exists / validation error
{ "message": "User already exists" }

#### Login User

**POST** `/login`
Authenticate user and set access & refresh tokens as cookies.

- Request Body
{
  "email": "harsh@example.com",
  "password": "password123"
}

- Success Response (200)
{
  "_id": "65a1f1c9e1c1c2a123456789",
  "name": "Harsh",
  "email": "harsh@example.com",
  "role": "buyer",
  "isVerified": false
}

- Error Response
400
{ "message": "Invalid email or password" }

#### Logout User

**POST** `/logout`
Logs out the user by deleting refresh token from DB and clearing cookies.

- Success Response
{
  "message": "Logged out successfully"
}

#### Get User Profile

**GET** `/profile`

 Protected Route
Returns currently authenticated user.

- Headers
Cookie: access_token=...

- Success Response
{
  "_id": "65a1f1c9e1c1c2a123456789",
  "name": "Harsh",
  "email": "harsh@example.com",
  "role": "buyer"
}

#### Role Management
Switch Role to Admin

**POST** `/:userId/role`
Protected Route
Used to change a user's role to admin.

- URL Params
userId → MongoDB User ID

- Request Body
{
  "role": "admin"
}

- Success Response
{
  "_id": "65a1f1c9e1c1c2a123456789",
  "name": "Harsh",
  "email": "harsh@example.com",
  "role": "admin"
}

- Error Responses
401
{ "message": "Access denied! Admins Only." }
404
{ "message": "User not found" }

#### Toggle Buyer ↔ Seller Role

**PATCH** `/toggle-role`
 Protected Route
Toggles role between buyer and seller for logged-in user.

- Success Response
{
  "_id": "65a1f1c9e1c1c2a123456789",
  "name": "Harsh",
  "email": "harsh@example.com",
  "role": "seller"
}

---

### Products
- Base URL: /api/products

#### Get All Products (Admin)
- **GET** `/`
 Protected Route (Admin only)
Fetch all products in the system.

- Success Response (200)
{
  "products": [
    {
      "_id": "65b1f1c9e1c1c2a123456789",
      "name": "Bag",
      "price": 1200,
      "category": "fashion",
      "image": "https://res.cloudinary.com/..."
    }
  ]
}

#### Get Featured Products

- **GET** `/featured`
Returns all featured products (cached).

- Success Response (200)
[
  {
    "_id": "65b1f1c9e1c1c2a123456789",
    "name": "Bag",
    "price": 1200,
    "category": "fashion",
    "image": "https://res.cloudinary.com/..."
  }
]

- Error Response
404 Not Found
{
  "message": "No featured products found"
}

#### Get Recommended Products

**GET** `/recommendations`
Returns 3 random recommended products.

- Success Response (200)
[
  {
    "_id": "65b1f1c9e1c1c2a123456789",
    "name": "Bag",
    "description": "Stylish bag",
    "price": 1200,
    "image": "https://res.cloudinary.com/..."
  }
]

#### Get Products by Category
**GET** `/category/:category`
Fetch products by category.

- URL Params
category → Product category name

- Success Response (200)
{
  "products": [
    {
      "_id": "65b1f1c9e1c1c2a123456789",
      "name": "Bag",
      "price": 1200,
      "category": "fashion"
    }
  ]
}

#### Get Product by ID
**GET** `/:id`
Fetch a single product by its ID.

- URL Params
id → Product ID

- Success Response (200)
{
  "_id": "65b1f1c9e1c1c2a123456789",
  "name": "Bag",
  "description": "Stylish bag",
  "price": 1200,
  "category": "fashion",
  "image": "https://res.cloudinary.com/..."
}

- Error Response
404 Not Found
{
  "message": "Product not found"
}


#### Create Product (Seller)
**POST** `/seller`
Protected Route (Seller only)
Create a new product as a seller.

- Request Body
{
  "name": "Bag",
  "description": "Stylish bag",
  "price": 1200,
  "category": "fashion",
  "stock": 10,
  "image": "base64-image-string"
}

- Success Response (201)
{
  "_id": "65b1f1c9e1c1c2a123456789",
  "name": "Bag",
  "price": 1200,
  "category": "fashion",
  "image": "https://res.cloudinary.com/..."
}

#### Get Seller Products
**GET** `/seller`
Protected Route (Seller only)
Fetch products created by the logged-in seller.

- Success Response (200)
[
  {
    "_id": "65b1f1c9e1c1c2a123456789",
    "name": "Bag",
    "price": 1200,
    "category": "fashion"
  }
]

### Admin APIs
#### Create Product (Admin)
**POST** `/`
Protected Route (Admin only)
Create a new product.

- Request Body
{
  "name": "Bag",
  "description": "Stylish bag",
  "price": 1200,
  "category": "fashion",
  "stock": 10,
  "image": "base64-image-string"
}

- Success Response (201)
{
  "_id": "65b1f1c9e1c1c2a123456789",
  "name": "Bag",
  "price": 1200,
  "category": "fashion"
}

#### Toggle Featured Product
**PATCH** `/:id`
Protected Route (Admin only)
Toggle product featured status.

- URL Params
id → Product ID

- Success Response (200)
{
  "_id": "65b1f1c9e1c1c2a123456789",
  "name": "Bag",
  "isFeatured": true
}

#### Delete Product
**DELETE** `/:id`
Protected Route (Admin only)
Delete a product and its Cloudinary image.

- Success Response (200)
{
  "message": "Product deleted successfully"
}

- Error Response
404 Not Found
{
  "message": "Product not found"
}

--- 

### Cart
Base URL: /api/cart
All cart routes require authentication

#### Get Cart Products

**GET** `/`
Protected Route
Fetch all products currently in the logged-in user's cart.

- Success Response (200)
[
  {
    "_id": "65c1f1c9e1c1c2a123456789",
    "name": "Bag",
    "price": 1200,
    "category": "fashion",
    "image": "https://res.cloudinary.com/...",
    "quantity": 2
  }
]

#### Add Product to Cart
**POST** `/`
Protected Route
Add a product to the cart.
If the product already exists, its quantity is increased by 1.

- Request Body
{
  "productId": "65c1f1c9e1c1c2a123456789"
}

- Success Response (200)
[
  {
    "id": "65c1f1c9e1c1c2a123456789",
    "quantity": 2
  }
]

- Error Response
500 Internal Server Error
{
  "message": "Failed to add product to cart"
}

#### Update Cart Item Quantity
**PUT** `/:id`
Protected Route
Update the quantity of a specific product in the cart.

- URL Params
id → Product ID

- Request Body
{
  "quantity": 3
}

- Success Response (200)
[
  {
    "id": "65c1f1c9e1c1c2a123456789",
    "quantity": 3
  }
]

- Error Responses
404 Not Found
{
  "message": "Product not found"
}

#### Remove All Items from Cart
**DELETE** `/`
Protected Route
Remove all products from the cart.
If productId is provided, only that product is removed.

- Request Body (Optional)
{
  "productId": "65c1f1c9e1c1c2a123456789"
}

- Success Response (200)
[]

- Error Response
500 Internal Server Error
{
  "message": "Failed to remove products from cart"
}
---
