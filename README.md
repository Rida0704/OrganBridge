# 🏥 OrganBridge - Organ Transplantation Marketplace

A comprehensive full-stack web application for organ transplantation marketplace, built with React.js frontend and Node.js/Express backend with MongoDB database. Features secure payment processing with Braintree integration.

## 📸 Application Screenshots

![Screenshot 1](Screenshots/1.jpeg)
![Screenshot 2](Screenshots/2.jpeg)
![Screenshot 3](Screenshots/3.jpeg)
![Screenshot 4](Screenshots/4.jpeg)
![Screenshot 5](Screenshots/5.jpeg)
![Screenshot 6](Screenshots/6.jpeg)

## 🚀 Features

### 👥 User Features
- **User Registration & Authentication**
  - Secure signup/login system with JWT tokens
  - Password encryption with bcrypt
  - Role-based access control (Admin/User)

- **Product Browsing & Management**
  - View all available organs with detailed information
  - Filter by categories (Heart, Liver, Kidney, Lung, Pancreas)
  - Advanced search and filtering capabilities
  - Product details with high-quality images and descriptions
  - Real-time inventory tracking

- **Shopping Experience**
  - Add organs to cart with quantity management
  - Real-time cart updates and persistence
  - Wishlist functionality for favorite organs
  - Quick add to cart from wishlist

- **Order Management**
  - Secure checkout process with Braintree payment integration
  - Order history and status tracking
  - Detailed order information
  - Email notifications for order updates

- **User Dashboard**
  - Comprehensive profile management
  - Complete order history with status
  - Account settings and preferences
  - Secure password change functionality

### 👨‍⚕️ Admin Features
- **Advanced Admin Dashboard**
  - Real-time sales analytics and revenue tracking
  - Order statistics and performance metrics
  - User activity monitoring
  - Inventory management insights

- **Product Management System**
  - Add new organs with detailed specifications
  - Edit product details and pricing
  - Bulk image upload and management
  - Inventory tracking and alerts
  - Dynamic pricing and promotional offers

- **Category Management**
  - Create and manage organ categories
  - Category-specific image uploads
  - Status management and organization
  - Category-based analytics

- **Order Processing**
  - Comprehensive order management interface
  - Real-time order status updates
  - Order processing workflow
  - Advanced order analytics and reporting

- **User Management**
  - Complete user profile administration
  - User activity and statistics
  - Account management and support tools

### 💳 Payment Integration
- **Braintree Payment Gateway**
  - Secure payment processing
  - Multiple payment method support
  - Real-time transaction verification
  - Comprehensive payment analytics

### 🛠️ Technical Features
- **Responsive Design**
  - Mobile-first responsive approach
  - Modern Tailwind CSS styling
  - Cross-browser compatibility
  - Progressive Web App features

- **Image Management**
  - Advanced product image uploads
  - Category image management
  - Image optimization and compression
  - Cloud storage integration

- **Security Features**
  - JWT-based authentication
  - Password encryption with bcrypt
  - Protected routes and middleware
  - Input validation and sanitization
  - CORS configuration

- **Performance Optimization**
  - Optimized database queries
  - Efficient state management with Context API
  - Lazy loading and code splitting
  - Caching strategies

## 🔄 How the Application Works

### User Journey Flow

1. **Registration & Authentication**
   - User registers with email, password, and medical information
   - JWT token is generated and stored in localStorage
   - User is redirected to homepage with authenticated session

2. **Product Discovery**
   - User browses organ categories on homepage
   - Filters products by category, price, or availability
   - Views detailed product information with specifications
   - Adds items to cart or wishlist

3. **Shopping Cart Management**
   - Cart items are stored in localStorage
   - Real-time updates when adding/removing items
   - Cart persists across browser sessions
   - Quantity management and price calculations

4. **Checkout Process**
   - User proceeds to checkout with cart items
   - Shipping address collection and validation
   - Braintree payment token generation
   - Payment processing with multiple payment methods
   - Order confirmation and receipt generation

5. **Order Management**
   - Order is stored in database with user information
   - Admin receives notification of new order
   - User can track order status in dashboard
   - Order history and documentation access

### Admin Workflow

1. **Dashboard Overview**
   - Real-time sales analytics and revenue tracking
   - Order statistics and performance metrics
   - User activity monitoring
   - Inventory management insights

2. **Product Management**
   - Add new organs with detailed specifications
   - Upload product images with optimization
   - Set pricing and inventory levels
   - Manage product status and availability

3. **Order Processing**
   - View all incoming orders with details
   - Update order status (pending, processing, shipped, delivered)
   - Process payments and generate invoices
   - Communicate with customers about order status

4. **User Management**
   - Monitor user activity and profiles
   - Manage user accounts and permissions
   - Provide customer support and assistance
   - Generate user analytics and reports

### Technical Architecture

1. **Frontend (React.js)**
   - Component-based architecture with reusable UI components
   - Context API for global state management
   - React Router for client-side navigation
   - Axios for API communication with backend
   - Tailwind CSS for responsive styling

2. **Backend (Node.js/Express)**
   - RESTful API design with proper HTTP methods
   - Middleware for authentication and validation
   - MongoDB with Mongoose for data modeling
   - File upload handling with Multer
   - Payment processing with Braintree integration

3. **Database (MongoDB)**
   - User collection for authentication and profiles
   - Product collection for organ inventory
   - Category collection for product organization
   - Order collection for transaction history
   - Review collection for product feedback

4. **Payment Processing**
   - Braintree token generation for secure payments
   - Payment method validation and processing
   - Transaction recording and receipt generation
   - Error handling and rollback mechanisms

## 🛠️ Tech Stack

### Frontend
- **React.js 18.2.0** - Modern UI framework
- **React Router 6.8.0** - Client-side routing
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Axios 1.6.0** - HTTP client for API calls
- **Context API** - State management
- **Braintree Web Drop-in React** - Payment UI components

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js 4.18.2** - Web application framework
- **MongoDB Atlas** - Cloud database service
- **Mongoose 5.9.27** - MongoDB object modeling
- **JWT 8.5.1** - Authentication tokens
- **bcryptjs 2.4.3** - Password hashing
- **Multer 1.4.2** - File upload handling
- **CORS 2.8.5** - Cross-origin resource sharing
- **Braintree 3.0.0** - Payment gateway integration

### Development Tools
- **Nodemon 2.0.4** - Development server with auto-restart
- **Morgan 1.10.0** - HTTP request logger
- **Cookie-parser 1.4.5** - Cookie parsing middleware

### Deployment
- **Render** - Cloud hosting platform
- **MongoDB Atlas** - Cloud database
- **GitHub** - Version control and CI/CD

## 📁 Project Structure

```
OrganBridge/
├── client/                    # React Frontend
│   ├── public/
│   │   ├── index.html
│   │   └── style.css
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/         # Admin components
│   │   │   │   ├── dashboardAdmin/
│   │   │   │   ├── products/
│   │   │   │   ├── categories/
│   │   │   │   ├── orders/
│   │   │   │   └── partials/
│   │   │   └── shop/          # User components
│   │   │       ├── auth/
│   │   │       ├── home/
│   │   │       ├── productDetails/
│   │   │       ├── order/
│   │   │       ├── wishlist/
│   │   │       ├── dashboardUser/
│   │   │       └── partials/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
├── server/                    # Express Backend
│   ├── config/                # Database and app configuration
│   ├── controller/           # Route controllers
│   ├── middleware/           # Authentication middleware
│   ├── models/               # Database models
│   ├── routes/               # API routes
│   ├── public/uploads/       # File upload directory
│   ├── server.js
│   └── package.json
├── add-sample-data.js        # Database seeding script
├── package.json              # Root package.json
└── README.md
```

## 🚀 Local Development Setup

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas account** (free cloud database) - [Sign up here](https://www.mongodb.com/atlas)
- **Git** (for version control) - [Download here](https://git-scm.com/)
- **Braintree account** (for payment processing) - [Sign up here](https://www.braintreepayments.com/)

### Step-by-Step Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rida0704/Organ.git
   cd Organ/OrganBridge
   ```

2. **Install all dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install server dependencies
   cd server
   npm install
   
   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Environment Setup**

   **Server Environment** (`server/.env`):
   ```env
   # Database Configuration
   DATABASE=mongodb+srv://your_username:your_password@cluster.mongodb.net/OrganBridge
   
   # Server Configuration
   PORT=8000
   NODE_ENV=development
   
   # Braintree Payment Gateway Credentials
   BRAINTREE_MERCHANT_ID=your_merchant_id
   BRAINTREE_PUBLIC_KEY=your_public_key
   BRAINTREE_PRIVATE_KEY=your_private_key
   
   # JWT Secret
   JWT_SECRET=your_jwt_secret_key
   ```

   **Client Environment** (`client/.env`):
   ```env
   REACT_APP_API_URL=http://localhost:8000
   ```

   > **Note**: Copy `server/env-template.txt` to `server/.env` and fill in your actual values.

4. **Database Setup**
   ```bash
   # Add sample data to the database
   node add-sample-data.js
   ```

5. **Start the application**
   ```bash
   # Start backend server
   cd server
   npm start
   
   # Start frontend (in new terminal)
   cd client
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## 🔑 Test Accounts

After running the sample data script, you can use these accounts:

- **Admin**: `admin@organease.com` / `password`
- **User**: `hospital@test.com` / `password`

## 💳 Braintree Payment Setup

### Getting Braintree Credentials

1. **Create Braintree Account**
   - Visit [Braintree Payments](https://www.braintreepayments.com/)
   - Sign up and complete merchant application

2. **Get API Credentials**
   - Log into Braintree Dashboard
   - Navigate to Settings → API → API Keys
   - Copy your Merchant ID, Public Key, and Private Key

3. **Environment Configuration**
   ```env
   BRAINTREE_MERCHANT_ID=your_merchant_id
   BRAINTREE_PUBLIC_KEY=your_public_key
   BRAINTREE_PRIVATE_KEY=your_private_key
   ```

4. **Environment Selection**
   - **Sandbox**: For testing (no real money)
   - **Production**: For live transactions

   Update in `server/controller/braintree.js`:
   ```javascript
   environment: braintree.Environment.Sandbox  // or Production
   ```

## 📊 Database Schema

### Users Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin/user),
  phone: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Categories Collection
```javascript
{
  name: String,
  description: String,
  image: String,
  status: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Products Collection
```javascript
{
  name: String,
  description: String,
  price: Number,
  quantity: Number,
  category: ObjectId (ref: Category),
  images: [String],
  status: Boolean,
  reviews: [{
    user: ObjectId,
    rating: Number,
    comment: String,
    date: Date
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  user: ObjectId (ref: User),
  products: [{
    product: ObjectId (ref: Product),
    quantity: Number,
    price: Number
  }],
  totalAmount: Number,
  status: String,
  paymentInfo: {
    method: String,
    transactionId: String,
    status: String
  },
  shippingAddress: {
    address: String,
    city: String,
    state: String,
    zipCode: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 Authentication & Security

### JWT Authentication
- **Token-based authentication** for secure API access
- **Automatic token refresh** mechanism
- **Protected routes** for admin and user areas
- **Role-based access control**

### Password Security
- **bcrypt hashing** for password encryption
- **Salt rounds** for enhanced security
- **Password validation** requirements

### API Security
- **CORS configuration** for cross-origin requests
- **Input validation** and sanitization
- **Rate limiting** protection
- **Error handling** without sensitive data exposure

## 🎨 UI/UX Features

### Design System
- **Modern, clean design** with Tailwind CSS
- **Responsive layout** for all device sizes
- **Consistent color scheme** and typography
- **Smooth animations** and transitions

### User Experience
- **Intuitive navigation** with breadcrumbs
- **Loading states** and progress indicators
- **Error handling** with user-friendly messages
- **Form validation** with real-time feedback
- **Accessibility features** for better usability

### Interactive Components
- **Dynamic search** with autocomplete
- **Real-time cart updates**
- **Wishlist management**
- **Order tracking** with status updates



## 📱 API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/signin` - User login
- `GET /api/signout` - User logout

### Products
- `GET /api/product/all-product` - Get all products
- `POST /api/product/add-product` - Add new product (Admin)
- `POST /api/product/single-product` - Get product details
- `POST /api/product/update-product` - Update product (Admin)
- `POST /api/product/delete-product` - Delete product (Admin)

### Categories
- `GET /api/category/all-category` - Get all categories
- `POST /api/category/add-category` - Add new category (Admin)
- `POST /api/category/update-category` - Update category (Admin)
- `POST /api/category/delete-category` - Delete category (Admin)

### Orders
- `GET /api/order/all-order` - Get all orders (Admin)
- `POST /api/order/create-order` - Create new order
- `POST /api/order/update-order` - Update order status (Admin)
- `GET /api/order/user-orders` - Get user orders

### Braintree Payment
- `POST /api/braintree/get-token` - Generate payment token
- `POST /api/braintree/payment` - Process payment

### User Management
- `GET /api/user/profile` - Get user profile
- `POST /api/user/update-profile` - Update user profile
- `POST /api/user/change-password` - Change password

## 🛠️ Available Scripts

### Root Directory
```bash
npm run install-all    # Install all dependencies
npm run dev           # Run both frontend and backend
npm run server       # Run only backend server
npm run client       # Run only frontend
npm run build        # Build frontend for production
```

### Server Directory
```bash
npm start           # Run server in production mode
npm run start:dev   # Run server with nodemon
```

### Client Directory
```bash
npm start          # Run React development server
npm run build      # Build for production
npm test           # Run tests
```

## 🔧 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 8000
npx kill-port 8000

# Kill process on port 3000
npx kill-port 3000
```

**Database Connection Issues**
1. Check internet connection (MongoDB Atlas requires internet)
2. Verify connection string in `server/.env`
3. Ensure MongoDB Atlas cluster is running

**Payment Processing Issues**
1. Verify Braintree credentials in environment variables
2. Check if using correct environment (Sandbox/Production)
3. Ensure payment method is supported

**Frontend Not Loading**
1. Check if backend is running on correct port
2. Verify `client/.env` has correct API URL
3. Check browser console for errors

### Performance Optimization

**Database Optimization**
- Use indexes on frequently queried fields
- Implement pagination for large datasets
- Use aggregation pipelines for complex queries

**Frontend Optimization**
- Implement lazy loading for components
- Use React.memo for expensive components
- Optimize images and assets

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Test thoroughly**
5. **Commit your changes**
   ```bash
   git commit -m "Add your feature description"
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Create a Pull Request**

### Code Style Guidelines
- Use consistent indentation (2 spaces)
- Follow ESLint configuration
- Write meaningful commit messages
- Add comments for complex logic

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Rida Khuraishi**
- GitHub: [@Rida0704](https://github.com/Rida0704)
- LinkedIn: [Rida Khuraishi](https://linkedin.com/in/ridakhuraishi)

## 🙏 Acknowledgments

- **React.js community** for the amazing framework
- **Express.js team** for the robust backend framework
- **MongoDB Atlas** for cloud database services
- **Render** for reliable hosting platform
- **Braintree** for secure payment processing
- **Tailwind CSS** for the utility-first CSS framework


## 📞 Support

If you encounter any issues or have questions:

1. **Check the documentation** - Most issues are covered here
2. **Search existing issues** - Your problem might already be solved
3. **Create a new issue** - Provide detailed information about your problem
4. **Contact the author** - For urgent or complex issues

### Issue Template
When creating an issue, please include:
- **Description** of the problem
- **Steps to reproduce**
- **Expected vs actual behavior**
- **Environment details** (OS, Node.js version, etc.)
- **Screenshots** if applicable

---

**Note**: This is a demonstration project for organ transplantation marketplace. In real-world applications, strict medical regulations, ethical considerations, and legal compliance must be followed. This project is for educational and demonstration purposes only.

**Happy Coding! 🎉** 