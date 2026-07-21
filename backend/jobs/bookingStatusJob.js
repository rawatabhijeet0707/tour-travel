const cron = require('node-cron');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const Train = require('../models/Train');

// Cron job that runs every hour to update booking statuses
const updateBookingStatuses = () => {
  // Run every hour at minute 0
  cron.schedule('0 * * * *', async () => {
    console.log('Running booking status update job...');
    
    try {
      const now = new Date();
      
      // Find all confirmed bookings
      const confirmedBookings = await Booking.findAll({
        where: { status: 'confirmed' }
      });

      for (const booking of confirmedBookings) {
        let shouldComplete = false;
        let tripDate = null;

        // Determine the trip date based on booking type
        if (booking.checkOutDate) {
          // For hotel bookings, use checkOutDate
          tripDate = new Date(booking.checkOutDate);
          shouldComplete = tripDate < now;
        } else if (booking.flightId) {
          // For flight bookings, use departureTime
          const flight = await Flight.findByPk(booking.flightId);
          if (flight && flight.departureTime) {
            tripDate = new Date(flight.departureTime);
            shouldComplete = tripDate < now;
          }
        } else if (booking.trainId) {
          // For train bookings, use departureTime
          const train = await Train.findByPk(booking.trainId);
          if (train && train.departureTime) {
            tripDate = new Date(train.departureTime);
            shouldComplete = tripDate < now;
          }
        } else if (booking.cabId) {
          // For cab bookings, use pickupTime (if available)
          if (booking.pickupTime) {
            tripDate = new Date(booking.pickupTime);
            shouldComplete = tripDate < now;
          }
        }

        // Update booking status to completed if trip date has passed
        if (shouldComplete) {
          await booking.update({ status: 'completed' });
          console.log(`Booking #${booking.id} marked as completed`);
        }
      }

      console.log('Booking status update job completed');
    } catch (error) {
      console.error('Error in booking status update job:', error);
    }
  });

  console.log('Booking status cron job scheduled to run every hour');
};

module.exports = { updateBookingStatuses };
