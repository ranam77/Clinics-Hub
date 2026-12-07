export interface SerchElement {
  Clinic_Id?: number;
  Sp_Id?: number;
  Clity_Id?: number;
  TypingText?: string;
  fromDate?: string | null;
  toDate?: string | null;
} 

export interface ResultElement {
  Cities: CityElement[];
  Districts: DistrictElement[];
  Clinics: ClinicElement[];
  Specializations: SpecializationElement[];
  Doctors: DoctorElement[];
}

export interface CityElement {
  Id: number;
  Name: string;
}

export interface ClinicElement {
  Id: number;
  Name: string;
}

export interface SpecializationElement {
  Id: number;
  Name: string;
}

export interface DoctorElement {
  Id: number;
  Name: string;
}

export interface DistrictElement {
  Id: number;
  Name: string;
}

 