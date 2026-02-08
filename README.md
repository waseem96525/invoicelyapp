# Inventory Management Backend API

A comprehensive RESTful API for inventory and invoice management built with Node.js, Express, and MongoDB.

## Features

- 🔐 **Authentication & Authorization** - JWT-based auth with role-based access control
- 📦 **Product Management** - Full CRUD operations with stock tracking and low stock alerts
- 🧾 **Invoice Management** - Create, manage, and track invoices with automatic stock updates
- 📊 **Reports & Analytics** - Dashboard stats, sales reports, profit analysis, and customer insights
- 🔒 **Security** - Helmet, CORS, rate limiting, and password hashing
- ✅ **Validation** - Request validation using express-validator
- 🎯 **Error Handling** - Centralized error handling middleware

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (jsonwebtoken)
- **Security**: bcryptjs, helmet, cors, express-rate-limit
- **Validation**: express-validator

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd PRACTICE
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/inventory_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

4. Start MongoDB (if running locally)
```bash
mongod
```

5. Start the server
```bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
```

The server will start at `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |
| PUT | `/profile` | Update user profile | Private |
| PUT | `/password` | Update password | Private |

### Products (`/api/products`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all products | Private |
| GET | `/:id` | Get single product | Private |
| POST | `/` | Create product | Private |
| PUT | `/:id` | Update product | Private |
| DELETE | `/:id` | Delete product | Private |
| PUT | `/:id/stock` | Update stock | Private |
| GET | `/categories/list` | Get categories | Private |

### Invoices (`/api/invoices`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all invoices | Private |
| GET | `/:id` | Get single invoice | Private |
| POST | `/` | Create invoice | Private |
| PUT | `/:id` | Update invoice | Private |
| DELETE | `/:id` | Delete invoice | Private |
| PUT | `/:id/payment` | Record payment | Private |
| PUT | `/:id/status` | Update status | Private |

### Reports (`/api/reports`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/dashboard` | Dashboard statistics | Private |
| GET | `/sales` | Sales report | Private |
| GET | `/inventory` | Inventory report | Private |
| GET | `/profit` | Profit analysis | Private |
| GET | `/customers` | Customer report | Private |

## Request/Response Examples

### Register User

**Request:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "businessName": "John's Store"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "60d5ec49f1b2c72b8c8e4f1a",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "businessName": "John's Store"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Create Product

**Request:**
```bash
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Laptop",
  "category": "Electronics",
  "price": {
    "cost": 500,
    "selling": 700,
    "mrp": 800
  },
  "stock": {
    "quantity": 50,
    "minQuantity": 10
  },
  "tax": 18
}
```

### Create Invoice

**Request:**
```bash
POST /api/invoices
Authorization: Bearer <token>
Content-Type: application/json

{
  "customer": {
    "name": "Jane Smith",
    "email": "jane@example.com",
    "phone": "1234567890"
  },
  "items": [
    {
      "product": "60d5ec49f1b2c72b8c8e4f1b",
      "name": "Laptop",
      "quantity": 2,
      "price": 700,
      "tax": 18,
      "total": 1652
    }
  ],
  "subtotal": 1400,
  "taxAmount": 252,
  "totalAmount": 1652,
  "invoiceDate": "2026-02-08"
}
```

## Authentication

All private routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Error Handling

The API uses standard HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

Error response format:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## Database Models

### User
- Authentication and profile information
- Business details (name, logo, GST number)
- Role-based access control

### Product
- Product information and pricing
- Stock management with alerts
- Category and supplier details

### Invoice
- Customer information
- Line items with product references
- Payment tracking and status
- Auto-generated invoice numbers

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## Project Structure

```
PRACTICE/
├── config/
│   └── db.js                 # Database configuration
├── middleware/
│   ├── auth.js               # Authentication middleware
│   ├── errorHandler.js       # Error handling
│   └── asyncHandler.js       # Async wrapper
├── models/
│   ├── user.js               # User model
│   ├── product.js            # Product model
│   ├── invoice.js            # Invoice model
│   └── routes/
│       ├── auth.js           # Auth routes
│       ├── products.js       # Product routes
│       ├── invoices.js       # Invoice routes
│       └── reports.js        # Report routes
├── .env                      # Environment variables
├── .env.example              # Environment template
├── .gitignore               # Git ignore file
├── package.json             # Dependencies
├── server.js                # Main server file
└── README.md                # Documentation
```

## License

ISC

## Support

For issues and questions, please open an issue in the repository.
