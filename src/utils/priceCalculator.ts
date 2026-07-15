export const calculateEstimatedPrice = (
  basePrice: number,
  eventType: string,
  selectedDate?: Date
) => {
  let eventMultiplier = 1;

  switch (eventType) {
    case "Wedding":
      eventMultiplier = 1.5;
      break;

    case "Corporate":
      eventMultiplier = 1.3;
      break;

    case "College Fest":
      eventMultiplier = 1.2;
      break;

    case "Birthday":
      eventMultiplier = 1.1;
      break;

    default:
      eventMultiplier = 1;
  }

  let weekendMultiplier = 1;

  if (selectedDate) {
    const day = selectedDate.getDay();

    if (day === 0 || day === 6) {
      weekendMultiplier = 1.2;
    }
  }

  return Math.round(
    basePrice * eventMultiplier * weekendMultiplier
  );
};