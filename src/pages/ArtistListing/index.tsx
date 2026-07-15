// import SearchBar from "../../components/artist/SearchBar";
// import Filters from "../../components/artist/Filters";
// import ArtistCard from "../../components/artist/ArtistCard";
// import Pagination from "../../components/artist/Pagination";
import { useState, useEffect } from "react";
import SearchBar from "../../components/artist/SearchBar";
import ArtistCard from "../../components/artist/ArtistCard";
import ArtistCardSkeleton from "../../components/artist/ArtistCardSkeleton";

import type { Artist } from "../../types/artist";
import { fetchArtists } from "../../services/artistService";

const ArtistListing = () => {
  const [search, setSearch] = useState("");
  const [artists, setArtists] = useState<Artist[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getArtists = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchArtists();

        setArtists(data);
      } catch (error) {
        setError("Failed to load artists.");
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      getArtists();
    }, []);
//   const dummyArtist = {
//   id: 1,
//   name: "Arijit Sharma",
//   category: "Singer",
//   city: "Delhi",
//   startingPrice: 25000,
//   rating: 4.8,
//   image: "https://picsum.photos/seed/artist1/600/600",
//   gallery: [],
//   bio: "Professional live singer.",
//   videos: [],
//   bookedDates: [],
//   reviews: [],
// };
  
  if (error) {
    return <p className="p-10 text-center text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10">
        
        <section className="mb-10 rounded-2xl bg-gradient-to-r from-violet-700 to-fuchsia-600 px-6 py-12  text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Discover Amazing Artists
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm text-violet-100 md:text-base">
            Find singers, DJs, dancers, comedians and more for your next event.
          </p>
        </section>

        <SearchBar
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

{
  loading ? (
    <div className="min-h-screen bg-slate-950">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <ArtistCardSkeleton key={index} />
          ))}
        </div>
      </div>
  ) : (
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {artists.map((artist) => (
            <ArtistCard
              key={artist.id}
              artist={artist}
            />
          ))}
        </div>
  )
}
       

{/* <div className="flex flex-wrap gap-9 ">

        <ArtistCard artist={dummyArtist} />
        <ArtistCard artist={dummyArtist} />
        <ArtistCard artist={dummyArtist} />
</div> */}

        {/* Filters */}

        {/* Artist Grid */}

        {/* Pagination */}
      </div>
    </div>
  );
};

export default ArtistListing;