import { useState } from "react";
import type { ListingItem } from "../types/ListingItem";
import "../index.css";
type SearchableDropdownProps = {
  placeholder: string;
  loading: boolean;
  options: ListingItem[];
  value: ListingItem | null;
  onChange: (value: ListingItem) => void; 
};

export default function SearchableDropdown({
  placeholder,
  loading,
  options,
  value,
  onChange,
}: SearchableDropdownProps) {
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState<string>("");
  const filteredOptions = options.filter((option) =>
    (option.name ?? "").toLowerCase().includes(searchText.toLowerCase())
);

  const handleSelect = (option: ListingItem) => {
    onChange(option);
    setSearchText(option.name ?? "");
    setOpen(false);
  };

  return (
   <div className="searchable-field">
    <div className={`dropdown-wrapper ${open ? "is-open" : ""}`}>
        <input
            type="text"
            value={open ? searchText : value?.name ?? ""}
            disabled={loading}
            placeholder={loading ? "Loading..." : placeholder} 
            onChange={e => {
                setSearchText(e.target.value);
                setOpen(true);
                if (value) {
                    onChange(null as unknown as ListingItem);
                }
            }}
            onFocus={() => {
                setSearchText("");
                setOpen(true);
            }}
            onBlur={() => {
                setTimeout(() => setOpen(false), 150);
            }}
        />

        <span className={`dropdown-arrow ${open ? "rotated" : ""}`} />

        {open && !loading && (
            <ul className="dropdown-options">
                {filteredOptions.length > 0 ? (
                    filteredOptions.map(option => (
                        <li
                            key={option.id}
                            className={value?.id === option.id ? "selected" : ""}
                            onMouseDown={() => handleSelect(option)}
                        >
                            <span className="option-name">
                                {option.name}
                            </span>

                            {value?.id === option.id && (
                                <span className="option-check">✓</span>
                            )}
                        </li>
                    ))
                ) : (
                    <li className="no-options">
                        No results found
                    </li>
                )}
            </ul>
        )}
    </div>
</div>
  );
}
