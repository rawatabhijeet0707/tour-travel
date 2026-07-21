# Travgo - Tour & Travel Booking System

## Project Overview
Travgo is a comprehensive tour and travel booking platform that allows users to browse tour packages, book hotels, flights, trains, and cabs, manage their bookings, and update their profiles. The system includes both a React frontend and Express backend with MySQL database. Admin can manage all content including flights, trains, and cabs through the admin panel.

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Routing**: React Router DOM

### Backend
- **Framework**: Express.js
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **File Upload**: Multer
- **Security**: Helmet, CORS, Bcrypt
- **Payment**: Razorpay
- **Logging**: Morgan
- **Environment**: dotenv

## Features Implemented

### 1. User Authentication
- User registration with email and password
- User login with JWT token generation
- Protected routes for authenticated users
- User profile management (update name, email, phone)
- Logout functionality

### 2. Tour Packages
- Browse available tour packages
- Package details with images, pricing, duration
- Package categories and destinations
- Add packages to wishlist
- Book tour packages

### 3. Hotel Booking System
- Browse hotels with images, ratings, and pricing
- View available rooms for each hotel
- Room types: Standard, Deluxe, Suite, Premium Suite
- Date selection for check-in/check-out
- Guest count selection
- Automatic price calculation based on nights
- Razorpay payment integration
- Direct booking fallback if payment fails
- Booking confirmation with payment details

### 4. Flight Booking System
- Search flights by origin, destination, and date
- Browse available flights with airline details
- Flight number, departure/arrival times display
- Price per passenger and seats available
- Multi-passenger booking support
- Razorpay payment integration
- Admin-configurable flight management

### 5. Train Booking System
- Search trains by origin, destination, and date
- Browse available trains with train details
- Train number, name, type (express, superfast, etc.)
- Duration, departure/arrival times display
- Classes available information
- Price per passenger and seats available
- Multi-passenger booking support
- Razorpay payment integration
- Admin-configurable train management

### 6. Cab Booking System
- Search cabs by pickup and drop locations
- Browse available cabs with vehicle details
- Cab type, vehicle model, driver information
- Distance and price per kilometer
- Capacity and features display
- Pickup time selection
- Automatic total price calculation
- Razorpay payment integration
- Admin-configurable cab management

### 7. User Dashboard
- View personal profile information
- Update profile details (name, email, phone)
- View recent bookings
- Booking status indicators (confirmed, pending, completed)
- Hotel bookings with hotel name, room type, dates
- Tour package bookings
- Flight bookings with flight details
- Train bookings with train details
- Cab bookings with cab details
- Booking history with full details

### 8. Booking Management
- Create bookings for hotels, packages, flights, trains, and cabs
- View booking history
- Booking status tracking
- Payment method tracking (razorpay, direct)
- Payment ID storage for Razorpay transactions

### 9. Contact Page
- Contact form with validation
- Contact information display
- Professional images and design
- Message submission to backend

### 10. Admin Features
- User management (CRUD operations)
- Package management
- Hotel management
- Flight management (admin-configurable)
- Train management (admin-configurable)
- Cab management (admin-configurable)
- Booking management
- Blog management
- Gallery management
- Testimonials management
- Site settings management

## Database Schema

### User Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  firstName: STRING
  lastName: STRING
  email: STRING (Unique)
  password: STRING (Hashed)
  role: STRING
  phone: STRING
  createdAt: DATE
  updatedAt: DATE
}
```

### Hotel Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  name: STRING
  address: STRING
  rating: FLOAT
  pricePerNight: FLOAT
  image: STRING
  description: TEXT
  createdAt: DATE
  updatedAt: DATE
}
```

### HotelRoom Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  roomType: STRING
  pricePerNight: FLOAT
  hotelId: INTEGER (Foreign Key to Hotel)
  createdAt: DATE
  updatedAt: DATE
}
```

### Booking Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  userId: INTEGER (Foreign Key to User)
  packageId: INTEGER (Foreign Key to Package, Nullable)
  flightId: INTEGER (Foreign Key to Flight, Nullable)
  hotelId: INTEGER (Foreign Key to Hotel, Nullable)
  hotelRoomId: INTEGER (Foreign Key to HotelRoom, Nullable)
  checkInDate: DATE (Nullable)
  checkOutDate: DATE (Nullable)
  bookingDate: DATE
  totalAmount: FLOAT
  status: STRING (confirmed, pending, completed)
  paymentId: STRING (Nullable)
  paymentMethod: STRING (razorpay, direct, Nullable)
  createdAt: DATE
  updatedAt: DATE
}
```

### Package Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  title: STRING
  description: TEXT
  price: FLOAT
  duration: INTEGER
  image: STRING
  categoryId: INTEGER (Foreign Key to Category)
  createdAt: DATE
  updatedAt: DATE
}
```

### Flight Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  airline: STRING
  flightNumber: STRING
  origin: STRING
  destination: STRING
  departureTime: DATE
  arrivalTime: DATE
  price: FLOAT
  seatsAvailable: INTEGER
  image: STRING
  status: ENUM ('active', 'inactive')
  createdAt: DATE
  updatedAt: DATE
}
```

### Train Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  trainNumber: STRING
  trainName: STRING
  origin: STRING
  destination: STRING
  departureTime: DATE
  arrivalTime: DATE
  duration: STRING
  price: FLOAT
  seatsAvailable: INTEGER
  trainType: ENUM ('express', 'superfast', 'passenger', 'duronto', 'rajdhani', 'shatabdi')
  classesAvailable: STRING
  status: ENUM ('active', 'inactive')
  createdAt: DATE
  updatedAt: DATE
}
```

### Cab Model
```javascript
{
  id: INTEGER (Primary Key, Auto Increment)
  cabType: STRING
  vehicleModel: STRING
  driverName: STRING
  driverPhone: STRING
  source: STRING
  destination: STRING
  pickupTime: DATE
  dropoffTime: DATE
  distance: FLOAT
  pricePerKm: FLOAT
  totalPrice: FLOAT
  capacity: INTEGER
  features: STRING
  status: ENUM ('available', 'booked', 'maintenance')
  createdAt: DATE
  updatedAt: DATE
}
```

## API Endpoints

### Authentication
- `POST /api/public/register` - User registration
- `POST /api/public/login` - User login
- `GET /api/public/profile` - Get user profile (protected)
- `PUT /api/public/profile` - Update user profile (protected)

### Hotels
- `GET /api/public/hotels` - Get all hotels
- `GET /api/public/hotels/:id` - Get single hotel
- `GET /api/public/hotels/:id/rooms` - Get rooms for a hotel

### Flights
- `GET /api/public/flights` - Get all flights (with origin, destination, date filters)
- `GET /api/public/flights/:id` - Get single flight
- `POST /api/admin/flights` - Create flight (admin only)
- `PUT /api/admin/flights/:id` - Update flight (admin only)
- `DELETE /api/admin/flights/:id` - Delete flight (admin only)

### Trains
- `GET /api/public/trains` - Get all trains (with origin, destination, date filters)
- `GET /api/public/trains/:id` - Get single train
- `POST /api/admin/trains` - Create train (admin only)
- `PUT /api/admin/trains/:id` - Update train (admin only)
- `DELETE /api/admin/trains/:id` - Delete train (admin only)

### Cabs
- `GET /api/public/cabs` - Get all cabs (with source, destination filters)
- `GET /api/public/cabs/:id` - Get single cab
- `POST /api/admin/cabs` - Create cab (admin only)
- `PUT /api/admin/cabs/:id` - Update cab (admin only)
- `DELETE /api/admin/cabs/:id` - Delete cab (admin only)

### Bookings
- `POST /api/public/bookings` - Create booking (protected)
- `GET /api/public/bookings` - Get user bookings (protected)

### Payments
- `POST /api/public/payments/razorpay/create-order` - Create Razorpay order (protected)

### Packages
- `GET /api/public/packages` - Get all packages
- `GET /api/public/packages/:id` - Get single package

### Messages
- `POST /api/public/messages` - Submit contact form

### Wishlist
- `POST /api/public/wishlist` - Add to wishlist (protected)
- `GET /api/public/wishlist` - Get user wishlist (protected)
- `DELETE /api/public/wishlist/:id` - Remove from wishlist (protected)

## Project Structure

```
Tour-Travel/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   ├── AuthController.js
│   │   ├── BookingController.js
│   │   ├── HotelController.js
│   │   ├── PackageController.js
│   │   ├── UserController.js
│   │   ├── FlightController.js
│   │   ├── TrainController.js
│   │   └── CabController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Hotel.js
│   │   ├── HotelRoom.js
│   │   ├── Booking.js
│   │   ├── Package.js
│   │   └── ...
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── publicRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── flightRoutes.js
│   │   ├── trainRoutes.js
│   │   └── cabRoutes.js
│   ├── seeders/
│   │   └── seed.js              # Database seed data
│   ├── uploads/                 # File uploads directory
│   ├── server.js                # Main server file
│   ├── .env                     # Environment variables
│   └── package.json
├── website/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   └── Layout.jsx   # Main layout with navbar
│   │   │   └── ...
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── pages/
│   │   │   ├── Hotels.jsx       # Hotels listing and booking
│   │   │   ├── Flights.jsx      # Flights listing and booking
│   │   │   ├── Trains.jsx       # Trains listing and booking
│   │   │   ├── Cabs.jsx         # Cabs listing and booking
│   │   │   ├── Contact.jsx      # Contact page
│   │   │   ├── About.jsx        # About Us page
│   │   │   ├── Services.jsx     # Services page
│   │   │   ├── Partners.jsx     # Partners page
│   │   │   ├── Careers.jsx      # Careers page
│   │   │   ├── FAQ.jsx          # FAQ page
│   │   │   ├── Testimonials.jsx # Testimonials page
│   │   │   ├── PrivacyPolicy.jsx # Privacy Policy page
│   │   │   ├── TermsOfService.jsx # Terms of Service page
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── user/
│   │   │   │   ├── UserDashboard.jsx
│   │   │   │   └── BookingHistory.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.js          # Axios configuration
│   │   ├── utils/
│   │   │   └── razorpay.js     # Razorpay utility
│   │   └── ...
│   ├── .env                     # Environment variables
│   ├── index.html
│   └── package.json
└── PROJECT_SUMMARY.md
```

## Environment Variables

### Backend (.env)
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=tour_travel
JWT_SECRET=supersecretjwtkey
RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_HERE
RAZORPAY_KEY_SECRET=YOUR_SECRET_HERE
```

### Frontend (.env)
```
VITE_RAZORPAY_KEY_ID=rzp_test_YOUR_KEY_HERE
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MySQL Server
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

3. Configure database in `.env` file

4. Create MySQL database:
   ```sql
   CREATE DATABASE tour_travel;
   ```

5. Run database seeder:
   ```bash
   npm run seed
   ```

6. Start backend server:
   ```bash
   npm run dev
   ```

Backend will run on `http://localhost:5000`

### Frontend Setup
1. Navigate to website directory:
   ```bash
   cd website
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment in `.env` file

4. Start frontend server:
   ```bash
   npm run dev
   ```

Frontend will run on `http://localhost:5173`

## Key Features Highlight

### 1. Hotel Booking Flow
- Browse hotels → View rooms → Select dates → Pay → Confirm booking
- Automatic price calculation based on room type and nights
- Razorpay integration with fallback to direct booking
- Booking details stored with payment information

### 2. Flight Booking Flow
- Search flights by origin, destination, and date
- Browse available flights with airline details
- Select passengers → Pay → Confirm booking
- Automatic price calculation based on passengers
- Razorpay integration with payment tracking

### 3. Train Booking Flow
- Search trains by origin, destination, and date
- Browse available trains with train details
- Select passengers → Pay → Confirm booking
- Automatic price calculation based on passengers
- Razorpay integration with payment tracking

### 4. Cab Booking Flow
- Search cabs by pickup and drop locations
- Browse available cabs with vehicle details
- Select pickup time → Pay → Confirm booking
- Automatic price calculation based on distance
- Razorpay integration with payment tracking

### 5. User Dashboard
- Real-time user profile display
- Profile editing capabilities
- Booking history with detailed information
- Status indicators for all bookings
- Support for hotel, package, flight, train, and cab bookings

### 6. Authentication System
- JWT-based authentication
- Protected routes
- Token management
- User session handling

### 7. Responsive Design
- Mobile-friendly interface
- Modern UI with TailwindCSS
- Smooth animations with Framer Motion
- Professional color scheme
- Glassmorphism effects
- Gradient backgrounds

### 8. Admin Panel
- Full CRUD operations for flights, trains, and cabs
- User management
- Package and hotel management
- Booking management
- Content management (blogs, gallery, testimonials)

## Database Seeding

The seeder creates:
- 1 Admin user
- 3 Categories
- 3 Countries
- 3 Destinations
- 3 Tour Packages
- 6 Hotels
- 24 Hotel Rooms (4 per hotel)

## Payment Integration

### Razorpay Setup
1. Create Razorpay account at https://razorpay.com
2. Get API keys from Razorpay dashboard
3. Update keys in backend `.env` and frontend `.env` files
4. For testing, use test mode keys

### Payment Flow
1. User selects hotel and room
2. System creates Razorpay order
3. Razorpay modal opens for payment
4. On successful payment, booking is created
5. On failure/cancellation, direct booking is created as fallback

## Current Status

### Completed Features
✅ User authentication (register, login, logout)
✅ User profile management
✅ Hotel browsing and room viewing
✅ Hotel booking with date selection
✅ Flight browsing and booking
✅ Train browsing and booking
✅ Cab browsing and booking
✅ Razorpay payment integration for all services
✅ Booking history and dashboard
✅ Contact page with form
✅ About Us, Services, Partners, Careers, FAQ, Testimonials pages
✅ Privacy Policy and Terms of Service pages
✅ Navbar with 3-dot dropdown menu
✅ Footer with all page links
✅ Responsive design with glassmorphism effects
✅ Database seeding
✅ API endpoints for all features
✅ Admin-configurable flights, trains, and cabs

### Database Models Updated
✅ User model with phone field
✅ Booking model with hotel, flight, train, cab booking fields
✅ Booking model with payment tracking
✅ Hotel and HotelRoom associations
✅ Flight model with airline details
✅ Train model with train type and classes
✅ Cab model with driver and vehicle details

### Known Limitations
- Razorpay uses demo key (needs real key for production)
- Admin panel UI needs further development for flights, trains, cabs
- Real-time availability tracking not implemented

## Future Enhancements
- Complete flight booking system
- Review and rating system
- Advanced search and filters
- Email notifications for bookings
- Payment refund system
- Multi-language support
- Mobile app development

## Support
For issues or questions, refer to the code documentation or contact the development team.

---

**Project Name**: Travgo
**Version**: 1.0.0
**Last Updated**: July 2026
