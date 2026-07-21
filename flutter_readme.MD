# Travgo Mobile Application (Flutter)
# Production Ready Flutter App Specification Document

Version: 1.0
Project: Travgo Tour & Travel Mobile Application
Platform: Android + iOS
Backend: Existing Express.js + MySQL Backend
Admin Panel: Existing Web Admin Panel
Architecture: Shared API Architecture

---

# Project Objective

Develop a production-ready Flutter mobile application named "Travgo" using the existing Express.js and MySQL backend infrastructure.

The Flutter application must reuse the existing APIs and database used by the website.

The application must follow the exact UI/UX style provided in the uploaded Travgo design reference.

The final application must be responsive, scalable, maintainable, and ready for Play Store and App Store deployment.

---

# Important Development Rules

## Rule 1 - No Separate Backend

The Flutter application must NOT create a new backend.

Use the existing:

- Express.js Backend
- MySQL Database
- Authentication System
- Payment System
- Booking System

Reuse all existing APIs.

If an API is missing, create the missing endpoint inside the existing backend only.

---

## Rule 2 - Shared Database

Website, Mobile App, and Admin Panel must share the same MySQL database.

Example:

Website Booking
↓

Database Updated
↓

Mobile App Updated
↓

Admin Panel Updated

Everything must remain synchronized.

---

## Rule 3 - Single Admin Panel

The existing admin panel must manage both website and mobile application data.

No separate admin panel should be developed.

---

# UI/UX Requirements (Strict)

## Design Compliance

The Flutter application UI must match the uploaded Travgo design as closely as possible.

Required Match:

- Splash Screen
- Onboarding Screens
- Login Screen
- Signup Screen
- OTP Screen
- Forgot Password
- Success Popup
- Language Selection
- Buttons
- Colors
- Typography
- Card Styles
- Border Radius
- Icons
- Animations

Target Match Accuracy:

95% - 100%

Do NOT redesign screens.

Only optimize for responsiveness where necessary.

---

# Color Theme

Primary Color

```dart
Color(0xFF2196F3)
```

Secondary Color

```dart
Color(0xFF42A5F5)
```

Background

```dart
Color(0xFFFFFFFF)
```

Success Color

```dart
Color(0xFF4CAF50)
```

Error Color

```dart
Color(0xFFE53935)
```

---

# Splash Screen

Features:

- Travgo Logo
- App Name
- Smooth Fade Animation
- Loading Indicator
- Auto Navigation

Duration:

2-3 Seconds

---

# Onboarding Screens

Screen 1

Best Travel Destinations

Screen 2

Meet The Needs Of The Holiday

Screen 3

Go On Holiday With A Smile

Features:

- Carousel Slider
- Skip Button
- Next Button
- Dot Indicators
- Smooth Animation

Store completion state in SharedPreferences.

---

# Authentication Module

## Login

Fields:

- Email
- Password

Buttons:

- Login
- Continue With Google
- Continue With Apple

Features:

- Remember Login
- JWT Authentication
- API Integration
- Validation

---

## Register

Fields:

- First Name
- Last Name
- Email
- Phone Number
- Password
- Confirm Password

Features:

- API Integration
- Validation
- Error Handling

---

## OTP Verification

Features:

- 4 Digit OTP
- Resend OTP
- Countdown Timer
- Auto Focus Inputs

---

## Forgot Password

Features:

- Email Input
- OTP Verification
- New Password
- Confirm Password

---

## Success Dialog

Exact UI from reference image.

Includes:

- Circular Green Checkmark
- Success Message
- Continue Button

---

# Home Module

Homepage Sections

1. Hero Banner Slider
2. Search Section
3. Featured Packages
4. Popular Destinations
5. Featured Hotels
6. Flight Deals
7. Train Deals
8. Cab Services
9. Testimonials
10. Travel Blogs
11. FAQs
12. Newsletter

All content must be fetched dynamically via API.

---

# Tour Packages Module

Features:

- Package Listing
- Search
- Filters
- Sorting
- Package Details
- Wishlist
- Share Package
- Booking

---

# Hotels Module

Features:

- Hotel Listing
- Hotel Details
- Room Selection
- Gallery
- Amenities
- Reviews
- Booking

---

# Flights Module

Features:

- Flight Search
- Flight Listing
- Flight Details
- Passenger Information
- Booking

---

# Trains Module

Features:

- Train Search
- Train Listing
- Seat Availability
- Booking

---

# Cabs Module

Features:

- Cab Search
- Cab Listing
- Cab Details
- Driver Information
- Booking

---

# Booking Module

Features:

- Booking History
- Booking Details
- Booking Status
- Download Invoice
- Cancel Booking

Statuses:

- Pending
- Confirmed
- Completed
- Cancelled

---

# Payment Module

Payment Gateway:

- Razorpay

Future Support:

- PayU

Features:

- Order Creation
- Payment Verification
- Payment Success
- Payment Failure
- Retry Payment

---

# Wishlist Module

Features:

- Add Wishlist
- Remove Wishlist
- View Wishlist

---

# User Profile Module

Features:

- Update Profile
- Change Password
- Booking History
- Wishlist
- Logout

---

# Language Module

Language Selection Screen

Languages:

- English
- Hindi
- Indonesian
- Chinese
- German
- French

Use Flutter Localization.

---

# Notification Module

Firebase Cloud Messaging (FCM)

Notification Types:

- Booking Updates
- Promotional Offers
- Coupons
- Flight Alerts
- Hotel Alerts
- Tour Updates
- System Notifications

---

# Admin Panel Responsibilities

Admin Panel must manage:

- Users
- App Users
- Website Users
- Packages
- Hotels
- Rooms
- Flights
- Trains
- Cabs
- Vehicles
- Destinations
- Countries
- States
- Cities
- Coupons
- Payments
- Bookings
- Blogs
- FAQs
- Testimonials
- Contact Requests
- Gallery
- Notifications
- Languages
- App Settings
- Splash Screen
- Onboarding Screens
- Mobile Banners
- Website Banners
- Reviews
- SEO Content
- Support Information

Changes made from admin must reflect instantly in both website and mobile application.

---

# App Configuration Module

Admin should be able to manage:

- App Version
- Maintenance Mode
- Force Update
- Splash Screen
- Languages
- Theme
- Primary Color
- Secondary Color
- Enable Login
- Enable OTP
- Enable Google Login
- Enable Apple Login
- Enable Razorpay
- Enable PayU
- Support Email
- Support Number
- Privacy Policy
- Terms & Conditions

---

# API Integration

Use:

```yaml
Dio
```

Requirements:

- Base API Service
- Interceptors
- JWT Handling
- Error Handling
- Retry Logic
- Timeout Handling

---

# State Management

Use:

```yaml
Provider
```

or

```yaml
BLoC
```

Preferred:

Provider

Requirements:

- Clean Architecture
- Repository Pattern
- Separation Of Concerns

---

# Loading States

Required Everywhere

Use:

- Shimmer Loading
- Skeleton Screens
- Circular Progress Indicator

Never show blank screens.

---

# Error Handling

Requirements:

- Offline Screen
- Retry Button
- API Error Screen
- Timeout Screen

Application must never crash.

---

# Responsiveness Requirements

Mandatory:

- No RenderFlex Overflow
- No Bottom Overflow
- No Pixel Overflow
- No Yellow Black Warning Bars

Support:

- Android Phones
- Android Tablets
- iPhones
- iPads
- Portrait Mode
- Landscape Mode
- Notch Devices

Use:

- MediaQuery
- LayoutBuilder
- flutter_screenutil
- SafeArea

---

# Flutter Packages

```yaml
dio:
provider:
flutter_screenutil:
go_router:
cached_network_image:
flutter_svg:
shared_preferences:
flutter_secure_storage:
firebase_core:
firebase_messaging:
razorpay_flutter:
shimmer:
internet_connection_checker_plus:
logger:
intl:
image_picker:
permission_handler:
url_launcher:
```

Use latest stable versions only.

No deprecated packages.

---

# Project Structure

```bash
lib/

core/
├── constants/
├── config/
├── theme/
├── network/
├── services/
├── widgets/

models/

repositories/

providers/

routes/

screens/

├── splash/
├── onboarding/
├── auth/
├── home/
├── packages/
├── hotels/
├── flights/
├── trains/
├── cabs/
├── bookings/
├── wishlist/
├── profile/
├── notifications/
├── language/
├── settings/

main.dart
```

---

# Security Requirements

Implement:

- JWT Authentication
- Secure Token Storage
- API Authorization
- Request Validation
- Input Sanitization
- SSL Ready Configuration

---

# Performance Requirements

Requirements:

- Fast App Startup
- Lazy Loading
- Pagination
- Cached Images
- Optimized API Calls

Target:

- Smooth 60 FPS UI
- Low Memory Usage

---

# Deployment Requirements

Application must compile successfully with:

```bash
flutter pub get
flutter run
```

No:

- Build Errors
- Dependency Conflicts
- Deprecated APIs
- Missing Plugins

Must work on:

- Android
- iOS

---

# Final Architecture

                    Admin Panel
                         │
         ┌───────────────┼───────────────┐
         │               │               │
         │               │               │
      Website       Flutter App       APIs
         │               │               │
         └───────────────┼───────────────┘
                         │
                  Express.js Backend
                         │
                      MySQL

---

# Success Criteria

The project will be considered complete only if:

✓ Flutter UI matches provided Travgo design.

✓ Mobile App uses existing Express.js APIs.

✓ Website and Mobile App share same database.

✓ Admin controls both platforms.

✓ No UI overflow issues.

✓ No compilation errors.

✓ Razorpay integration works.

✓ Notifications work.

✓ Responsive on all devices.

✓ Production-ready code quality achieved.

---

Project Name: Travgo Mobile Application

Status: Ready For Development

Technology: Flutter + Existing Express.js Backend + MySQL

Target: Production Deployment