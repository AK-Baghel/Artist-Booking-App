interface FiltersProps {
  city: string;
  category: string;
  price: string;
  sortBy: string;
  onSortChange: (value: string) => void;
  onCityChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onPriceChange: (value: string) => void;
}

const Filters = ({
  city,
  category,
  price,
  sortBy,
  onSortChange,
  onCityChange,
  onCategoryChange,
  onPriceChange,
}: FiltersProps) => {
  return (
    <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <select
        value={city}
        onChange={(e) => onCityChange(e.target.value)}
        className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-white"
      >
        <option value="">All Cities</option>
        <option value="Delhi">Delhi</option>
        <option value="Mumbai">Mumbai</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Jaipur">Jaipur</option>
        <option value="Chandigarh">Chandigarh</option>
      </select>

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-white"
      >
        <option value="">All Categories</option>
        <option value="Singer">Singer</option>
        <option value="Dancer">Dancer</option>
        <option value="DJ">DJ</option>
        <option value="Comedian">Comedian</option>
        <option value="Band">Band</option>
        <option value="Anchor">Anchor</option>
      </select>

      <select
        value={price}
        onChange={(e) => onPriceChange(e.target.value)}
        className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-white"
      >
        <option value="">All Prices</option>
        <option value="under15000">Under ₹15,000</option>
        <option value="15000to30000">₹15,000 - ₹30,000</option>
        <option value="30001to50000">₹30,001 - ₹50,000</option>
        <option value="above50000">Above ₹50,000</option>
      </select>

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-white"
      >
        <option value="">Sort By</option>
        <option value="priceLowToHigh">Price: Low to High</option>
        <option value="priceHighToLow">Price: High to Low</option>
        <option value="ratingLowToHigh">Rating: Low to High</option>
        <option value="ratingHighToLow">Rating: High to Low</option>
      </select>

    </div>
  );
};

export default Filters;