import {
    MapPin,
    Hospital,
    UserRound,
    CalendarDays,
    SearchX
} from "lucide-react";
import "../styles/DoctorResults.css"; 
import { useLanguage } from "../context/useLanguage";
import { translations } from "../context/translations"; 
export interface Doctor {
    id: number;
    doctorName: string;
    specialtyName: string;
    clinicName: string;
    districtName?: string;
    imageUrl?: string;
}

interface DoctorResultsProps {
    doctors: Doctor[];
    language?: string;
    loading?: boolean;
    onCheckAppointments: (doctor: Doctor) => void;
}

export default function DoctorResults({
    doctors, 
    loading = false,
    onCheckAppointments
}: DoctorResultsProps) {
    const { language } = useLanguage();
    const isArabic = language === "ar";    
    const t = translations[language].doctorResults;
    return (
        <section className="page-container"  dir={isArabic ? "rtl" : "ltr"}>
            <div className="doctor-results-header">
                <div>
                    <h2>{t.title}</h2>
                    <p>{t.subtitle}</p>
                </div>
                {!loading && (
                    <span className="doctor-count">
                        {doctors.length} {t.doctors}
                    </span>
                )}
            </div>
            {loading && (
                <div className="doctor-loading">
                    <span className="doctor-spinner" />
                    {t.loading}
                </div>
            )}
            {!loading && doctors.length > 0 && (

                <div className="doctor-grid doctors-container">
                    {doctors.map((doctor) => (
                        <article  className="doctor-card"  key={doctor.id}>
                            <div className="doctor-card-profile">
                                <div className="doctor-avatar">
                                    {doctor.imageUrl ? (
                                        <img
                                            src={doctor.imageUrl}
                                            alt={doctor.doctorName}
                                        />
                                    ) : (
                                        <UserRound size={38} />
                                    )}
                                </div>
                                <h3>{doctor.doctorName}</h3>
                                <span className="doctor-specialty">
                                    {doctor.specialtyName}
                                </span>
                            </div>
                            <div className="doctor-card-details">
                                <div className="doctor-detail">
                                    <Hospital size={18} />
                                    <span>{doctor.clinicName}</span>
                                </div>
                                {doctor.districtName && (
                                    <div className="doctor-detail">
                                        <MapPin size={18} />
                                        <span>{doctor.districtName}</span>
                                    </div>
                                )}
                            </div>
                            <button
                                type="button" 
                                className="appointment-button"
                                onClick={() =>onCheckAppointments(doctor) } >
                                <CalendarDays size={18} />
                                {t.appointments}
                            </button>
                        </article>

                    ))}

                </div>
            )}
            {!loading && doctors.length === 0 && (
                <div className="doctor-empty">
                    <SearchX size={42} />
                    <h3>{t.noResults}</h3>
                </div>
            )}
        </section>
    );
}
