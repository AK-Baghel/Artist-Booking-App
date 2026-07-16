import type { Booking } from "../types/booking";
import { fetchArtistById } from "./artistService";

export const createBooking = (val: boolean) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
    //   const shouldFail = Math.random() < 0.3;

      if (val) {
        reject(new Error("Booking failed"));
      } else {
        resolve("Booking Confirmed");
      }
    }, 2000);
  });
};

const STORAGE_KEY = "bookings";

export const getBookings = (): Booking[] => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
};

export const saveBooking = (booking: Booking) => {
  const bookings = getBookings();

  bookings.push(booking);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookings)
  );
};

const BOOKED_DATES_KEY = "artistBookedDates";

export const getBookedDates = (): Record<number, string[]> => {
  const data = localStorage.getItem(BOOKED_DATES_KEY);

  if (!data) {
    return {};
  }

  return JSON.parse(data);
};

export const saveBookedDate = (
  artistId: number,
  date: string
) => {
  const bookedDates = getBookedDates();

  const dates = bookedDates[artistId] || [];

  if (!dates.includes(date)) {
    dates.push(date);
  }

  bookedDates[artistId] = dates;

  localStorage.setItem(
    BOOKED_DATES_KEY,
    JSON.stringify(bookedDates)
  );
};


export const updateBooking = (updatedBooking: Booking) => {
  const bookings = getBookings().map((booking) =>
    booking.id === updatedBooking.id ? updatedBooking : booking
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookings)
  );
};

export const deleteBooking = (bookingId: string) => {
  const bookings = getBookings().filter(
    (booking) => booking.id !== bookingId
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookings)
  );
};


export const cancelBooking = (bookingId: string) => {
  const bookings = getBookings().map((booking) =>
    booking.id === bookingId
      ? {
          ...booking,
          status: "Cancelled",
        }
      : booking
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(bookings)
  );
};

export const isDateBooked = async (
  artistId: number,
  date: string
) => {
  const artist = await fetchArtistById(artistId);

  const originalBookedDates = artist?.bookedDates ?? [];

  const localBookedDates =
    getBookedDates()[artistId] ?? [];

  const allBookedDates = [
    ...new Set([
      ...originalBookedDates,
      ...localBookedDates,
    ]),
  ];

  return allBookedDates.includes(date);
};


export const removeBookedDate = (
  artistId: number,
  date: string
) => {
  const bookedDates = getBookedDates();

  bookedDates[artistId] =
    (bookedDates[artistId] || []).filter(
      (d) => d !== date
    );

  localStorage.setItem(
    BOOKED_DATES_KEY,
    JSON.stringify(bookedDates)
  );
};