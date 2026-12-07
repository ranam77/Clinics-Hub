
import { type SearchElement , type ResultElement } from "../types/SearchTypes";
import { type ListingItem  } from "../types/ListingItem";
import { API_BASE_URL  } from "./api";


export async function GetSearch(
    request: SearchElement,
    signal?: AbortSignal
): Promise<ResultElement> {
    try {
        const params = new URLSearchParams(); 
        if (request.City_Id != null)
            params.append("City_Id", String(request.City_Id));
         if (request.District_Id != null)
            params.append("District_Id", String(request.District_Id));
                 if (request.Sp_Id != null)
            params.append("Sp_Id", String(request.Sp_Id));
          if (request.Clinic_Id != null)
            params.append("Clinic_Id", String(request.Clinic_Id));
        const url = `${API_BASE_URL}/api/Search/SearchResults?${params.toString()}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            signal,
        });
        if (response.status === 400)
            throw new Error("Invalid Search Request.");
        if (!response.ok)
            throw new Error("Try Again Later.");

        const data: ResultElement  = await response.json();
        return data;

    } catch (error) {
    if (signal?.aborted || (error instanceof Error && error.name === "AbortError")) {
       return {
        cities: [],
        districts: [],
        clinics: [],
        specializations: []
        }; 
    } 
    throw error;
}
} 
export async function GetCities(
    signal?: AbortSignal
): Promise<ListingItem[]> {
    try { 
      
        const url = `${API_BASE_URL}/api/Search/cities`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            signal,
        });

        if (response.status === 400)
            throw new Error("Invalid Search Request.");

        if (!response.ok)
            throw new Error("Failed to Load Search Results.");

        const data: ListingItem[] = await response.json();       
        return data;

    } catch (error) {
    if (signal?.aborted || (error instanceof Error && error.name === "AbortError")) {
         return  []; 
    }
    console.error("Error loading search results:", error);
    throw error;
}
}



