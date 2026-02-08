# Backend Testing Guide

## Prerequisites

Make sure MongoDB is running before testing the backend.

## Testing with cURL

### 1. Health Check

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2026-02-08T07:30:30.000Z"
}
```

### 2. Register a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"password123\",\"businessName\":\"John's Store\"}"
```

Save the token from the response!

### 3. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"demo@example.com\",\"password\":\"demo123\"}"
```

### 4. Get User Profile

```bash
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 5. Create a Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"name\":\"Test Product\",\"category\":\"Electronics\",\"price\":{\"cost\":100,\"selling\":150},\"stock\":{\"quantity\":50}}"
```

### 6. Get All Products

```bash
curl http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 7. Create an Invoice

```bash
curl -X POST http://localhost:5000/api/invoices \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d "{\"customer\":{\"name\":\"Jane Smith\",\"email\":\"jane@example.com\"},\"items\":[{\"name\":\"Test Product\",\"quantity\":2,\"price\":150,\"tax\":18,\"total\":354}],\"subtotal\":300,\"taxAmount\":54,\"totalAmount\":354}"
```

### 8. Get Dashboard Stats

```bash
curl http://localhost:5000/api/reports/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Testing with Postman

1. **Import Collection**: Create a new collection in Postman
2. **Set Environment Variables**:
   - `base_url`: http://localhost:5000/api
   - `token`: (will be set after login)

3. **Create Requests**:

#### Register
- Method: POST
- URL: `{{base_url}}/auth/register`
- Body (JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "test123",
  "businessName": "Test Business"
}
```

#### Login
- Method: POST
- URL: `{{base_url}}/auth/login`
- Body (JSON):
```json
{
  "email": "demo@example.com",
  "password": "demo123"
}
```
- Tests (to save token):
```javascript
pm.environment.set("token", pm.response.json().data.token);
```

#### Get Products
- Method: GET
- URL: `{{base_url}}/products`
- Headers: `Authorization: Bearer {{token}}`

## Testing with Frontend

1. **Start Backend**:
```bash
npm run dev
```

2. **Start Frontend** (in another terminal):
```bash
cd inventory-frontend
npm start
```

3. **Test Flow**:
   - Open http://localhost:3000
   - Try registering a new account
   - Or login with demo credentials:
     - Email: demo@example.com
     - Password: demo123
   - You should be redirected to the dashboard

## Common Test Scenarios

### Test 1: User Registration & Login Flow
1. Register a new user
2. Login with the credentials
3. Get user profile
4. Update profile

### Test 2: Product Management
1. Create multiple products
2. Get all products
3. Update a product
4. Update stock
5. Delete a product

### Test 3: Invoice Creation
1. Create products first
2. Create an invoice with those products
3. Check if stock was reduced
4. Record a payment
5. Update invoice status

### Test 4: Reports & Analytics
1. Create some invoices
2. Get dashboard stats
3. Get sales report
4. Get inventory report
5. Get profit analysis

## Error Testing

### Test Invalid Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"wrong@example.com\",\"password\":\"wrong\"}"
```

Expected: 401 Unauthorized

### Test Unauthorized Access
```bash
curl http://localhost:5000/api/products
```

Expected: 401 Unauthorized (no token)

### Test Invalid Token
```bash
curl http://localhost:5000/api/products \
  -H "Authorization: Bearer invalid_token"
```

Expected: 401 Unauthorized

## Performance Testing

### Test Rate Limiting
Run this command 101 times quickly:
```bash
for i in {1..101}; do curl http://localhost:5000/api/health; done
```

Expected: After 100 requests, you should get rate limit error

## Database Verification

Connect to MongoDB and verify data:

```bash
mongosh
use inventory_db
db.users.find()
db.products.find()
db.invoices.find()
```

## Troubleshooting

### Server won't start
- Check if MongoDB is running
- Check if port 5000 is available
- Verify .env file exists and is configured

### Authentication errors
- Check if JWT_SECRET is set in .env
- Verify token is being sent in headers
- Check token expiration

### Database errors
- Verify MongoDB connection string
- Check if database exists
- Verify user has proper permissions

## Next Steps

Once all tests pass:
1. ✅ Backend is fully functional
2. 🎨 Build out the frontend UI
3. 🔗 Connect all frontend components to backend
4. 🚀 Deploy to production
