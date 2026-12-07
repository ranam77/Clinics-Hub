
import { useState } from "react";
import { useLanguage } from "../context/useLanguage";
import { translations } from "../context/translations";
import SearchableDropdown from "./SearchableDropdown";
import { Search } from "lucide-react";
import "../styles/SearchBar.css";

function SearchBar() {
  const { language } = useLanguage();
  const t = translations[language];
  const isArabic = language === "ar";

  const [keyword, setKeyword] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [city, setCity] = useState("");
  const [clinic, setClinic] = useState("");
  const [distict, setDistict] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const handleSearch = () => {
    // Search implementation will be added later
  };

  return (
    <section className="search-section" dir={isArabic ? "rtl" : "ltr"}>
      <div className="search-container"> 
        <div className="search-main-row">
          <div className="search-keyword-wrapper">
            <Search size={21} />
            <input
              type="text"
              className="search-keyword-input"
              placeholder="Search clinics, doctors or keywords..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="search-submit"
            onClick={handleSearch}
          >
            {t.search}
          </button>
        </div> 
        <div className="search-filters-row">
          <div className="search-field">
 <label>{t.cities}</label>
          <SearchableDropdown 
            placeholder={t.chooseCity}
            options={[]}
            value={city}
            onChange={setCity}
          />
          </div>
          <div className="search-field">
 <label>{t.districts}</label>
        <SearchableDropdown 
            placeholder={t.chooseDistrict}
            options={[]}
            value={distict}
            onChange={setDistict}
          />
          </div>
          <div className="search-field">
 <label>{t.specializations}</label>
          <SearchableDropdown
            placeholder={t.chooseSpecialty}
            options={[]}
            value={specialty}
            onChange={setSpecialty}
          />
          </div>
<div className="search-field">
 <label>{t.clinics}</label>
<SearchableDropdown
            placeholder={t.chooseClinic}
            options={[]}
            value={clinic}
            onChange={setClinic}
          />

</div>
          
            <div className="search-field">
              <label>{isArabic ? "من تاريخ" : "From Date"}</label>
              <input
                type="date"
                value={fromDate}
                max={toDate || undefined}
                onChange={(e) => setFromDate(e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>{isArabic ? "إلى تاريخ" : "To Date"}</label>
              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) => setToDate(e.target.value)}
              />
            </div>
        </div>

      </div>
      
    </section>
  );
}

export default SearchBar;
