import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import type { Artist } from "../../types/artist";
import { fetchArtistById } from "../../services/artistService";
import ArtistGallery from "../../components/artist/ArtistGallery";
import ArtistInfo from "../../components/artist/ArtistInfo";
import Reviews from "../../components/artist/Reviews";
import Videos from "../../components/artist/Videos";
import AvailabilityCalendar from "../../components/artist/AvailabilityCalendar";
import PriceEstimator from "../../components/artist/PriceEstimator";
import { getBookedDates } from "../../services/bookingService";

const ArtistDetails = () => {
  const { id } = useParams();

  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState<Date>();
  const [eventType, setEventType] = useState("");


  const getArtist = async () => {
  try {
    setLoading(true);
    setError("");

    const data = await fetchArtistById(Number(id));

    if (!data) {
      setError("Artist not found.");
      return;
    }

        setArtist(data);
      } catch (error) {
        setError("Failed to load artist.");
      } finally {
        setLoading(false);
      }

    };

    useEffect(() => {
      getArtist();
    }, [id]);

    if (loading) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
          Loading...
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 text-red-500">
          {error}
        </div>
      );
    }

    if (!artist) {
      return null;
    }

  const localBookedDates = getBookedDates()[artist.id] || [];

  
    const allBookedDates = [
      ...new Set([
        ...artist.bookedDates,
        ...localBookedDates,
      ]),
    ];


  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-2">
          <ArtistGallery
            images={artist.gallery}
            name={artist.name}
          />

          <ArtistInfo
            artist={artist}
          />

         <Reviews reviews={artist.reviews} />

          <Videos videos={artist.videos} />
        </div>


          {/* <AvailabilityCalendar
            bookedDates={artist.bookedDates}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          /> */}

          <section className="mt-12 rounded-xl border border-slate-700 bg-slate-900 p-6">
  <h2 className="mb-8 text-3xl font-bold">
    Availability & Pricing
  </h2>

  <div className="grid gap-8 lg:grid-cols-2">
    <AvailabilityCalendar
      bookedDates={allBookedDates}
      selectedDate={selectedDate}
      onDateSelect={setSelectedDate}
    />

    <PriceEstimator
      basePrice={artist.startingPrice}
      artistName={artist.name}
      selectedDate={selectedDate}
      eventType={eventType}
      onEventTypeChange={setEventType}
      artistId={artist.id}
    />
  </div>
</section>
      </div>
    </div>
  );

};

export default ArtistDetails;