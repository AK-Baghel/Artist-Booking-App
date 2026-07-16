import Button from "../../common/Button";
import { calculateEstimatedPrice } from "../../../utils/priceCalculator";
import { useNavigate } from "react-router-dom";

interface PriceEstimatorProps {
  basePrice: number;
  selectedDate?: Date;
  eventType: string;
  artistId: number;
  artistName: string;
  onEventTypeChange: (value: string) => void;
}

const PriceEstimator = ({
  basePrice,
  selectedDate,
  eventType,
  artistId,
  artistName,
  onEventTypeChange,
}: PriceEstimatorProps) => {
  const estimatedPrice = calculateEstimatedPrice(
    basePrice,
    eventType,
    selectedDate
  );


  const navigate = useNavigate();
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">
      <h2 className="text-2xl font-bold">
        Booking Details
      </h2>

      <label className="mt-6 block text-sm text-slate-300">
        Event Type
      </label>

      <select
        value={eventType}
        onChange={(e) => onEventTypeChange(e.target.value)}
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
      >
        <option value="">Select Event Type</option>
        <option value="Wedding">Wedding</option>
        <option value="Corporate">Corporate</option>
        <option value="College Fest">College Fest</option>
        <option value="Birthday">Birthday</option>
        <option value="Private Party">Private Party</option>
      </select>

      <div className="mt-8">

        <div className="flex justify-between mb-6">

        {selectedDate && (
  <div className="mt-6">
    <p className="text-sm text-slate-400">
      Selected Date
    </p>

    <p className="mt-1 text-lg font-semibold text-white">
      {selectedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })}
    </p>
  </div>
)}

{eventType && (
  <div className="mt-5">
    <p className="text-sm text-slate-400">
      Event Type
    </p>

    <p className="mt-1 text-lg font-semibold text-white">
      {eventType}
    </p>
  </div>
)}
</div>
        <p className="text-sm text-slate-400">
          Estimated Price
        </p>

        <h3 className="mt-2 text-4xl font-bold text-violet-400">
          ₹{estimatedPrice.toLocaleString()}
        </h3>
      </div>

      <Button
  disabled={!selectedDate || !eventType}
  className="mt-8 w-full disabled:cursor-not-allowed disabled:opacity-50"
  onClick={() =>
    navigate(`/book/${artistId}`, {
      state: {
        artistName,
        selectedDate,
        eventType,
        estimatedPrice,
      },
    })
  }
>
  Request to Book
</Button>
    </div>
  );
};

export default PriceEstimator;  