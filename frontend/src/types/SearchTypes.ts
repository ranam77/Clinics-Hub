import type { ListingItem } from "./ListingItem";
export interface SearchElement {
  Clinic_Id?: number;
  Sp_Id?: number;
  City_Id?: number;
  District_Id?: number;  
  TypingText?: string;
  fromDate?: string | null;
  toDate?: string | null; 
} 

export interface ResultElement {
  cities: ListingItem[];
  districts: ListingItem[];
  clinics: ListingItem[];
  specializations: ListingItem[];
}

 