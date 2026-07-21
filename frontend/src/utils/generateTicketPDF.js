import html2pdf from 'html2pdf.js';

export const generateTicketPDF = (booking, user) => {
  const element = document.createElement('div');
  
  // Determine booking type and details
  let bookingDetails = '';
  let title = '';
  
  if (booking.Hotel) {
    title = 'Hotel Booking Ticket';
    bookingDetails = `
      <div class="detail-row">
        <span class="label">Hotel Name:</span>
        <span class="value">${booking.Hotel.name}</span>
      </div>
      <div class="detail-row">
        <span class="label">Room Type:</span>
        <span class="value">${booking.HotelRoom?.roomType || 'Standard'}</span>
      </div>
      <div class="detail-row">
        <span class="label">Check-in Date:</span>
        <span class="value">${new Date(booking.checkInDate).toLocaleDateString()}</span>
      </div>
      <div class="detail-row">
        <span class="label">Check-out Date:</span>
        <span class="value">${new Date(booking.checkOutDate).toLocaleDateString()}</span>
      </div>
      <div class="detail-row">
        <span class="label">Address:</span>
        <span class="value">${booking.Hotel.address || 'N/A'}</span>
      </div>
    `;
  } else if (booking.Flight) {
    title = 'Flight Booking Ticket';
    bookingDetails = `
      <div class="detail-row">
        <span class="label">Airline:</span>
        <span class="value">${booking.Flight.airline}</span>
      </div>
      <div class="detail-row">
        <span class="label">Flight Number:</span>
        <span class="value">${booking.Flight.flightNumber}</span>
      </div>
      <div class="detail-row">
        <span class="label">Origin:</span>
        <span class="value">${booking.Flight.origin}</span>
      </div>
      <div class="detail-row">
        <span class="label">Destination:</span>
        <span class="value">${booking.Flight.destination}</span>
      </div>
      <div class="detail-row">
        <span class="label">Departure Time:</span>
        <span class="value">${new Date(booking.Flight.departureTime).toLocaleString()}</span>
      </div>
      <div class="detail-row">
        <span class="label">Arrival Time:</span>
        <span class="value">${new Date(booking.Flight.arrivalTime).toLocaleString()}</span>
      </div>
    `;
  } else if (booking.Train) {
    title = 'Train Booking Ticket';
    bookingDetails = `
      <div class="detail-row">
        <span class="label">Train Name:</span>
        <span class="value">${booking.Train.trainName}</span>
      </div>
      <div class="detail-row">
        <span class="label">Train Number:</span>
        <span class="value">${booking.Train.trainNumber}</span>
      </div>
      <div class="detail-row">
        <span class="label">Origin:</span>
        <span class="value">${booking.Train.origin}</span>
      </div>
      <div class="detail-row">
        <span class="label">Destination:</span>
        <span class="value">${booking.Train.destination}</span>
      </div>
      <div class="detail-row">
        <span class="label">Departure Time:</span>
        <span class="value">${new Date(booking.Train.departureTime).toLocaleString()}</span>
      </div>
      <div class="detail-row">
        <span class="label">Arrival Time:</span>
        <span class="value">${new Date(booking.Train.arrivalTime).toLocaleString()}</span>
      </div>
      <div class="detail-row">
        <span class="label">Train Type:</span>
        <span class="value">${booking.Train.trainType}</span>
      </div>
    `;
  } else {
    title = 'Booking Ticket';
    bookingDetails = `
      <div class="detail-row">
        <span class="label">Package:</span>
        <span class="value">${booking.Package?.title || 'N/A'}</span>
      </div>
    `;
  }

  element.innerHTML = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
        <h1 style="margin: 0; font-size: 28px; font-weight: bold;">${title}</h1>
        <p style="margin: 10px 0 0 0; opacity: 0.9;">Travgo - Tour & Travel</p>
      </div>
      
      <div style="background: white; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
        <div style="margin-bottom: 20px; padding-bottom: 20px; border-bottom: 2px solid #667eea;">
          <h2 style="margin: 0 0 15px 0; color: #333; font-size: 20px;">Booking Details</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Booking ID:</span>
              <span style="color: #333;">#${booking.id}</span>
            </div>
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Booking Date:</span>
              <span style="color: #333;">${new Date(booking.bookingDate).toLocaleDateString()}</span>
            </div>
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Status:</span>
              <span style="color: ${booking.status === 'confirmed' ? '#22c55e' : '#f59e0b'}; font-weight: bold; text-transform: capitalize;">${booking.status}</span>
            </div>
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Total Amount:</span>
              <span style="color: #333; font-weight: bold;">₹${booking.totalAmount}</span>
            </div>
          </div>
        </div>

        <div style="margin-bottom: 20px; padding-bottom: 20px; border-bottom: 2px solid #667eea;">
          <h2 style="margin: 0 0 15px 0; color: #333; font-size: 20px;">${title.replace(' Ticket', '')} Information</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            ${bookingDetails}
          </div>
        </div>

        <div>
          <h2 style="margin: 0 0 15px 0; color: #333; font-size: 20px;">Passenger Information</h2>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Name:</span>
              <span style="color: #333;">${user?.name || 'N/A'}</span>
            </div>
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Email:</span>
              <span style="color: #333;">${user?.email || 'N/A'}</span>
            </div>
            <div class="detail-row" style="display: flex; justify-content: space-between;">
              <span style="font-weight: bold; color: #666;">Phone:</span>
              <span style="color: #333;">${user?.phone || 'N/A'}</span>
            </div>
          </div>
        </div>

        ${booking.paymentId ? `
        <div style="margin-top: 20px; padding: 15px; background: #f0f9ff; border-radius: 5px; border-left: 4px solid #3b82f6;">
          <p style="margin: 0; color: #1e40af; font-size: 14px;">
            <strong>Payment ID:</strong> ${booking.paymentId}
          </p>
          <p style="margin: 5px 0 0 0; color: #1e40af; font-size: 14px;">
            <strong>Payment Method:</strong> ${booking.paymentMethod || 'Razorpay'}
          </p>
        </div>
        ` : ''}

        <div style="margin-top: 30px; text-align: center; color: #666; font-size: 12px;">
          <p style="margin: 0;">Thank you for booking with Travgo!</p>
          <p style="margin: 5px 0 0 0;">For any queries, contact us at support@travgo.com</p>
        </div>
      </div>
    </div>
  `;

  const opt = {
    margin: 10,
    filename: `${title.replace(' ', '_')}_${booking.id}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().set(opt).from(element).save();
};
