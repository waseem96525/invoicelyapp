# System Architecture

## Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              React Frontend (Port 3000)                   │  │
│  │                                                            │  │
│  │  ├── Components (Login, Dashboard, etc.)                  │  │
│  │  ├── Contexts (AuthContext)                               │  │
│  │  ├── API Service Layer                                    │  │
│  │  └── Protected Routes                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS
                              │ (axios requests)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      MIDDLEWARE LAYER                            │
│                                                                  │
│  ├── CORS                    (Cross-origin handling)            │
│  ├── Helmet                  (Security headers)                 │
│  ├── Rate Limiter            (DDoS protection)                  │
│  ├── Body Parser             (JSON parsing)                     │
│  ├── Morgan                  (HTTP logging)                     │
│  ├── Auth Middleware         (JWT verification)                 │
│  └── Error Handler           (Centralized errors)               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API ROUTES LAYER (Port 5000)                  │
│                                                                  │
│  ┌────────────────┐  ┌────────────────┐  ┌──────────────────┐  │
│  │  Auth Routes   │  │ Product Routes │  │  Invoice Routes  │  │
│  │                │  │                │  │                  │  │
│  │ /api/auth/*    │  │ /api/products/*│  │ /api/invoices/*  │  │
│  │                │  │                │  │                  │  │
│  │ • Register     │  │ • CRUD         │  │ • CRUD           │  │
│  │ • Login        │  │ • Stock Mgmt   │  │ • Payments       │  │
│  │ • Profile      │  │ • Categories   │  │ • Status         │  │
│  │ • Password     │  │ • Search       │  │                  │  │
│  └────────────────┘  └────────────────┘  └──────────────────┘  │
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    Report Routes                            │ │
│  │                                                              │ │
│  │  /api/reports/*                                             │ │
│  │                                                              │ │
│  │  • Dashboard  • Sales  • Inventory  • Profit  • Customers  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      BUSINESS LOGIC LAYER                        │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────────┐   │
│  │ User Model   │  │Product Model │  │  Invoice Model     │   │
│  │              │  │              │  │                    │   │
│  │ • Schema     │  │ • Schema     │  │ • Schema           │   │
│  │ • Validation │  │ • Validation │  │ • Validation       │   │
│  │ • Methods    │  │ • Virtuals   │  │ • Auto-numbering   │   │
│  │ • Hooks      │  │ • Indexes    │  │ • Calculations     │   │
│  └──────────────┘  └──────────────┘  └────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                              │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              MongoDB (Port 27017)                         │  │
│  │                                                            │  │
│  │  Collections:                                             │  │
│  │  ├── users      (Authentication & profiles)               │  │
│  │  ├── products   (Inventory data)                          │  │
│  │  └── invoices   (Billing & transactions)                  │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### Authentication Flow
```
1. User enters credentials
   ↓
2. Frontend sends POST to /api/auth/login
   ↓
3. Backend validates credentials
   ↓
4. Password compared using bcrypt
   ↓
5. JWT token generated
   ↓
6. Token sent to frontend
   ↓
7. Frontend stores token in localStorage
   ↓
8. Token included in all subsequent requests
```

### Product Creation Flow
```
1. User fills product form
   ↓
2. Frontend sends POST to /api/products
   ↓
3. Auth middleware verifies JWT
   ↓
4. Request validation
   ↓
5. Product model creates document
   ↓
6. MongoDB saves product
   ↓
7. Success response to frontend
   ↓
8. Frontend updates UI
```

### Invoice Creation Flow
```
1. User creates invoice with items
   ↓
2. Frontend sends POST to /api/invoices
   ↓
3. Auth middleware verifies JWT
   ↓
4. Request validation
   ↓
5. Invoice number auto-generated
   ↓
6. Invoice saved to MongoDB
   ↓
7. Product stock automatically updated
   ↓
8. Success response to frontend
```

## Security Layers

```
┌─────────────────────────────────────────┐
│         Security Measures                │
├─────────────────────────────────────────┤
│ 1. Helmet (HTTP headers)                │
│ 2. CORS (Origin validation)             │
│ 3. Rate Limiting (100 req/15min)        │
│ 4. JWT Authentication                   │
│ 5. Password Hashing (bcrypt)            │
│ 6. Input Validation (express-validator) │
│ 7. Role-based Authorization             │
│ 8. Error Sanitization                   │
└─────────────────────────────────────────┘
```

## API Response Format

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "count": 10,
  "page": 1,
  "pages": 5
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "stack": "..." // Only in development
}
```

## Database Schema Relationships

```
┌──────────────┐
│    User      │
│              │
│ _id          │◄─────────┐
│ name         │          │
│ email        │          │ user (ref)
│ password     │          │
│ role         │          │
│ businessName │          │
└──────────────┘          │
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
        │                 │                 │
┌───────▼──────┐  ┌───────▼──────┐  ┌──────▼───────┐
│   Product    │  │   Invoice    │  │   (Future)   │
│              │  │              │  │              │
│ _id          │◄─┤ items.product│  │ • Reports    │
│ name         │  │ customer     │  │ • Settings   │
│ category     │  │ items[]      │  │ • Customers  │
│ price        │  │ totalAmount  │  │              │
│ stock        │  │ paymentStatus│  │              │
│ user (ref)   │  │ user (ref)   │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

## Technology Stack

```
Frontend:
├── React 19.2.4
├── React Router 7.13.0
├── Material-UI 7.3.7
├── Axios 1.13.4
└── Recharts 3.7.0

Backend:
├── Node.js
├── Express 4.18.2
├── Mongoose 8.0.3
├── JWT 9.0.2
├── Bcrypt 2.4.3
└── Express Validator 7.0.1

Database:
└── MongoDB

Security:
├── Helmet 7.1.0
├── CORS 2.8.5
└── Rate Limit 7.1.5
```

## Deployment Architecture (Future)

```
┌─────────────────────────────────────────────────────────┐
│                    Production Setup                      │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  Frontend (Vercel/Netlify)                              │
│       │                                                  │
│       │ HTTPS                                            │
│       ▼                                                  │
│  Backend (Heroku/Railway/Render)                        │
│       │                                                  │
│       │ Secure Connection                                │
│       ▼                                                  │
│  Database (MongoDB Atlas)                               │
│                                                          │
│  Additional Services:                                    │
│  ├── CloudFlare (CDN)                                   │
│  ├── AWS S3 (File Storage)                              │
│  └── SendGrid (Email)                                   │
└─────────────────────────────────────────────────────────┘
```
