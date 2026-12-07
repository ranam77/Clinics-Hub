
import { useParams } from "react-router-dom";
import ListingPage from "../components/ListingPage";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
export default function Specialty() {
const { ClId } = useParams();
const clinicId = ClId && ClId !== "0" ? Number(ClId) : 0;
  return (
    <ListingPage
      title="Specializations"
      apiUrl={`${API_BASE_URL}api/clinics/relatedspeciality/?ClinicID=${clinicId}`}
      viewId={3}
      getLink={(item) => `/Doctors/${clinicId}/${item.id}/${item.name}/`}
      emptyMessage="No clinics found."
    />
  );
}
