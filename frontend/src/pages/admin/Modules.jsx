import React from 'react';
import CrudModule from '../../components/admin/CrudModule';

export const PackagesModule = () => (
  <CrudModule 
    title="Tour Packages" 
    endpoint="/packages" 
    columns={[
  { key: 'title', label: 'Title' },
  { key: 'price', label: 'Price (₹)' },
  { key: 'duration', label: 'Duration (Days)' },
  { key: 'rating', label: 'Rating' },
  { 
    key: 'image', 
    label: 'Image',
    render: (value) => value ? (
      <img 
        src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${value}`} 
        alt="Package" 
        className="w-12 h-12 object-cover rounded"
      />
    ) : 'No image'
  }
]}
    formFields={[
      { key: 'title', label: 'Title', required: true },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'price', label: 'Price', type: 'number', required: true },
      { key: 'duration', label: 'Duration (Days)', type: 'number', required: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number' },
      { key: 'image', label: 'Image', type: 'file' }
    ]}
  />
);
export const CategoriesModule = () => (
  <CrudModule 
    title="Categories" 
    endpoint="/categories" 
    columns={[
      { key: 'name', label: 'Name' },
      { key: 'description', label: 'Description' }
    ]}
    formFields={[
      { key: 'name', label: 'Name', required: true },
      { key: 'description', label: 'Description', type: 'textarea' }
    ]}
  />
);

export const DestinationsModule = () => (
  <CrudModule 
    title="Destinations" 
    endpoint="/destinations" 
    columns={[
      { key: 'city', label: 'City' },
      { key: 'country', label: 'Country' },
      { key: 'rating', label: 'Rating' }
    ]}
    formFields={[
      { key: 'city', label: 'City', required: true },
      { key: 'country', label: 'Country', required: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number' },
      { key: 'image', label: 'Image', type: 'file' }
    ]}
  />
);

export const HotelsModule = () => (
  <CrudModule 
    title="Hotels" 
    endpoint="/hotels" 
    columns={[
      { key: 'name', label: 'Hotel Name' },
      { key: 'address', label: 'Address' },
      { key: 'rating', label: 'Rating' }
    ]}
    formFields={[
      { key: 'name', label: 'Name', required: true },
      { key: 'address', label: 'Address' },
      { key: 'rating', label: 'Rating', type: 'number' },
      { key: 'image', label: 'Image', type: 'file' }
    ]}
  />
);

export const UsersModule = () => (
  <CrudModule 
    title="Users" 
    endpoint="/users" 
    columns={[
      { key: 'firstName', label: 'First Name' },
      { key: 'lastName', label: 'Last Name' },
      { key: 'email', label: 'Email' },
      { key: 'role', label: 'Role' },
      { key: 'phone', label: 'Phone' }
    ]}
    formFields={[
      { key: 'firstName', label: 'First Name', required: true },
      { key: 'lastName', label: 'Last Name' },
      { key: 'email', label: 'Email', type: 'email', required: true },
      { key: 'password', label: 'Password (leave blank to keep current)', type: 'password' },
      { key: 'role', label: 'Role', type: 'select', options: [{label: 'User', value: 'user'}, {label: 'Admin', value: 'admin'}] },
      { key: 'phone', label: 'Phone' }
    ]}
  />
);

export const BookingsModule = () => (
  <CrudModule 
    title="Bookings" 
    endpoint="/bookings" 
    columns={[
      { key: 'id', label: 'Booking ID' },
      { key: 'userId', label: 'User ID' },
      { key: 'packageId', label: 'Package ID' },
      { key: 'status', label: 'Status' },
      { key: 'totalAmount', label: 'Total Amount (₹)' },
      { key: 'bookingDate', label: 'Booking Date' }
    ]}
    formFields={[
      { key: 'userId', label: 'User ID', type: 'number', required: true },
      { key: 'packageId', label: 'Package ID', type: 'number' },
      { key: 'status', label: 'Status', type: 'select', options: [{label: 'Pending', value: 'pending'}, {label: 'Confirmed', value: 'confirmed'}, {label: 'Cancelled', value: 'cancelled'}, {label: 'Completed', value: 'completed'}] },
      { key: 'totalAmount', label: 'Total Amount (₹)', type: 'number' },
      { key: 'bookingDate', label: 'Booking Date', type: 'date' }
    ]}
  />
);

export const BlogsModule = () => (
  <CrudModule 
    title="Travel Blogs" 
    endpoint="/blogs" 
    columns={[
      { key: 'title', label: 'Title' },
      { key: 'rating', label: 'Rating' }
    ]}
    formFields={[
      { key: 'title', label: 'Title', required: true },
      { key: 'content', label: 'Content', type: 'textarea', required: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number' },
      { key: 'image', label: 'Image', type: 'file' }
    ]}
  />
);

export const CountriesModule = () => (
  <CrudModule title="Countries" endpoint="/countries" 
    columns={[{ key: 'name', label: 'Name' }, { key: 'code', label: 'Code' }]}
    formFields={[{ key: 'name', label: 'Name', required: true }, { key: 'code', label: 'Country Code' }]}
  />
);

export const StatesModule = () => (
  <CrudModule title="States" endpoint="/states" 
    columns={[{ key: 'name', label: 'Name' }, { key: 'countryId', label: 'Country ID' }]}
    formFields={[{ key: 'name', label: 'Name', required: true }, { key: 'countryId', label: 'Country ID', type: 'number', required: true }]}
  />
);

export const CitiesModule = () => (
  <CrudModule title="Cities" endpoint="/cities" 
    columns={[{ key: 'name', label: 'Name' }, { key: 'stateId', label: 'State ID' }]}
    formFields={[{ key: 'name', label: 'Name', required: true }, { key: 'stateId', label: 'State ID', type: 'number', required: true }]}
  />
);

export const HotelRoomsModule = () => (
  <CrudModule title="Hotel Rooms" endpoint="/hotel-rooms" 
    columns={[{ key: 'roomType', label: 'Room Type' }, { key: 'pricePerNight', label: 'Price/Night' }, { key: 'hotelId', label: 'Hotel ID' }]}
    formFields={[
      { key: 'hotelId', label: 'Hotel ID', type: 'number', required: true }, 
      { key: 'roomType', label: 'Room Type', required: true }, 
      { key: 'pricePerNight', label: 'Price/Night', type: 'number', required: true }
    ]}
  />
);

export const VehiclesModule = () => (
  <CrudModule title="Vehicles" endpoint="/vehicles" 
    columns={[
      { key: 'name', label: 'Vehicle Name' }, 
      { key: 'type', label: 'Type' }, 
      { key: 'capacity', label: 'Capacity' }, 
      { key: 'pricePerDay', label: 'Price/Day (₹)' }
    ]}
    formFields={[
      { key: 'name', label: 'Vehicle Name', required: true }, 
      { key: 'type', label: 'Type (e.g., SUV, Sedan)' },
      { key: 'capacity', label: 'Capacity (Passengers)', type: 'number', required: true },
      { key: 'pricePerDay', label: 'Price/Day (₹)', type: 'number', required: true },
      { key: 'image', label: 'Image', type: 'file' }
    ]}
  />
);

export const GuidesModule = () => (
  <CrudModule title="Travel Guides" endpoint="/tourguides" 
    columns={[{ key: 'name', label: 'Name' }, { key: 'experience', label: 'Experience (Years)' }, { key: 'language', label: 'Language' }]}
    formFields={[
      { key: 'name', label: 'Name', required: true }, 
      { key: 'experience', label: 'Experience (Years)', type: 'number' },
      { key: 'language', label: 'Language' }
    ]}
  />
);

export const PaymentsModule = () => (
  <CrudModule title="Payments" endpoint="/payments" 
    columns={[{ key: 'id', label: 'Payment ID' }, { key: 'bookingId', label: 'Booking ID' }, { key: 'amount', label: 'Amount' }, { key: 'status', label: 'Status' }]}
    formFields={[
      { key: 'bookingId', label: 'Booking ID', type: 'number', required: true }, 
      { key: 'amount', label: 'Amount', type: 'number', required: true },
      { key: 'status', label: 'Status', type: 'select', options: [{label: 'Pending', value: 'pending'}, {label: 'Completed', value: 'completed'}, {label: 'Failed', value: 'failed'}] }
    ]}
  />
);

export const CouponsModule = () => (
  <CrudModule title="Coupons" endpoint="/coupons" 
    columns={[{ key: 'code', label: 'Code' }, { key: 'discountPercentage', label: 'Discount (%)' }, { key: 'validUntil', label: 'Valid Until' }]}
    formFields={[
      { key: 'code', label: 'Code', required: true }, 
      { key: 'discountPercentage', label: 'Discount (%)', type: 'number', required: true },
      { key: 'validUntil', label: 'Valid Until (YYYY-MM-DD)', type: 'date' }
    ]}
  />
);

export const GalleryModule = () => (
  <CrudModule title="Gallery" endpoint="/galleries" 
    columns={[{ key: 'title', label: 'Title' }]}
    formFields={[
      { key: 'title', label: 'Title', required: true }, 
      { key: 'image', label: 'Image', type: 'file', required: true }
    ]}
  />
);

export const TestimonialsModule = () => (
  <CrudModule title="Testimonials" endpoint="/testimonials" 
    columns={[{ key: 'name', label: 'Reviewer Name' }, { key: 'rating', label: 'Rating' }]}
    formFields={[
      { key: 'name', label: 'Reviewer Name', required: true }, 
      { key: 'content', label: 'Review', type: 'textarea', required: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number', required: true }
    ]}
  />
);

export const FaqsModule = () => (
  <CrudModule title="FAQs" endpoint="/faqs" 
    columns={[{ key: 'question', label: 'Question' }]}
    formFields={[
      { key: 'question', label: 'Question', required: true }, 
      { key: 'answer', label: 'Answer', type: 'textarea', required: true }
    ]}
  />
);

export const MessagesModule = () => (
  <CrudModule title="Contact Messages" endpoint="/messages" 
    columns={[{ key: 'name', label: 'Name' }, { key: 'email', label: 'Email' }, { key: 'subject', label: 'Subject' }]}
    formFields={[
      { key: 'name', label: 'Name', required: true }, 
      { key: 'email', label: 'Email', required: true },
      { key: 'subject', label: 'Subject' },
      { key: 'message', label: 'Message', type: 'textarea' }
    ]}
  />
);

export const SettingsModule = () => (
  <CrudModule title="Website Settings" endpoint="/settings" 
    columns={[{ key: 'siteName', label: 'Site Name' }, { key: 'contactEmail', label: 'Contact Email' }]}
    formFields={[
      { key: 'siteName', label: 'Site Name', required: true }, 
      { key: 'contactEmail', label: 'Contact Email', required: true },
      { key: 'contactPhone', label: 'Contact Phone' },
      { key: 'address', label: 'Address', type: 'textarea' }
    ]}
  />
);

export const BannersModule = () => (
  <CrudModule title="Home Banners" endpoint="/banners" 
    columns={[{ key: 'title', label: 'Title' }, { key: 'isActive', label: 'Active Status' }]}
    formFields={[
      { key: 'title', label: 'Title', required: true }, 
      { key: 'subtitle', label: 'Subtitle' },
      { key: 'image', label: 'Image', type: 'file', required: true },
      { key: 'isActive', label: 'Is Active (1 or 0)', type: 'number' }
    ]}
  />
);

export const PaymentSettingsModule = () => (
  <CrudModule 
    title="Payment Settings" 
    endpoint="/payment-settings" 
    columns={[
      { key: 'razorpayKeyId', label: 'Razorpay Key ID' },
      { key: 'razorpayMode', label: 'Razorpay Mode' },
      { key: 'payuMerchantKey', label: 'PayU Merchant Key' },
      { key: 'payuMode', label: 'PayU Mode' },
      { key: 'isActive', label: 'Active Status' }
    ]}
    formFields={[
      { key: 'razorpayKeyId', label: 'Razorpay Key ID', required: true },
      { key: 'razorpayKeySecret', label: 'Razorpay Key Secret', required: true },
      { key: 'razorpayMode', label: 'Razorpay Mode', type: 'select', options: [{label: 'Test', value: 'test'}, {label: 'Live', value: 'live'}] },
      { key: 'payuMerchantKey', label: 'PayU Merchant Key', required: true },
      { key: 'payuSalt', label: 'PayU Salt', required: true },
      { key: 'payuMode', label: 'PayU Mode', type: 'select', options: [{label: 'Test', value: 'test'}, {label: 'Live', value: 'live'}] },
      { key: 'isActive', label: 'Is Active', type: 'select', options: [{label: 'Yes', value: true}, {label: 'No', value: false}] }
    ]}
  />
  
);
export const TestimonialModule = {
  endpoint: '/testimonials',
  title: 'Testimonials',
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'rating', label: 'Rating' },
    { key: 'review', label: 'Review' }
  ],
  formFields: [
    { name: 'name', label: 'Name', type: 'text', required: true },
    { name: 'image', label: 'Image', type: 'file', accept: 'image/*' },
    { name: 'rating', label: 'Rating (1-5)', type: 'number', required: true },
    { name: 'review', label: 'Review', type: 'textarea', required: true },
    { name: 'designation', label: 'Designation', type: 'text' }
  ]
};

export const StatsModule = {
  endpoint: '/stats',
  title: 'Statistics',
  columns: [
    { key: 'travelers', label: 'Travelers' },
    { key: 'destinations', label: 'Destinations' },
    { key: 'tours', label: 'Tours' },
    { key: 'years', label: 'Years' }
  ],
  formFields: [
    { name: 'travelers', label: 'Happy Travelers', type: 'number', required: true },
    { name: 'destinations', label: 'Destinations', type: 'number', required: true },
    { name: 'tours', label: 'Tours', type: 'number', required: true },
    { name: 'years', label: 'Years in Business', type: 'number', required: true }
  ]
};

export const OfferModule = {
  endpoint: '/offers',
  title: 'Offers & Promotions',
  columns: [
    { key: 'title', label: 'Title' },
    { key: 'discount', label: 'Discount' },
    { key: 'active', label: 'Active' }
  ],
  formFields: [
    { name: 'title', label: 'Title', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true },
    { name: 'discount', label: 'Discount', type: 'text', required: true },
    { name: 'expiryDate', label: 'Expiry Date', type: 'date' },
    { name: 'image', label: 'Banner Image', type: 'file', accept: 'image/*' },
    { name: 'active', label: 'Active', type: 'checkbox' }
  ]
};

export const SiteSettingsModule = {
  endpoint: '/site-settings',
  title: 'Site Settings',
  columns: [
    { key: 'companyName', label: 'Company Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' }
  ],
  formFields: [
    { name: 'companyName', label: 'Company Name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'address', label: 'Address', type: 'textarea', required: true },
    { name: 'facebook', label: 'Facebook URL', type: 'text' },
    { name: 'instagram', label: 'Instagram URL', type: 'text' },
    { name: 'twitter', label: 'Twitter URL', type: 'text' },
    { name: 'whatsapp', label: 'WhatsApp Number', type: 'text' }
  ]
};

export const FlightsModule = () => (
  <CrudModule 
    title="Flights" 
    endpoint="/flights" 
    columns={[
      { key: 'airline', label: 'Airline' },
      { key: 'flightNumber', label: 'Flight No.' },
      { key: 'origin', label: 'Origin' },
      { key: 'destination', label: 'Destination' },
      { key: 'price', label: 'Price (₹)' },
      { key: 'seatsAvailable', label: 'Seats' },
      { key: 'departureTime', label: 'Departure' }
    ]}
    formFields={[
      { key: 'airline', label: 'Airline', required: true },
      { key: 'flightNumber', label: 'Flight Number', required: true },
      { key: 'origin', label: 'Origin', required: true },
      { key: 'destination', label: 'Destination', required: true },
      { key: 'departureTime', label: 'Departure Time', type: 'datetime-local', required: true },
      { key: 'arrivalTime', label: 'Arrival Time', type: 'datetime-local', required: true },
      { key: 'price', label: 'Price', type: 'number', required: true },
      { key: 'seatsAvailable', label: 'Seats Available', type: 'number' },
      { key: 'image', label: 'Image', type: 'file' }
    ]}
  />
);
