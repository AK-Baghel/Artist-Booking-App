import BookingStepper from "../../components/booking/BookingStepper";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useState } from "react";

import EventDetailsForm from "../../components/booking/EventDetailsForm";
import ContactDetailsForm from "../../components/booking/ContactDetailsForm";
import ReviewBooking from "../../components/booking/ReviewBooking";
import { createBooking } from "../../services/bookingService";
import Button from "../../components/common/Button";
import { saveBooking } from "../../services/bookingService";
import { saveBookedDate } from "../../services/bookingService";

const Booking = () => {

  const location = useLocation();

  const [step, setStep] = useState(1);

  const [city, setCity] = useState("");
  const [audienceSize, setAudienceSize] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

    const bookingState = location.state as
    | {
        selectedDate: Date;
        eventType: string;
        artistName: string;
        estimatedPrice: number;
      }
    | undefined;


  if (!bookingState) {
    return <Navigate to="/" replace />;
  }

  const {
    selectedDate,
    eventType,
    estimatedPrice,
    artistName
  } = bookingState;


  const handleBooking = async (shouldFail: boolean) => {
    try {
      setLoading(true);
      setError("");

      await createBooking(shouldFail);

      const bookingDate = [
  selectedDate.getFullYear(),
  String(selectedDate.getMonth() + 1).padStart(2, "0"),
  String(selectedDate.getDate()).padStart(2, "0"),
].join("-");

saveBooking({
  id: crypto.randomUUID(),
  artistId: Number(location.pathname.split("/").pop()),
  artistName,
  date: bookingDate,
  eventType,
  city,
  audienceSize,
  customerName: name,
  email,
  phone,
  estimatedPrice,
  status: "Pending",
  createdAt: new Date().toISOString(),
});

saveBookedDate(
  Number(location.pathname.split("/").pop()),
  bookingDate
);

      setSuccess(true);

    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
      <div className="flex gap-2">
        <span className="h-3 w-3 animate-bounce rounded-full bg-violet-500" />
        <span
          className="h-3 w-3 animate-bounce rounded-full bg-violet-500"
          style={{ animationDelay: "0.15s" }}
        />
        <span
          className="h-3 w-3 animate-bounce rounded-full bg-violet-500"
          style={{ animationDelay: "0.3s" }}
        />
      </div>

      <h2 className="mt-8 text-2xl font-semibold">
        Booking your artist...
      </h2>

      <p className="mt-2 text-slate-400">
        Please don't close this page.
      </p>
    </div>
  );
}

  if (success) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="text-4xl font-bold text-green-500">
        Booking Confirmed 🎉
      </h1>

      <p className="mt-4 text-slate-300">
        Your booking request has been submitted successfully.
      </p>

<Link to="/dashboard" className="mt-8">
      <Button className="mt-8">
        View My Bookings
      </Button>
</Link>

    </div>
  );
}

  

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <h1 className="mb-8 text-4xl font-bold">
          Book Your Artist
        </h1>

        <BookingStepper currentStep={step} />

        <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">

          {error && (
            <div className="mb-6 rounded-lg border border-red-500/30 bg-red-500/10 p-4">
              <p className="text-red-400">{error}</p>

              <button
                onClick={() => handleBooking(false)}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-white transition hover:bg-red-700"
              >
                Retry
              </button>
            </div>
          )}
          
          {step === 1 && (
            <EventDetailsForm
              selectedDate={new Date(selectedDate).toLocaleDateString()}
              eventType={eventType}
              city={city}
              audienceSize={audienceSize}
              onCityChange={setCity}
              onAudienceSizeChange={setAudienceSize}
              onNext={() => setStep(2)}
            />
          )}

          {step === 2 && (
            <ContactDetailsForm
              name={name}
              email={email}
              phone={phone}
              onNameChange={setName}
              onEmailChange={setEmail}
              onPhoneChange={setPhone}
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
            />
          )}


          {step === 3 && (
            <ReviewBooking
              artistName={artistName}
              selectedDate={new Date(selectedDate).toLocaleDateString()}
              eventType={eventType}
              city={city}
              audienceSize={audienceSize}
              name={name}
              email={email}
              phone={phone}
              estimatedPrice={estimatedPrice}
              onBack={() => setStep(2)}
              onConfirm={()=> handleBooking(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;