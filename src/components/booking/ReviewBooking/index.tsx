interface ReviewBookingProps {
  artistName: string;
  selectedDate: string;
  eventType: string;
  city: string;
  audienceSize: string;
  name: string;
  email: string;
  phone: string;
  estimatedPrice: number;
  onBack: () => void;
  onConfirm: () => void;
}

const ReviewBooking = ({
  artistName,
  selectedDate,
  eventType,
  city,
  audienceSize,
  name,
  email,
  phone,
  estimatedPrice,
  onBack,
  onConfirm,
}: ReviewBookingProps) => {

  
  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold">
        Review Your Booking
      </h2>

      <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-800 p-6">
        <div className="flex justify-between">
          <span>Artist</span>
          <span>{artistName}</span>
        </div>

        <div className="flex justify-between">
          <span>Date</span>
          <span>{selectedDate}</span>
        </div>

        <div className="flex justify-between">
          <span>Event Type</span>
          <span>{eventType}</span>
        </div>

        <div className="flex justify-between">
          <span>City</span>
          <span>{city}</span>
        </div>

        <div className="flex justify-between">
          <span>Audience</span>
          <span>{audienceSize}</span>
        </div>

        <div className="flex justify-between">
          <span>Name</span>
          <span>{name}</span>
        </div>

        <div className="flex justify-between">
          <span>Email</span>
          <span>{email}</span>
        </div>

        <div className="flex justify-between">
          <span>Phone</span>
          <span>{phone}</span>
        </div>

        <div className="flex justify-between border-t border-slate-700 pt-4 text-xl font-bold text-violet-400">
          <span>Estimated Price</span>
          <span>₹{estimatedPrice.toLocaleString()}</span>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onBack}
          className="rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-6 py-3"
        >
          Back
        </button>

        <button
          onClick={onConfirm}
          className="rounded-lg bg-violet-600 hover:bg-violet-700 px-6 py-3 text-white"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
};

export default ReviewBooking;