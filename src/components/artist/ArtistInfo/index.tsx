import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import type { Artist } from "../../../types/artist";

interface ArtistInfoProps {
  artist: Artist;
}

const ArtistInfo = ({ artist }: ArtistInfoProps) => {
  return (
    <div className="flex flex-col justify-center">
      <span className="mb-2 inline-block w-fit rounded-full bg-violet-600 px-3 py-1 text-sm">
        {artist.category}
      </span>

      <h1 className="text-4xl font-bold">{artist.name}</h1>

      <div className="mt-6 flex items-center gap-2 text-slate-300">
        <FaMapMarkerAlt className="text-violet-400" />
        <span>{artist.city}</span>
      </div>

      <div className="mt-3 flex items-center gap-2 text-yellow-400">
        <FaStar />
        <span>{artist.rating}</span>
      </div>

      <h2 className="mt-6 text-3xl font-bold text-violet-400">
        ₹{artist.startingPrice.toLocaleString()}
      </h2>

      <p className="mt-6 leading-7 text-slate-300">
        {artist.bio}
      </p>

    </div>
  );
};

export default ArtistInfo;