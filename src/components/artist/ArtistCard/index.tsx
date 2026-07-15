import type { Artist } from "../../../types/artist";
import Button from "../../common/Button";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

interface ArtistCardProps {
  artist: Artist;
}

const ArtistCard = ({ artist }: ArtistCardProps) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 transition hover:-translate-y-1 hover:shadow-xl">
      <img
        src={artist.image}
        alt={artist.name}
        className="h-60 w-full object-cover"
      />

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold ">{artist.name}</h2>

          <span className="text-sm text-yellow-400">
            <FaStar/> {artist.rating}
          </span>
        </div>

        <p className="text-sm text-slate-400 p-1">
          {artist.category}
        </p>

        <p className="text-sm text-slate-400 flex items-center gap-1">
          <FaMapMarkerAlt /> {artist.city}
        </p>

        <p className="font-medium text-violet-400 p-1">
          ₹ {artist.startingPrice.toLocaleString()} onwards
        </p>

        <Link to={`/artist/${artist.id}`}>
          <Button className="w-full">
            View Profile
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ArtistCard;