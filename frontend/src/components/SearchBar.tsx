
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/useLanguage";
import { translations } from "../context/translations";
import { GetSearch, GetCities } from "../services/SearchAPI";

import SearchableDropdown from "./SearchableDropdown";
import { Search } from "lucide-react";
import "../styles/SearchBar.css";
import type { ListingItem } from "../types/ListingItem";
import { useNavigate } from "react-router-dom";
 interface SearchFilters {
    keyword?: string;
    city?: ListingItem | null;
    district?: ListingItem | null;
    specialty?: ListingItem | null;
    clinic?: ListingItem | null;
}

interface SearchBarProps {
    initialFilters?: SearchFilters;
}
function SearchBar({ initialFilters }: SearchBarProps) { 
    const { language } = useLanguage();
    const t = translations[language];
    const [keyword, setKeyword] = useState(initialFilters?.keyword ?? "");
    const [city, setCity] = useState<ListingItem | null>(
        initialFilters?.city ?? null
    );
    const [district, setDistrict] = useState<ListingItem | null>(
        initialFilters?.district ?? null
    );
    const [specialty, setSpecialty] = useState<ListingItem | null>(
        initialFilters?.specialty ?? null
    );
    const [clinic, setClinic] = useState<ListingItem | null>(
        initialFilters?.clinic ?? null
    );     
    const [cities, setCities] = useState<ListingItem[]>([]);
    const [districts, setDistricts] = useState<ListingItem[]>([]);
    const [specializations, setSpecializations] = useState<ListingItem[]>([]);
    const [clinics, setClinics] = useState<ListingItem[]>([]);
    const [loadingSearch, setLoadingSearch] = useState(false);
    const searchController = useRef<AbortController | null>(null);
    const createController = () => {
        searchController.current?.abort();
        const controller = new AbortController();
        searchController.current = controller;
        return controller;
    };
 useEffect(() => {
    const controller = new AbortController();
    const loadCities = async () => {
        try {
            setLoadingSearch(true);
            const citiesData = await GetCities(controller.signal);
            if (!controller.signal.aborted) {
                setCities(citiesData ?? []);
            }
        } catch (error) {
            if (!controller.signal.aborted) {
                console.error("Error loading cities:", error);
            }
        } finally {
            if (!controller.signal.aborted) {
                setLoadingSearch(false);
            }
        }
    };
    loadCities();
    return () => {controller.abort();};
}, []);
 
    const handleCityChange = async (selectedCity: ListingItem) => {
        const controller = createController();

        setCity(selectedCity);
        setDistrict(null);
        setSpecialty(null);
        setClinic(null);
        setDistricts([]);
        setSpecializations([]);
        setClinics([]);

        if (!selectedCity?.id) {
            setLoadingSearch(false);
            return;
        }

        try {
            setLoadingSearch(true);

            const data = await GetSearch(
                {
                    City_Id: selectedCity.id 
                },
                controller.signal
            );

            if (controller.signal.aborted || !data) return;

            setDistricts(data.districts ?? []);
            setSpecializations(data.specializations ?? []);
            setClinics(data.clinics ?? []);

        } catch (error) {
            if (!controller.signal.aborted) {
                console.error("Error loading city data:", error);
            }
        } finally {
            if (
                searchController.current === controller &&
                !controller.signal.aborted
            ) {
                setLoadingSearch(false);
            }
        }
    };
 
    const handleDistrictChange = async (selectedDistrict: ListingItem) => {
        const controller = createController();

        setDistrict(selectedDistrict);
        setSpecialty(null);
        setClinic(null);
        setSpecializations([]);
        setClinics([]);

        if (!selectedDistrict?.id) {
            setLoadingSearch(false);
            return;
        }

        try {
            setLoadingSearch(true);

            const data = await GetSearch(
                {
                    City_Id: city?.id,
                    District_Id: selectedDistrict.id
                },
                controller.signal
            );

            if (controller.signal.aborted || !data) return;

            setSpecializations(data.specializations ?? []);
            setClinics(data.clinics ?? []);

        } catch (error) {
            if (!controller.signal.aborted) {
                console.error("Error loading district data:", error);
            }
        } finally {
            if (
                searchController.current === controller &&
                !controller.signal.aborted
            ) {
                setLoadingSearch(false);
            }
        }
    };
    const handleSpecialtyChange = async (selectedSpecialty: ListingItem) => {
        const controller = createController();

        setSpecialty(selectedSpecialty);
        setClinic(null);
        setClinics([]);

        if (!selectedSpecialty?.id) {
            setLoadingSearch(false);
            return;
        }

        try {
            setLoadingSearch(true);

            const data = await GetSearch(
                {
                    City_Id: city?.id,
                    District_Id: district?.id,
                    Sp_Id: selectedSpecialty.id
                },
                controller.signal
            );

            if (controller.signal.aborted || !data) return;

            setClinics(data.clinics ?? []);

        } catch (error) {
            if (!controller.signal.aborted) {
                console.error("Error loading specialty data:", error);
            }
        } finally {
            if (
                searchController.current === controller &&
                !controller.signal.aborted
            ) {
                setLoadingSearch(false);
            }
        }
    };

    const handleClinicChange = async (selectedClinic: ListingItem) => {
        const controller = createController();

        setClinic(selectedClinic);

        if (!selectedClinic?.id) {
            setLoadingSearch(false);
            return;
        }

        try {
            setLoadingSearch(true);

            const data = await GetSearch(
                {
                    City_Id: city?.id,
                    District_Id: district?.id,
                    Sp_Id: specialty?.id,
                    Clinic_Id: selectedClinic.id
                },
                controller.signal
            );

            if (controller.signal.aborted || !data) return; 
            setCities(data.cities ?? []);
            setDistricts(data.districts ?? []);
            setSpecializations(data.specializations ?? []);
            setClinics(data.clinics ?? []);

        } catch (error) {
            if (!controller.signal.aborted) {
                console.error("Error loading clinic data:", error);
            }
        } finally {
            if (
                searchController.current === controller &&
                !controller.signal.aborted
            ) {
                setLoadingSearch(false);
            }
        }
    };
    const navigate = useNavigate();
    const handleSearch = () => {
        navigate("/search-results", {
            state: {
                keyword,
                city,
                district,
                specialty,
                clinic,
            },
        });
    };

    return (
        <section
            className="search-section"
            dir={language === "ar" ? "rtl" : "ltr"}
        >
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
                </div>

                <div className="search-filters-row">
                    <div className="search-field">
                        <label>{t.cities}</label>
                        <SearchableDropdown
                            loading={loadingSearch}
                            placeholder={t.chooseCity}
                            options={cities}
                            value={city}
                            onChange={handleCityChange}
                        />   
                    </div>
                    <div className="search-field">
                        <label>{t.districts}</label>
                        <SearchableDropdown
                            loading={loadingSearch}
                            placeholder={t.chooseDistrict}
                            options={districts}
                            value={district}
                            onChange={handleDistrictChange}
                        />
                    </div>
                    <div className="search-field">
                        <label>{t.specializations}</label>
                        <SearchableDropdown
                            loading={loadingSearch}
                            placeholder={t.chooseSpecialty}
                            options={specializations}
                            value={specialty}
                            onChange={handleSpecialtyChange}
                        />
                    </div>
                    <div className="search-field">
                        <label>{t.clinics}</label>
                        <SearchableDropdown
                            loading={loadingSearch}
                            placeholder={t.chooseClinic}
                            options={clinics}
                            value={clinic}
                            onChange={handleClinicChange}
                        />
                    </div>
                    <button
                        type="button"
                        className="search-submit"
                        onClick={handleSearch}
                        disabled={loadingSearch}>
                        {t.search}
                    </button>
                </div>
            </div>
        </section>
    );
}

export default SearchBar;
