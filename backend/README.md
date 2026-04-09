# Anand Electrical Works - Backend API

Node.js/Express backend for the Anand Electrical Works repair service website.

## Features

- **Repair Request Management**: Create, track, and manage repair requests
- **File Upload**: Handle multiple photo uploads for repair requests
- **Owner Dashboard**: Authenticated dashboard for managing repairs
- **Product Notifications**: Collect user notifications for product launches
- **JWT Authentication**: Secure owner/admin login
- **MongoDB Integration**: NoSQL database for flexible data storage

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Validation**: Express Validator
- **Security**: Helmet, CORS, bcryptjs
- **Development**: Nodemon

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Setup**
   - Copy `.env` file and update values:
   ```bash
   cp .env .env.local  # Edit .env.local with your settings
   ```

3. **Database Setup**
   - Install MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in `.env`

4. **Seed Database**
   ```bash
   npm run seed
   ```
   This creates the owner user account.

## Running the Application

### Development
```bash
npm run dev
```
Starts the server with auto-restart on file changes.

### Production
```bash
npm start
```
Starts the server in production mode.

## API Endpoints

### Public Endpoints

#### Repairs
- `POST /api/repairs` - Create repair request
- `GET /api/repairs/:id` - Get repair by ID/booking ID
- `GET /api/repairs?phone=...` - Get repairs by phone

#### Products
- `POST /api/products/notify` - Register for product notifications

#### Auth
- `POST /api/auth/login` - Owner login
- `POST /api/auth/verify` - Verify token
- `POST /api/auth/logout` - Logout

### Protected Endpoints (Owner/Admin Only)

#### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/repairs` - Get paginated repairs
- `GET /api/dashboard/repairs/:id` - Get repair details
- `PUT /api/dashboard/repairs/:id/status` - Update repair status

## Data Models

### Repair
- Customer information (name, phone, city, address)
- Appliance details (type, brand, year, warranty, problem)
- Photos (multiple file uploads)
- Status tracking with history
- Pricing (estimated charge + logistics)

### User
- Owner/Admin authentication
- JWT-based sessions

### ProductNotify
- Phone numbers for product launch notifications

## File Upload

- **Directory**: `backend/uploads/`
- **Max Files**: 4 per repair request
- **Max Size**: 5MB per file
- **Allowed Types**: JPEG, PNG, GIF, WebP
- **Access**: Files served at `/uploads/filename`

## Authentication

Owner login credentials (from .env):
- **Email**: `owner@anandelectrical.com`
- **Password**: `admin123`

## Environment Variables

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/anand-electrical
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
MAX_FILE_SIZE=5242880
MAX_FILES=4
OWNER_EMAIL=owner@anandelectrical.com
OWNER_PASSWORD=admin123
```

## Project Structure

```
backend/
├── middleware/
│   ├── auth.js          # JWT authentication
│   └── upload.js        # File upload handling
├── models/
│   ├── Repair.js        # Repair request schema
│   ├── User.js          # User authentication schema
│   └── ProductNotify.js # Product notifications schema
├── routes/
│   ├── repairs.js       # Public repair endpoints
│   ├── auth.js          # Authentication endpoints
│   ├── dashboard.js     # Owner dashboard endpoints
│   └── products.js      # Product notification endpoints
├── uploads/             # Uploaded files directory
├── .env                 # Environment variables
├── package.json
├── server.js            # Main application file
└── seed.js              # Database seeding script
```

## Development Notes

- All endpoints return JSON responses with `success`, `message`, and `data` fields
- Error responses include appropriate HTTP status codes
- File uploads are validated for type and size
- JWT tokens expire after 7 days by default
- Passwords are hashed using bcryptjs
- MongoDB indexes are created for efficient queries

## Deployment

1. Set `NODE_ENV=production` in environment
2. Use a process manager like PM2
3. Configure reverse proxy (nginx) for production
4. Set up MongoDB replica set for production
5. Use environment variables for all configuration
6. Enable HTTPS in production

## Security Features

- Helmet.js for security headers
- CORS configuration
- Input validation and sanitization
- JWT token-based authentication
- Password hashing
- File upload restrictions
- Rate limiting (can be added)

## Contributing

1. Follow the existing code structure
2. Add proper validation for new endpoints
3. Include error handling
4. Update this README for API changes
5. Test all endpoints before committing