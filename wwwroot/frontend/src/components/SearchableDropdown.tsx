import { useState } from "react";

type SearchableDropdownProps = { 
  placeholder: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

export default function SearchableDropdown({
  placeholder,
  options,
  value,
  onChange,
}: SearchableDropdownProps) {
  const [open, setOpen] = useState(false);

  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div className="search-field searchable-field">
      <div className="dropdown-wrapper">
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={e => {
            onChange(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
        />

       <span className="dropdown-arrow"></span>

        {open && (
          <ul className="dropdown-options">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <li
                  key={index}
                  onMouseDown={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                >
                  {option}
                </li>
              ))
            ) : (
              <li className="no-options">No results found</li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
