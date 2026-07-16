interface BookingStepperProps {
  currentStep: number;
}

const BookingStepper = ({
  currentStep,
}: BookingStepperProps) => {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-900 p-5">
      <div className="text-center">
        <div
            className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                currentStep >= 1
                ? "bg-violet-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
            >
            1
            </div>

        <p
            className={`mt-2 text-sm ${
                currentStep >= 1
                ? "text-white"
                : "text-slate-400"
            }`}
            >
            Event Details
            </p>
      </div>

      <div className="h-1 flex-1 bg-slate-700 mx-4" />

      <div className="text-center">
        <div
            className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                currentStep >= 2
                ? "bg-violet-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
            >
            2
            </div>

        <p
            className={`mt-2 text-sm ${
                currentStep >= 2
                ? "text-white"
                : "text-slate-400"
            }`}
            >
            Contact
            </p>
      </div>

      <div className="h-1 flex-1 bg-slate-700 mx-4" />

      <div className="text-center">
        <div
            className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full font-semibold ${
                currentStep >= 3
                ? "bg-violet-600 text-white"
                : "bg-slate-700 text-slate-300"
            }`}
            >
            3
            </div>

        <p
            className={`mt-2 text-sm ${
                currentStep >= 3
                ? "text-white"
                : "text-slate-400"
            }`}
            >
            Review
            </p>
      </div>
    </div>
  );
};

export default BookingStepper;