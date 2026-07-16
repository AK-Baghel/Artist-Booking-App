import { useForm } from "react-hook-form";

interface ContactDetailsFormProps {
  name: string;
  email: string;
  phone: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
}

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
}

const ContactDetailsForm = ({
  name,
  email,
  phone,
  onNameChange,
  onEmailChange,
  onPhoneChange,
  onBack,
  onNext,
}: ContactDetailsFormProps) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
        } = useForm<ContactFormData>({
        defaultValues: {
            name,
            email,
            phone,
        },
    });

    const submitForm = (data: ContactFormData) => {
        onNameChange(data.name);
        onEmailChange(data.email);
        onPhoneChange(data.phone);

        onNext();
    };

  return (
    <form
        onSubmit={handleSubmit(submitForm)}
        className="space-y-6"
    >
      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="name">
          Full Name
        </label>

        <input
            type="text"
            id="name"
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
                {...register("name", {
                    required: "Full name is required",
                    minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                    },
                })}
        />
        {errors.name && (
            <p className="mt-1 text-sm text-red-500">
                {errors.name.message}
            </p>
            )}
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="email">
          Email
        </label>

        <input
            type="email"
            id='email'
            placeholder="Enter your email"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            {...register("email", {
                required: "Email is required",
                pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email address",
                },
            })}
            />

            {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                </p>
                )}

      </div>

      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="phone">
          Phone Number
        </label>

        <input
            type="tel"
            id='phone'
            placeholder="Enter your phone number"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3"
            {...register("phone", {
                required: "Phone number is required",
                pattern: {
                value: /^[0-9]{10}$/,
                message: "Phone number must be exactly 10 digits",
                },
            })}
            />

            {errors.phone && (
                <p className="mt-1 text-sm text-red-500">
                    {errors.phone.message}
                </p>
                )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 px-6 py-3"
        >
          Back
        </button>

        <button
            type="submit"
            className="rounded-lg bg-violet-600 px-6 py-3 text-white hover:bg-violet-700"
            >
            Next
        </button>
      </div>
    </form>
  );
};

export default ContactDetailsForm;