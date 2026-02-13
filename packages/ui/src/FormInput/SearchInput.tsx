import { Search } from "lucide-react";
import "./SearchInput.css";
import { useState } from "react";

interface SearchInputProps {
  placeholder: string;
  onSearch: (value: string) => void;
}

export function SearchInput(props: SearchInputProps) {
  const { placeholder, onSearch } = props;
  const [searchKeyword, setSearchKeyword] = useState("");
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <Search className="__search-icon" size={20} />
      <input
        className="__search-input"
        type="text"
        placeholder={placeholder}
        onChange={(e) => setSearchKeyword(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSearch(searchKeyword);
          }
        }}
        value={searchKeyword}
      />
    </div>
  );
}
