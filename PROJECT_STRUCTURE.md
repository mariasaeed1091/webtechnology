# Project Structure & File Organization

Complete folder structure and file descriptions for TechNotes application.

## Complete Directory Tree

```
technotes/
│
├── server/                    # Node.js + Express Backend
│   ├── package.json          # Server dependencies and scripts
│   ├── .env.example          # Example environment variables
│   ├── .gitignore            # Git ignore rules
│   ├── server.js             # Main server entry point
│   │
│   ├── config/
│   │   └── database.js       # MongoDB connection configuration
│   │
│   ├── models/               # Mongoose schemas
│   │   ├── User.js           # User model (authentication)
│   │   ├── Customer.js       # Customer information
│   │   ├── RepairRequest.js  # Repair request tracking
│   │   └── ServiceRecord.js  # Service and invoice records
│   │
│   ├── controllers/          # Business logic layer
│   │   ├── authController.js       # Authentication logic
│   │   ├── customerController.js   # Customer CRUD operations
│   │   ├── repairRequestController.js  # Repair request operations
│   │   └── serviceController.js    # Service record operations
│   │
│   ├── routes/               # API route definitions
│   │   ├── authRoutes.js     # /api/auth endpoints
│   │   ├── customerRoutes.js # /api/customers endpoints
│   │   ├── repairRoutes.js   # /api/repairs endpoints
│   │   └── serviceRoutes.js  # /api/services endpoints
│   │
│   ├── middleware/           # Express middleware
│   │   ├── auth.js           # JWT authentication & authorization
│   │   └── errorHandler.js   # Global error handling
│   │
│   └── seed/                 # Database seeding
│       └── seedData.js       # Sample data for testing
│
├── client/                   # React Frontend
│   ├── package.json         # Frontend dependencies and scripts
│   ├── .env.example         # Example environment variables
│   ├── .gitignore           # Git ignore rules
│   │
│   ├── public/              # Static files
│   │   └── index.html       # HTML entry point
│   │
│   └── src/                 # React source code
│       ├── index.js         # React app entry point
│       ├── App.js           # Main App component with routing
│       │
│       ├── pages/           # Page components
│       │   ├── Login.js            # Login page with demo buttons
│       │   ├── Dashboard.js        # Overview and statistics
│       │   ├── Customers.js        # Customer management
│       │   ├── RepairRequests.js   # Repair request management
│       │   └── Services.js         # Service history and revenue
│       │
│       ├── components/      # Reusable UI components
│       │   ├── Navbar.js           # Navigation bar
│       │   ├── CustomerForm.js     # Add/edit customer form
│       │   ├── RepairRequestForm.js # Add/edit repair form
│       │   └── StatusUpdateForm.js  # Update repair status
│       │
│       ├── context/         # React Context for state management
│       │   ├── AuthContext.js      # Authentication state
│       │   ├── CustomerContext.js  # Customer state
│       │   └── RepairContext.js    # Repair state
│       │
│       ├── services/        # API communication
│       │   ├── api.js              # Axios instance with interceptors
│       │   └── apiService.js       # API wrapper functions
│       │
│       └── utils/           # Helper functions
│           └── helpers.js          # Formatting, validation, utilities
```

#### Models (models/)

```
User.js
├── Fields: username, email, passwordHash, role, isActive
├── Methods: comparePassword() for authentication
└── Pre-save hook: Auto-hashes passwords with bcrypt

Customer.js
├── Fields: name, email, phone, address, notes, registeredDate
└── Relationships: One-to-many with RepairRequests

RepairRequest.js
├── Fields: customerId, deviceType, issue, dates, status, priority
├── Relationships: References Customer and User (technician)
└── Features: Track parts, costs, technician notes

ServiceRecord.js
├── Fields: customerId, repairRequestId, parts, costs, invoiceNumber
├── Relationships: References Customer and RepairRequest
└── Features: Payment tracking, invoice generation
```

#### Controllers (controllers/)

```
authController.js - Authentication logic
├── register() - Create new user account
├── login() - Authenticate user
├── refreshTokenController() - Refresh JWT tokens
└── getCurrentUser() - Get authenticated user info

customerController.js - Customer CRUD
├── getAllCustomers() - Get all with search
├── getCustomer() - Get single customer
├── createCustomer() - Add new customer
├── updateCustomer() - Edit customer
└── deleteCustomer() - Remove customer (admin only)

repairRequestController.js - Repair management
├── getAllRepairRequests() - Get all with filters
├── getRepairRequest() - Get single repair
├── createRepairRequest() - Create new repair
├── updateRepairRequest() - Update repair/status
├── deleteRepairRequest() - Delete repair (admin)
└── getDashboardStats() - Get statistics

serviceController.js - Service records
├── getAllServiceRecords() - Get all services
├── getServiceRecord() - Get single service
├── createServiceRecord() - Create service record
├── updateServiceRecord() - Update service
├── deleteServiceRecord() - Delete service (admin)
└── getCustomerServiceHistory() - Get customer's history
```

#### Routes (routes/)

```
authRoutes.js
├── POST /register - Register user
├── POST /login - Login user
├── POST /refresh-token - Refresh token
└── GET /me - Get current user (auth required)

customerRoutes.js
├── GET / - Get all customers (auth required)
├── POST / - Create customer
├── GET /:id - Get single customer
├── PUT /:id - Update customer
└── DELETE /:id - Delete customer (admin only)

repairRoutes.js
├── GET / - Get all repairs with filters
├── GET /stats/dashboard - Get statistics
├── POST / - Create repair request
├── GET /:id - Get single repair
├── PUT /:id - Update repair
└── DELETE /:id - Delete repair (admin only)

serviceRoutes.js
├── GET / - Get all service records
├── GET /customer/:id - Get customer history
├── POST / - Create service record
├── GET /:id - Get single service
├── PUT /:id - Update service
└── DELETE /:id - Delete service (admin only)
```

#### Middleware (middleware/)

```
auth.js
├── authMiddleware() - Verify JWT token
└── roleMiddleware() - Check user role permissions

errorHandler.js - Global error handling
└── Catches and formats errors for client
```

#### Seed Data (seed/)

```
seedData.js - Database initialization
├── Creates test users (admin, technicians)
├── Creates sample customers
├── Creates sample repairs
├── Creates sample services
└── Prints demo credentials
```

### Client Files

#### Main App Files

```
index.js - React entry point
└── Renders App component into DOM root

App.js - Main application component
├── Sets up theme with Material-UI
├── Wraps app with providers (Auth, Customer, Repair)
├── Defines all routes
├── Implements route protection
└── Sets up navigation structure
```

#### Pages (src/pages/)

```
Login.js - Authentication page
├── Email/password login form
├── Demo credential buttons
├── Error display
└── Redirects to dashboard on success

Dashboard.js - Home page
├── Statistics cards (pending, in-progress, etc.)
├── Quick action buttons
├── Navigation shortcuts
└── Real-time stats from API

Customers.js - Customer management
├── Table view of all customers
├── Search functionality
├── Add/edit/delete buttons
├── Form modal
└── Confirmation dialogs

RepairRequests.js - Repair management
├── Table with repair details
├── Status filtering
├── Add/edit buttons
├── Status update modal
└── Delete confirmation

Services.js - Service history
├── Table of completed services
├── Search functionality
├── Revenue calculation
└── Payment status display
```

#### Components (src/components/)

```
Navbar.js - Navigation bar
├── Logo/branding
├── Navigation links
├── User info display
├── Logout button
├── Mobile drawer menu
└── Responsive layout

CustomerForm.js - Add/Edit customer
├── Text inputs for customer info
├── Address fields
├── Form validation
├── Submit handling
└── Error display

RepairRequestForm.js - Add/Edit repair
├── Customer autocomplete
├── Device type dropdown
├── Issue description
├── Date fields
├── Priority and cost
└── Submit handling

StatusUpdateForm.js - Update repair status
├── Status dropdown
├── Technician notes
├── Actual cost field
└── Update handling
```

#### Context (src/context/)

```
AuthContext.js - Authentication state
├── User state
├── Loading/error states
├── login() function
├── register() function
├── logout() function
├── checkAuth() function
└── useAuth() hook

CustomerContext.js - Customer data state
├── Customers array
├── Loading/error states
├── fetchAll() function
├── getById() function
├── create() function
├── update() function
├── deleteCustomer() function
└── useCustomer() hook

RepairContext.js - Repair data state
├── Repairs array
├── Statistics state
├── Loading/error states
├── fetchAll() function
├── create() function
├── update() function
├── deleteRepair() function
├── fetchStats() function
└── useRepair() hook
```

#### Services (src/services/)

```
api.js - Axios configuration
├── Creates axios instance
├── Sets base URL
├── Adds auth interceptor (token)
├── Implements token refresh
└── Handles 401 errors

apiService.js - API wrapper functions
├── authService (login, register, getCurrentUser)
├── customerService (CRUD operations)
├── repairService (CRUD + stats)
└── serviceService (CRUD + history)
```

#### Utils (src/utils/)

```
helpers.js - Utility functions
├── validateEmail() - Email validation
├── validatePhone() - Phone validation
├── formatDate() - Date formatting
├── formatCurrency() - Money formatting
├── getStatusColor() - Status styling
├── getStatusLabel() - Status display
└── getPriorityColor() - Priority styling
```

## Data Flow Architecture

### Authentication Flow

```
Login Form → authService.login() → API → JWT Token → localStorage → Navbar updates
```

### Customer Management Flow

```
CustomerForm → customerService.create() → API → CustomerContext → Customers page updates
```

### Repair Workflow

```
RepairRequestForm → create() → API → RepairContext → RepairRequests page
                    ↓
           Status Update Form → update() → API → RepairContext updates
                    ↓
           Create Service Record → serviceService.create() → Invoice generated
```

## Key Dependencies

### Server

- **express**: Web framework
- **mongoose**: MongoDB ORM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT tokens
- **cors**: Cross-origin requests
- **dotenv**: Environment variables

### Client

- **react**: UI library
- **react-router-dom**: Client routing
- **@mui/material**: Component library
- **axios**: HTTP client
- **date-fns**: Date utilities

## Database Schema Overview

### Users Collection

```javascript
{
  username: String (unique),
  email: String (unique),
  passwordHash: String (hashed),
  role: String (enum: 'admin', 'technician'),
  isActive: Boolean
}
```

### Customers Collection

```javascript
{
  name: String,
  email: String,
  phone: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String
  },
  notes: String,
  registeredDate: Date
}
```

### RepairRequests Collection

```javascript
{
  customerId: ObjectId (ref: Customer),
  deviceType: String (enum: laptop, desktop, phone, tablet, other),
  issueDescription: String,
  dateReceived: Date,
  expectedCompletionDate: Date,
  actualCompletionDate: Date,
  status: String (enum: pending, in-progress, completed, delivered),
  priority: String (enum: low, medium, high),
  assignedTo: ObjectId (ref: User),
  technicianNotes: String,
  parts: Array,
  estimatedCost: Number,
  actualCost: Number
}
```

### ServiceRecords Collection

```javascript
{
  customerId: ObjectId (ref: Customer),
  repairRequestId: ObjectId (ref: RepairRequest),
  serviceDate: Date,
  partsUsed: Array,
  laborCost: Number,
  totalCost: Number,
  invoiceNumber: String (unique),
  paymentStatus: String (enum: paid, unpaid, partial),
  notes: String
}
```

## Permissions Matrix

| Action          | Admin | Technician |
| --------------- | ----- | ---------- |
| View Dashboard  | ✅    | ✅         |
| Create Customer | ✅    | ✅         |
| Edit Customer   | ✅    | ✅         |
| Delete Customer | ✅    | ❌         |
| Create Repair   | ✅    | ✅         |
| Update Repair   | ✅    | ✅         |
| Delete Repair   | ✅    | ❌         |
| Create Service  | ✅    | ✅         |
| Update Service  | ✅    | ✅         |
| Delete Service  | ✅    | ❌         |
| View Reports    | ✅    | ✅         |
| Manage Users    | ✅    | ❌         |
