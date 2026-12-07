import { useLocation } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import DoctorResults, {type Doctor} from "../components/DoctorResults";

export default function SearchResultsPage() {
    const location = useLocation();
    const searchFilters = location.state;

    
    const doctors: Doctor[] = [
        {
            id: 1,
            doctorName: "Dr. Ahmed Mohamed",
            specialtyName: "Cardiology",
            clinicName: "Alfa Medical Center",
            districtName: "Olaya, Riyadh"
        },
        {
            id: 2,
            doctorName: "Dr. Sara Ali",
            specialtyName: "Dentistry",
            clinicName: "Care Clinics",
            districtName: "Al Malqa, Riyadh"
        },
        {
            id: 1,
            doctorName: "Dr. Ahmed Mohamed",
            specialtyName: "Cardiology",
            clinicName: "Alfa Medical Center",
            districtName: "Olaya, Riyadh"
        },
        {
            id: 2,
            doctorName: "Dr. Sara Ali",
            specialtyName: "Dentistry",
            clinicName: "Care Clinics",
            districtName: "Al Malqa, Riyadh"

        },

        {
            id: 1,
            doctorName: "Dr. Ahmed Mohamed",
            specialtyName: "Cardiology",
            clinicName: "Alfa Medical Center",
            districtName: "Olaya, Riyadh"
        },
        {
            id: 2,
            doctorName: "Dr. Sara Ali",
            specialtyName: "Dentistry",
            clinicName: "Care Clinics",
            districtName: "Al Malqa, Riyadh"
        }
    ];
    return (
       <main className="page-container">   
            <SearchBar initialFilters={searchFilters}/> 
                <DoctorResults
                    doctors={doctors}
                    language="en"
                    onCheckAppointments={(doctor) => {
                        console.log(doctor);
                    }}
                /> 
        </main>
    );
}