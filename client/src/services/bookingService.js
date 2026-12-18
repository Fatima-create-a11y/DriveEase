const STORAGE_KEY = "driveease_bookings";

// Sample testing charges (frontend demo only)
export const HOME_DELIVERY_CHARGE = 3000;
export const FUEL_SERVICE_CHARGE = 4000;
export const PICKUP_LOCATION = "DriveEase Main Office";

const sampleBookings = [
  {
    bookingId: "BK-001", customerId: "CUST-001", customerName: "Ali Ahmed",
    customerEmail: "ali@example.com", vehicleId: 2,
    vehicleName: "Mercedes-Benz C-Class", color: "Black",
    pickupDate: "2026-12-03", returnDate: "2026-12-06", rentalDays: 3,
    pickupLocation: PICKUP_LOCATION, homeDelivery: false, deliveryAddress: "",
    deliveryCharge: 0, fuelService: true, fuelCharge: 1500,
    dailyPrice: 25000, baseRentalCost: 75000, totalAmount: 76500,
    paymentMethod: "Cash", paymentStatus: "Paid",
    bookingStatus: "Active", createdAt: "2026-12-01",
  },
  {
    bookingId: "BK-002", customerId: "CUST-002", customerName: "Sara Khan",
    customerEmail: "sara@example.com", vehicleId: 4,
    vehicleName: "Range Rover Sport", color: "White",
    pickupDate: "2026-12-10", returnDate: "2026-12-13", rentalDays: 3,
    pickupLocation: PICKUP_LOCATION, homeDelivery: true,
    deliveryAddress: "Sample Address", deliveryCharge: 2000,
    fuelService: false, fuelCharge: 0,
    dailyPrice: 50000, baseRentalCost: 150000, totalAmount: 152000,
    paymentMethod: "Online", paymentStatus: "Pending",
    bookingStatus: "Reserved", createdAt: "2026-12-04",
  },
  {
    bookingId: "BK-003", customerId: "CUST-003", customerName: "Hamza Malik",
    customerEmail: "hamza@example.com", vehicleId: 6,
    vehicleName: "BMW 5 Series", color: "Black",
    pickupDate: "2026-12-02", returnDate: "2026-12-05", rentalDays: 3,
    pickupLocation: PICKUP_LOCATION, homeDelivery: false, deliveryAddress: "",
    deliveryCharge: 0, fuelService: false, fuelCharge: 0,
    dailyPrice: 35000, baseRentalCost: 105000, totalAmount: 105000,
    paymentMethod: "Cash", paymentStatus: "Paid",
    bookingStatus: "Active", createdAt: "2026-11-30",
  },
  {
    bookingId: "BK-004", customerId: "CUST-004", customerName: "Ayesha Noor",
    customerEmail: "ayesha@example.com", vehicleId: 5,
    vehicleName: "Toyota Corolla", color: "Silver",
    pickupDate: "2026-11-25", returnDate: "2026-11-27", rentalDays: 2,
    pickupLocation: PICKUP_LOCATION, homeDelivery: false, deliveryAddress: "",
    deliveryCharge: 0, fuelService: false, fuelCharge: 0,
    dailyPrice: 12000, baseRentalCost: 24000, totalAmount: 24000,
    paymentMethod: "Cash", paymentStatus: "Paid",
    bookingStatus: "Completed", createdAt: "2026-11-20",
  },
];

export const getAllBookings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (error) {
    console.error("Could not read bookings:", error);
  }
  saveBookings(sampleBookings);
  return sampleBookings;
};

export const saveBookings = (bookings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));

  // Notify other components in the same browser tab.
  window.dispatchEvent(new Event("driveeaseBookingsUpdated"));
};

// Days between two "YYYY-MM-DD" strings (0 if invalid)
export const calculateRentalDays = (pickupDate, returnDate) => {
  if (!pickupDate || !returnDate) return 0;
  const start = new Date(pickupDate);
  const end = new Date(returnDate);
  const days = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return days > 0 ? days : 0;
};

export const calculatePricing = ({
  dailyPrice,
  rentalDays,
  homeDelivery,
  fuelService,
}) => {
  const baseRentalCost = Number(dailyPrice || 0) * rentalDays;
  const deliveryCharge = homeDelivery ? HOME_DELIVERY_CHARGE : 0;
  const fuelCharge = fuelService ? FUEL_SERVICE_CHARGE : 0;
  return {
    baseRentalCost,
    deliveryCharge,
    fuelCharge,
    totalAmount: baseRentalCost + deliveryCharge + fuelCharge,
  };
};

const getNextBookingId = (bookings) => {
  const highest = bookings.reduce((max, b) => {
    const number = parseInt(b.bookingId?.replace("BK-", ""), 10);
    return number > max ? number : max;
  }, 0);
  return `BK-${String(highest + 1).padStart(3, "0")}`;
};

export const createBooking = (bookingData) => {
  const bookings = getAllBookings();
  const newBooking = {
    ...bookingData,
    bookingId: getNextBookingId(bookings),
    createdAt: new Date().toISOString().slice(0, 10),
  };
  saveBookings([...bookings, newBooking]);
  return newBooking;
};

// ==========================================
// CASH PAYMENT REMINDER AND CONFIRMATION
// ==========================================

// Get today's date in YYYY-MM-DD format.
export const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Get cash bookings whose payment is due.
export const getCashPaymentDueBookings = () => {
  const today = getTodayDate();

  return getAllBookings().filter((booking) => {
    const isCash =
      String(booking.paymentMethod || "").toLowerCase() === "cash";

    const isPending =
      String(booking.paymentStatus || "").toLowerCase() === "pending";

    const isDue = booking.pickupDate && booking.pickupDate <= today;

    const isNotCancelled =
      String(booking.bookingStatus || "").toLowerCase() !== "cancelled";

    return isCash && isPending && isDue && isNotCancelled;
  });
};

// Admin confirms that cash has actually been received.
export const confirmCashPayment = (bookingId) => {
  const bookings = getAllBookings();

  const updatedBookings = bookings.map((booking) => {
    if (booking.bookingId !== bookingId) {
      return booking;
    }

    if (
      String(booking.paymentMethod || "").toLowerCase() !== "cash" ||
      String(booking.paymentStatus || "").toLowerCase() !== "pending"
    ) {
      return booking;
    }

    return {
      ...booking,
      paymentStatus: "Completed",
      paymentCompletedAt: new Date().toISOString(),
    };
  });

  saveBookings(updatedBookings);

  return updatedBookings.find(
    (booking) => booking.bookingId === bookingId
  );
};