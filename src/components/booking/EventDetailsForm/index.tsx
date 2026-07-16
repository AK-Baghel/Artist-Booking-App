import { useForm } from "react-hook-form";

interface EventDetailsFormProps {
  selectedDate: string;
  eventType: string;
  city: string;
  audienceSize: string;
  onCityChange: (value: string) => void;
  onAudienceSizeChange: (value: string) => void;
  onNext: () => void;
}

interface EventFormData {
  city: string;
  audienceSize: string;
}

const EventDetailsForm = ({
  selectedDate,
  eventType,
  city,
  audienceSize,
  onCityChange,
  onAudienceSizeChange,
  onNext,
}: EventDetailsFormProps) => {


    const {
        register,
        handleSubmit,
        formState: { errors },
        } = useForm<EventFormData>({
        defaultValues: {
            city,
            audienceSize,
        },
    });


    const submitForm = (data: EventFormData) => {
        onCityChange(data.city);
        onAudienceSizeChange(data.audienceSize);

        onNext();
    };

  return (
    <form
        onSubmit={handleSubmit(submitForm)}
        className="space-y-6"
    >
      <div>
        <label className="mb-2 block text-sm font-medium">
          Event Date
        </label>

        <input
          type="text"
          value={selectedDate}
          disabled
          className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-slate-300"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Event Type
        </label>

        <input
          type="text"
          value={eventType}
          disabled
          className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-slate-300"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium"  htmlFor="city">
          Event City
        </label>

        <input
            type="text"
            id="city"
            placeholder="Enter event city"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            {...register("city", {
                required: "City is required",
                minLength: {
                value: 2,
                message: "City must be at least 2 characters",
                },
            })}
        />
        {errors.city && (
            <p className="mt-1 text-sm text-red-500">
                {errors.city.message}
            </p>
        )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="audienceSize">
          Expected Audience Size
        </label>

        <input
            type="number"
            id="audienceSize"
            placeholder="Enter audience size"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            {...register("audienceSize", {
                required: "Audience size is required",
                min: {
                value: 1,
                message: "Audience size must be greater than 0",
                },
            })}
        />
        {errors.audienceSize && (
            <p className="mt-1 text-sm text-red-500">
                {errors.audienceSize.message}
            </p>
        )}

      </div>

      <div className="flex justify-end">
        <button
            type="submit"
            className="rounded-lg bg-violet-600 px-6 py-3 hover:bg-violet-700 text-white"
            >
            Next
            </button>
      </div>
    </form>
  );
};

export default EventDetailsForm;