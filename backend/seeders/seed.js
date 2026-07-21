const bcrypt = require('bcrypt');
const sequelize = require('../config/database');
const User = require('../models/User');
const Package = require('../models/Package');
const Category = require('../models/Category');
const Country = require('../models/Country');
const Destination = require('../models/Destination');
const Hotel = require('../models/Hotel');
const HotelRoom = require('../models/HotelRoom');
const Flight = require('../models/Flight');
const Train = require('../models/Train');
const Cab = require('../models/Cab');

async function seed() {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synced');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@tour.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log('Admin user created');

    // Create categories
    const categories = await Category.bulkCreate([
      { name: 'Adventure Tours', description: 'Exciting outdoor adventures' },
      { name: 'Beach Holidays', description: 'Relaxing beach getaways' },
      { name: 'Cultural Tours', description: 'Explore local cultures' }
    ]);
    console.log('Categories created');

    // Create countries
    const countries = await Country.bulkCreate([
      { name: 'India', code: 'IN' },
      { name: 'USA', code: 'US' },
      { name: 'Thailand', code: 'TH' }
    ]);
    console.log('Countries created');

    // Create destinations
    const destinations = await Destination.bulkCreate([
      { city: 'Goa', country: 'India', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2' },
      { city: 'Bangkok', country: 'Thailand', image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365' },
      { city: 'New York', country: 'USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9' }
    ]);
    console.log('Destinations created');

    // Create packages
    const packages = await Package.bulkCreate([
      {
        title: 'Goa Beach Paradise',
        description: 'Experience the beautiful beaches of Goa with this 5-day package',
        price: 499,
        duration: 5,
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2'
      },
      {
        title: 'Thailand Adventure',
        description: 'Explore the vibrant culture and stunning landscapes of Thailand',
        price: 799,
        duration: 7,
        image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365'
      },
      {
        title: 'New York City Break',
        description: 'Discover the city that never sleeps',
        price: 1299,
        duration: 4,
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9'
      }
    ]);
    console.log('Packages created');

    // Create hotels (check if already exist)
    const existingHotels = await Hotel.findAll();
    let hotels;
    if (existingHotels.length === 0) {
      hotels = await Hotel.bulkCreate([
      {
        name: 'Varanasi Inn',
        address: 'Assi Ghat, Varanasi, Uttar Pradesh',
        rating: 4.5,
        pricePerNight: 2500,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
        description: 'Beautiful riverside hotel with Ganges view'
      },
      {
        name: 'Goa Beach Resort',
        address: 'Calangute Beach, Goa',
        rating: 4.8,
        pricePerNight: 4500,
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd',
        description: 'Luxury beachfront resort'
      },
      {
        name: 'Mumbai Grand Hotel',
        address: 'Marine Drive, Mumbai',
        rating: 4.2,
        pricePerNight: 3500,
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
        description: 'Premium business hotel in heart of Mumbai'
      },
      {
        name: 'Delhi Palace',
        address: 'Connaught Place, New Delhi',
        rating: 4.6,
        pricePerNight: 4000,
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427',
        description: 'Heritage hotel with modern amenities'
      },
      {
        name: 'Jaipur Haveli',
        address: 'Pink City, Jaipur',
        rating: 4.7,
        pricePerNight: 3800,
        image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6',
        description: 'Traditional Rajasthani hospitality'
      },
      {
        name: 'Bangalore Garden Hotel',
        address: 'Indiranagar, Bangalore',
        rating: 4.3,
        pricePerNight: 3200,
        image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791',
        description: 'Modern hotel with lush gardens'
      }
      ]);
      console.log('Hotels created');
    } else {
      hotels = existingHotels;
      console.log('Hotels already exist, skipping creation');
    }

    // Create hotel rooms for each hotel
    const existingRooms = await HotelRoom.findAll();
    if (existingRooms.length === 0) {
      const roomTypes = ['Standard', 'Deluxe', 'Suite', 'Premium Suite'];
      for (const hotel of hotels) {
        const rooms = [];
        const basePrice = hotel.pricePerNight || 2500; // Use default price if not set
        for (let i = 0; i < roomTypes.length; i++) {
          const multiplier = 1 + (i * 0.5); // Standard: 1x, Deluxe: 1.5x, Suite: 2x, Premium Suite: 2.5x
          rooms.push({
            hotelId: hotel.id,
            roomType: roomTypes[i],
            pricePerNight: Math.round(basePrice * multiplier)
          });
        }
        await HotelRoom.bulkCreate(rooms);
      }
      console.log('Hotel rooms created');
    } else {
      console.log('Hotel rooms already exist, skipping creation');
    }

    // Create flights
    const existingFlights = await Flight.findAll();
    if (existingFlights.length === 0) {
      await Flight.bulkCreate([
        {
          airline: 'Air India',
          flightNumber: 'AI-302',
          origin: 'Delhi',
          destination: 'Mumbai',
          departureTime: new Date('2024-08-15T08:00:00'),
          arrivalTime: new Date('2024-08-15T10:30:00'),
          price: 5500,
          seatsAvailable: 150,
          status: 'active'
        },
        {
          airline: 'IndiGo',
          flightNumber: '6E-2341',
          origin: 'Mumbai',
          destination: 'Bangalore',
          departureTime: new Date('2024-08-15T14:00:00'),
          arrivalTime: new Date('2024-08-15T16:00:00'),
          price: 4200,
          seatsAvailable: 180,
          status: 'active'
        },
        {
          airline: 'SpiceJet',
          flightNumber: 'SG-8172',
          origin: 'Chennai',
          destination: 'Delhi',
          departureTime: new Date('2024-08-16T09:00:00'),
          arrivalTime: new Date('2024-08-16T11:30:00'),
          price: 4800,
          seatsAvailable: 120,
          status: 'active'
        },
        {
          airline: 'Vistara',
          flightNumber: 'UK-951',
          origin: 'Kolkata',
          destination: 'Mumbai',
          departureTime: new Date('2024-08-16T12:00:00'),
          arrivalTime: new Date('2024-08-16T14:45:00'),
          price: 6200,
          seatsAvailable: 160,
          status: 'active'
        },
        {
          airline: 'GoAir',
          flightNumber: 'G8-155',
          origin: 'Hyderabad',
          destination: 'Delhi',
          departureTime: new Date('2024-08-17T07:00:00'),
          arrivalTime: new Date('2024-08-17T09:15:00'),
          price: 3900,
          seatsAvailable: 140,
          status: 'active'
        }
      ]);
      console.log('Flights created');
    } else {
      console.log('Flights already exist, skipping creation');
    }

    // Create trains
    const existingTrains = await Train.findAll();
    if (existingTrains.length === 0) {
      await Train.bulkCreate([
        {
          trainNumber: '12301',
          trainName: 'Rajdhani Express',
          origin: 'New Delhi',
          destination: 'Howrah',
          departureTime: new Date('2024-08-15T16:55:00'),
          arrivalTime: new Date('2024-08-16T09:55:00'),
          duration: '17h 00m',
          price: 2500,
          seatsAvailable: 300,
          trainType: 'rajdhani',
          classesAvailable: '1A, 2A, 3A',
          status: 'active'
        },
        {
          trainNumber: '12951',
          trainName: 'Mumbai Rajdhani',
          origin: 'Mumbai Central',
          destination: 'New Delhi',
          departureTime: new Date('2024-08-15T17:00:00'),
          arrivalTime: new Date('2024-08-16T08:30:00'),
          duration: '15h 30m',
          price: 2800,
          seatsAvailable: 280,
          trainType: 'rajdhani',
          classesAvailable: '1A, 2A, 3A',
          status: 'active'
        },
        {
          trainNumber: '12001',
          trainName: 'Bhopal Shatabdi',
          origin: 'New Delhi',
          destination: 'Bhopal',
          departureTime: new Date('2024-08-16T06:00:00'),
          arrivalTime: new Date('2024-08-16T14:30:00'),
          duration: '8h 30m',
          price: 1200,
          seatsAvailable: 350,
          trainType: 'shatabdi',
          classesAvailable: 'CC, EC',
          status: 'active'
        },
        {
          trainNumber: '12621',
          trainName: 'Tamil Nadu Express',
          origin: 'Chennai Central',
          destination: 'New Delhi',
          departureTime: new Date('2024-08-16T22:00:00'),
          arrivalTime: new Date('2024-08-17T19:30:00'),
          duration: '21h 30m',
          price: 1800,
          seatsAvailable: 400,
          trainType: 'superfast',
          classesAvailable: '1A, 2A, 3A, SL',
          status: 'active'
        },
        {
          trainNumber: '12259',
          trainName: 'Duronto Express',
          origin: 'Sealdah',
          destination: 'New Delhi',
          departureTime: new Date('2024-08-17T20:00:00'),
          arrivalTime: new Date('2024-08-18T16:00:00'),
          duration: '20h 00m',
          price: 2200,
          seatsAvailable: 320,
          trainType: 'duronto',
          classesAvailable: '1A, 2A, 3A, SL',
          status: 'active'
        }
      ]);
      console.log('Trains created');
    } else {
      console.log('Trains already exist, skipping creation');
    }

    // Create cabs
    const existingCabs = await Cab.findAll();
    if (existingCabs.length === 0) {
      await Cab.bulkCreate([
        {
          cabType: 'Sedan',
          vehicleModel: 'Toyota Etios',
          driverName: 'Rajesh Kumar',
          driverPhone: '+91-9876543210',
          source: 'Delhi Airport',
          destination: 'Connaught Place',
          pickupTime: new Date('2024-08-15T10:00:00'),
          dropoffTime: new Date('2024-08-15T11:30:00'),
          distance: 25,
          pricePerKm: 12,
          totalPrice: 300,
          capacity: 4,
          features: 'AC, GPS, Music System',
          status: 'available'
        },
        {
          cabType: 'SUV',
          vehicleModel: 'Innova Crysta',
          driverName: 'Amit Singh',
          driverPhone: '+91-9876543211',
          source: 'Mumbai Airport',
          destination: 'Andheri West',
          pickupTime: new Date('2024-08-15T14:00:00'),
          dropoffTime: new Date('2024-08-15T15:00:00'),
          distance: 15,
          pricePerKm: 18,
          totalPrice: 270,
          capacity: 6,
          features: 'AC, GPS, Music System, Extra Luggage Space',
          status: 'available'
        },
        {
          cabType: 'Hatchback',
          vehicleModel: 'Maruti Swift',
          driverName: 'Suresh Patel',
          driverPhone: '+91-9876543212',
          source: 'Bangalore Airport',
          destination: 'Electronic City',
          pickupTime: new Date('2024-08-16T09:00:00'),
          dropoffTime: new Date('2024-08-16T10:30:00'),
          distance: 45,
          pricePerKm: 10,
          totalPrice: 450,
          capacity: 4,
          features: 'AC, GPS',
          status: 'available'
        },
        {
          cabType: 'Luxury',
          vehicleModel: 'Mercedes E-Class',
          driverName: 'Vikram Sharma',
          driverPhone: '+91-9876543213',
          source: 'Chennai Airport',
          destination: 'T Nagar',
          pickupTime: new Date('2024-08-16T16:00:00'),
          dropoffTime: new Date('2024-08-16T17:00:00'),
          distance: 20,
          pricePerKm: 35,
          totalPrice: 700,
          capacity: 4,
          features: 'AC, GPS, Music System, Leather Seats, Wi-Fi',
          status: 'available'
        },
        {
          cabType: 'Mini Van',
          vehicleModel: 'Toyota Innova',
          driverName: 'Prakash Reddy',
          driverPhone: '+91-9876543214',
          source: 'Hyderabad Airport',
          destination: 'HITEC City',
          pickupTime: new Date('2024-08-17T08:00:00'),
          dropoffTime: new Date('2024-08-17T09:15:00'),
          distance: 35,
          pricePerKm: 15,
          totalPrice: 525,
          capacity: 7,
          features: 'AC, GPS, Music System, Extra Luggage Space',
          status: 'available'
        }
      ]);
      console.log('Cabs created');
    } else {
      console.log('Cabs already exist, skipping creation');
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
}

seed();