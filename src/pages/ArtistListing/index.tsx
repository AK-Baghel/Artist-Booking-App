// import SearchBar from "../../components/artist/SearchBar";
// import Filters from "../../components/artist/Filters";
// import ArtistCard from "../../components/artist/ArtistCard";
// import Pagination from "../../components/artist/Pagination";
import { useState, useEffect } from "react";
import SearchBar from "../../components/artist/SearchBar";
import ArtistCard from "../../components/artist/ArtistCard";
import ArtistCardSkeleton from "../../components/artist/ArtistCardSkeleton";
import EmptyState from "../../components/common/EmptyState";
import Filters from "../../components/artist/Filters";

import type { Artist } from "../../types/artist";
import { fetchArtists } from "../../services/artistService";
import Pagination from "../../components/artist/Pagination";

const ArtistListing = () => {
  const [search, setSearch] = useState("");
  const [artists, setArtists] = useState<Artist[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [sortBy, setSortBy] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const artistsPerPage = 8;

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

    useEffect(() => {
      setCurrentPage(1);
    }, [search, selectedCity, selectedCategory, selectedPrice, sortBy]);

    const filteredArtists = artists.filter((artist) => {

      const matchesSearch =
        artist.name.toLowerCase().includes(search.toLowerCase()) ||
        artist.category.toLowerCase().includes(search.toLowerCase());

      const matchesCity =
        selectedCity === "" || artist.city === selectedCity;

      const matchesCategory =
        selectedCategory === "" ||
        artist.category === selectedCategory;

      let matchesPrice = true;

      if (selectedPrice === "under15000") {
        matchesPrice = artist.startingPrice < 15000;
      } else if (selectedPrice === "15000to30000") {
        matchesPrice =
          artist.startingPrice >= 15000 &&
          artist.startingPrice <= 30000;
      } else if (selectedPrice === "30001to50000") {
        matchesPrice =
          artist.startingPrice > 30000 &&
          artist.startingPrice <= 50000;
      } else if (selectedPrice === "above50000") {
        matchesPrice = artist.startingPrice > 50000;
      }


      return (
        matchesSearch &&
        matchesCity &&
        matchesCategory &&
        matchesPrice
      );
    });

    const sortedArtists = [...filteredArtists];

      if (sortBy === "priceLowToHigh") {
        sortedArtists.sort(
          (a, b) => a.startingPrice - b.startingPrice
        );
      }

      if (sortBy === "priceHighToLow") {
        sortedArtists.sort(
          (a, b) => b.startingPrice - a.startingPrice
        );
      }

      if (sortBy === "ratingLowToHigh") {
        sortedArtists.sort(
          (a, b) => a.rating - b.rating
        );
      }

      if (sortBy === "ratingHighToLow") {
        sortedArtists.sort(
          (a, b) => b.rating - a.rating
        );
      }


      const totalPages = Math.ceil(
        sortedArtists.length / artistsPerPage
      );

      const startIndex = (currentPage - 1) * artistsPerPage;

      const paginatedArtists = sortedArtists.slice(
        startIndex,
        startIndex + artistsPerPage
      );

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

        <Filters
          city={selectedCity}
          category={selectedCategory}
          price={selectedPrice}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onCityChange={setSelectedCity}
          onCategoryChange={setSelectedCategory}
          onPriceChange={setSelectedPrice}
        />

        {
          loading ? (
            
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <ArtistCardSkeleton key={index} />
                  ))}
                </div>
          ) : (
                <div className="min-h-screen bg-slate-950">

                {paginatedArtists.length > 0 ? (
                  
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {paginatedArtists.map((artist) => (
                      <ArtistCard key={artist.id} artist={artist} />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    title="No Artists Found"
                    description="Try changing your search or filters."
                  />
                )}
              </div>
          )
        }
       
       {
        paginatedArtists.length!=0 ? (

          <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
        ) : ''
       }

      </div>
    </div>
  );
};

export default ArtistListing;