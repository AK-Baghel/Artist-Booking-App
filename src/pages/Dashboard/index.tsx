import { useEffect, useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { fetchArtistById } from "../../services/artistService";
import Modal from "../../components/common/Modal";
import toast from "react-hot-toast";

import type { Booking } from "../../types/booking";
import {
  cancelBooking,
  getBookings,
  getBookedDates,
  updateBooking,
  saveBookedDate,
  removeBookedDate,
  isDateBooked,
} from "../../services/bookingService";

const Dashboard = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [artistBookedDates, setArtistBookedDates] = useState<string[]>([]);
const [showCancelModal, setShowCancelModal] = useState(false);
const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [editedDate, setEditedDate] = useState<Date>();
  const [dateError, setDateError] = useState("");

  useEffect(() => {
    setBookings(getBookings());
  }, []);

const handleCancel = (bookingId: string) => {
  setSelectedBookingId(bookingId);
  setShowCancelModal(true);
};

const confirmCancelBooking = () => {
  if (!selectedBookingId) return;

  const booking = getBookings().find(
      (item) => item.id === selectedBookingId
    );

    if (!booking) return;

    cancelBooking(selectedBookingId);

    toast.success("Booking cancelled successfully.");

    removeBookedDate(
      booking.artistId,
      booking.date
    );

    setBookings(getBookings());

      setShowCancelModal(false);
      setSelectedBookingId(null);
};

  const handleEdit = async (booking: Booking) => {
  setEditingId(booking.id);
  setEditedDate(new Date(booking.date));
  setDateError("");

  const artist = await fetchArtistById(booking.artistId);
  


setArtistBookedDates(artist?.bookedDates ?? []);


};



const handleSave = async (booking: Booking) => {
    if (!editedDate) return;

  const newDate = [
    editedDate.getFullYear(),
    String(editedDate.getMonth() + 1).padStart(2, "0"),
    String(editedDate.getDate()).padStart(2, "0"),
  ].join("-");

  const currentDate = [
    new Date(booking.date).getFullYear(),
    String(new Date(booking.date).getMonth() + 1).padStart(2, "0"),
    String(new Date(booking.date).getDate()).padStart(2, "0"),
  ].join("-");

  if (newDate === currentDate) {
    setEditingId(null);
    return;
  }

  const alreadyBooked = await isDateBooked(
    booking.artistId,
    newDate
  );

  if (alreadyBooked) {
    setDateError("This date is already booked.");
      toast.error("Selected date is already booked.");

    return;
  } 


const oldDate = [
  new Date(booking.date).getFullYear(),
  String(new Date(booking.date).getMonth() + 1).padStart(2, "0"),
  String(new Date(booking.date).getDate()).padStart(2, "0"),
].join("-");

removeBookedDate(
  booking.artistId,
  oldDate
);

saveBookedDate(booking.artistId, newDate);


updateBooking({
    ...booking,
    date: newDate,
  });

  toast.success("Booking date updated successfully.");
  setBookings(getBookings());
  setEditingId(null);
  setDateError("");
};

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="mb-8 text-4xl font-bold">
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <div className="rounded-xl border border-slate-700 bg-slate-900 p-10 text-center">
            No bookings found.
          </div>
        ) : (
          <div className="flex gap-6 flex-wrap justify-center ">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-xl w-[22rem] border border-slate-700 bg-slate-900 p-6"
              >
                <h2 className="text-2xl font-semibold">
                  {booking.artistName}
                </h2>

                {editingId === booking.id ? (
                  <>
                    <div className="mt-4 space-y-4">
                      <p>
                        Current Date:{" "}
                        {new Date(booking.date)
                          .toLocaleDateString("en-GB")
                          .replace(/\//g, "-")}
                      </p>

                      <DayPicker
                        mode="single"
                        selected={editedDate}
                        onSelect={setEditedDate}
                        disabled={[
                          { before: new Date() },
                          ...[
                            ...new Set([
                              ...artistBookedDates,
                              ...(getBookedDates()[booking.artistId] || []),
                            ]),
                          ]
                            .filter((date) => date !== booking.date)
                            .map((date) => new Date(date)),
                        ]}
                      />

                      {dateError && (
                        <p className="text-sm text-red-500">
                          {dateError}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex gap-4">
                      <button
                        onClick={() => handleSave(booking)}
                        className="rounded-lg bg-green-600 px-5 py-2 text-white"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setEditingId(null)}
                        className="rounded-lg border border-slate-700 px-5 py-2"
                      >
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mt-4 space-y-2 text-slate-300">
                      <p>Date: {booking.date.split("-").reverse().join("-")}</p>
                      <p>Event: {booking.eventType}</p>
                      <p>City: {booking.city}</p>
                      <p>Audience: {booking.audienceSize}</p>
                      <p>Name: {booking.customerName}</p>
                      <div className="flex items-center gap-2">
                        <span>Status:</span>

                        <span
                          className={`rounded-full px-3 py-1 text-sm font-medium ${
                            booking.status === "Pending"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : booking.status === "Confirmed"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <p>
                        Estimated Price: ₹
                        {booking.estimatedPrice.toLocaleString()}
                      </p>
                    </div>

                    <div className="mt-6 flex gap-4">
                      {booking.status !== "Cancelled" && (
                        <button
                          onClick={() => handleEdit(booking)}
                          className="rounded-lg bg-violet-600 px-5 py-2 text-white"
                        >
                          Edit Date
                        </button>
                      )}

                      {booking.status !== "Cancelled" && (
                        <button
                          onClick={() => handleCancel(booking.id)}
                          className="rounded-lg bg-red-600 px-5 py-2 text-white"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>


        <Modal
  isOpen={showCancelModal}
  onClose={() => {
    setShowCancelModal(false);
    setSelectedBookingId(null);
  }}
>
  <div className="space-y-6">
    <h2 className="text-2xl font-bold">
      Cancel Booking
    </h2>

    <p>
      Are you sure you want to cancel this booking?
    </p>

    <div className="flex justify-end gap-4">
      <button
        onClick={() => {
          setShowCancelModal(false);
          setSelectedBookingId(null);
        }}
        className="rounded-lg border border-slate-700 px-5 py-2"
      >
        No
      </button>

      <button
        onClick={confirmCancelBooking}
        className="rounded-lg bg-red-600 px-5 py-2 text-white"
      >
        Yes
      </button>
    </div>
  </div>
</Modal>


    </div>
  );
};

export default Dashboard;