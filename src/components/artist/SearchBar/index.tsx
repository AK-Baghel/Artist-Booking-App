import type { ChangeEvent } from "react";
import Input from "../../common/Input";

interface SearchBarProps {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="mb-8">
      <Input
        type="text"
        placeholder="Search by artist name or category..."
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default SearchBar;