import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

interface AvailabilityCalendarProps {
  bookedDates: string[];
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
}

const AvailabilityCalendar = ({
  bookedDates,
  selectedDate,
  onDateSelect
}: AvailabilityCalendarProps) => {
  
    const today = new Date();
today.setHours(0, 0, 0, 0);

const disabledDays = [
  { before: today },
  ...bookedDates.map((date) => new Date(date)),
];

  return (
//    <section className="mt-12">
//   <h2 className="mb-6 text-2xl font-bold text-white">
//     Availability
//   </h2>

//   <div className="w-full rounded-xl border border-slate-700 bg-slate-900 p-6">
//     <div className="flex justify-center">
//      <DayPicker
//         mode="single"
//         selected={selectedDate}
//         onSelect={onDateSelect}
//         disabled={disabledDays}
//         />
//     </div>
//   </div>
// </section>

<div className="flex justify-center">
  <DayPicker
    mode="single"
    selected={selectedDate}
    onSelect={onDateSelect}
    disabled={disabledDays}
  />
</div>
  );
};

export default AvailabilityCalendar;