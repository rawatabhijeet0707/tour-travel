# Phase 1 Analysis: Flutter App Backend API Analysis

## Date: July 14, 2026

---

## Existing Backend APIs Available

### Authentication APIs ✅
- `POST /api/public/register` - User registration
- `POST /api/public/login` - User login
- `GET /api/public/profile` - Get user profile (protected)
- `PUT /api/public/profile` - Update user profile (protected)

### Package APIs ✅
- `GET /api/public/packages` - Get packages with pagination, filters, sorting
- `GET /api/public/packages/:id` - Get single package details

### Hotel APIs ✅
- `GET /api/public/hotels` - Get all hotels
- `GET /api/public/hotels/:id` - Get single hotel details
- `GET /api/public/hotels/:id/rooms` - Get rooms for a hotel

### Flight APIs ✅
- `GET /api/public/flights` - Get flights with origin/destination filters
- `GET /api/public/flights/:id` - Get single flight details

### Train APIs ✅
- `GET /api/public/trains` - Get trains with filters
- `GET /api/public/trains/:id` - Get single train details

### Cab APIs ✅
- `GET /api/public/cabs` - Get cabs with source/destination filters
- `GET /api/public/cabs/:id` - Get single cab details

### Booking APIs ✅
- `POST /api/public/bookings` - Create booking (protected)
- `GET /api/public/bookings` - Get user bookings (protected)
- `POST /api/public/bookings/:id/cancel` - Cancel booking (protected)

### Payment APIs ✅
- `POST /api/public/payments/razorpay/create-order` - Create Razorpay order
- `POST /api/public/payments/razorpay/create-cart-order` - Create cart order
- `POST /api/public/payments/process-cart-payment` - Process cart payment
- `POST /api/public/payments/webhook` - Razorpay webhook
- `POST /api/public/payments/refund` - Refund payment

### Wishlist APIs ✅
- `POST /api/public/wishlist` - Add to wishlist (protected)
- `GET /api/public/wishlist` - Get user wishlist (protected)
- `DELETE /api/public/wishlist/:packageId` - Remove from wishlist (protected)

### Content APIs ✅
- `GET /api/public/categories` - Get categories
- `GET /api/public/destinations` - Get destinations
- `GET /api/public/countries` - Get countries
- `GET /api/public/blogs` - Get blogs
- `GET /api/public/blogs/:id` - Get single blog
- `GET /api/public/gallery` - Get gallery
- `GET /api/public/testimonials` - Get testimonials
- `GET /api/public/stats` - Get stats
- `GET /api/public/offers` - Get active offers
- `GET /api/public/site-settings` - Get site settings
- `POST /api/public/messages` - Submit contact message

### Additional APIs ✅
- `GET /api/public/vehicles` - Get vehicles
- `GET /api/public/tour-guides` - Get tour guides
- `GET /api/public/coupons` - Get active coupons

---

## Missing APIs Required for Flutter App ❌

### Authentication Missing APIs
1. `POST /api/public/send-otp` - Send OTP for email/phone verification
2. `POST /api/public/verify-otp` - Verify OTP code
3. `POST /api/public/forgot-password` - Initiate password reset
4. `POST /api/public/reset-password` - Reset password with token
5. `POST /api/public/change-password` - Change password (authenticated)
6. `POST /api/public/social-login` - Social login (Google/Apple)

### App Configuration Missing APIs
1. `GET /api/public/app-config` - Get app configuration (version, maintenance mode, etc.)
2. `GET /api/public/onboarding-screens` - Get onboarding screen content
3. `GET /api/public/languages` - Get supported languages
4. `GET /api/public/banners` - Get mobile banners

### Notification Missing APIs
1. `POST /api/public/fcm-token` - Register FCM token (authenticated)
2. `GET /api/public/notifications` - Get user notifications (authenticated)
3. `PUT /api/public/notifications/:id/read` - Mark notification as read
4. `DELETE /api/public/notifications/:id` - Delete notification

### Review System Missing APIs
1. `POST /api/public/reviews` - Submit review (authenticated)
2. `GET /api/public/reviews/:itemType/:itemId` - Get reviews for item
3. `PUT /api/public/reviews/:id` - Update review (authenticated)
4. `DELETE /api/public/reviews/:id` - Delete review (authenticated)

### Additional Missing APIs
1. `GET /api/public/states` - Get states by country
2. `GET /api/public/cities` - Get cities by state
3. `GET /api/public/faqs` - Get FAQs

---

## Database Models Available ✅

From backend analysis, the following models exist:
- User ✅
- Package ✅
- Hotel ✅
- HotelRoom ✅
- Flight ✅
- Train ✅
- Cab ✅
- Vehicle ✅
- Booking ✅
- Payment ✅
- Coupon ✅
- Wishlist ✅
- Category ✅
- Destination ✅
- Country ✅
- State ✅
- City ✅
- Blog ✅
- Gallery ✅
- Testimonial ✅
- Message ✅
- Stats ✅
- Offer ✅
- SiteSettings ✅
- TourGuide ✅

---

## Database Models Missing ❌

1. **Review** - For user reviews on packages, hotels, flights, etc.
2. **Notification** - For push notification management
3. **FCMToken** - For storing user FCM tokens
4. **AppConfig** - For app configuration management
5. **OnboardingScreen** - For onboarding content management
6. **Language** - For supported languages
7. **MobileBanner** - For mobile-specific banners

---

## Phase 1 Conclusion

### Summary
- **Available APIs**: 40+ endpoints covering core functionality
- **Missing APIs**: 15+ endpoints for advanced features
- **Available Models**: 25+ database models
- **Missing Models**: 7 database models

### Recommendations

#### Priority 1 (Critical for Flutter App)
1. Add OTP verification system (send-otp, verify-otp)
2. Add password reset functionality (forgot-password, reset-password)
3. Add app configuration API (app-config)
4. Add FCM token registration (fcm-token)

#### Priority 2 (Important for Complete Experience)
5. Add notification system APIs
6. Add review system APIs
7. Add mobile banners API
8. Add onboarding screens API

#### Priority 3 (Nice to Have)
9. Add social login integration
10. Add language selection backend support

### Implementation Strategy

Since the Flutter app needs to match the exact UI/UX from the design reference, I recommend:

1. **Phase 1 Complete** ✅ - Analysis done
2. **Phase 2** - Create Flutter project structure with existing APIs
3. **Phase 3** - Build authentication screens (may need to add missing OTP APIs)
4. **Phase 4** - Build remaining screens using existing APIs
5. **Phase 5** - Integrate Razorpay (already available)
6. **Phase 6** - Add missing APIs as needed during development
7. **Phase 7** - Add notification system
8. **Phase 8** - Final testing and optimization

### Next Steps

1. Create Flutter project structure
2. Configure required packages (dio, provider, flutter_screenutil, etc.)
3. Set up network layer with Dio
4. Implement authentication with existing APIs
5. Add missing APIs as needed during development

---

## Backend Configuration

### Base URL
- Development: `http://localhost:5000/api/public`
- Production: `https://your-domain.com/api/public`

### Authentication
- JWT Token-based authentication
- Token stored in Authorization header: `Bearer <token>`
- Token expires in 7 days

### Image Uploads
- Base URL for images: `http://localhost:5000/uploads/`
- Images stored in backend/uploads directory

---

## Flutter App Requirements Compliance

### ✅ Available
- Authentication (Register, Login, Profile)
- Tour Packages (List, Details, Filters)
- Hotels (List, Details, Rooms)
- Flights (List, Details, Search)
- Trains (List, Details, Search)
- Cabs (List, Details, Search)
- Bookings (Create, List, Cancel)
- Payments (Razorpay integration)
- Wishlist (Add, Remove, List)
- Content (Blogs, Gallery, Testimonials)

### ❌ Needs Implementation
- OTP Verification
- Forgot Password
- Reset Password
- App Configuration
- Notifications
- Reviews
- Social Login
- Language Selection

---

**Phase 1 Analysis Complete**
**Status**: Ready to proceed to Phase 2
**Date**: July 14, 2026
