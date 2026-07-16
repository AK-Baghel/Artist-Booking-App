export interface Booking {
  id: string;
  artistId: number;
  artistName: string;
  date: string;
  eventType: string;
  city: string;
  audienceSize: string;
  customerName: string;
  email: string;
  phone: string;
  estimatedPrice: number;
  status: "Pending" | "Confirmed" | "Cancelled";
  createdAt: string;
}