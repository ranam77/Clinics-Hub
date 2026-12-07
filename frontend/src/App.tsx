import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Projects  from "./pages/Projects";
import Home  from "./pages/Home";
import Clinics  from "./pages/Clinics";
import Login  from "./pages/Login";
import Specialty  from "./pages/Specialty";
import Signup from "./pages/Signup";
import Doctors from "./pages/Doctors";
import DoctorsTimes from "./pages/DoctorsTimes";
import UsersAppointments from "./pages/UsersAppointments" 
import "./index.css";
import Footer from "./components/Footer";
import SearchResultsPage from "./pages/SearchResultsPage";
function App() {
  return (
      <BrowserRouter>

      <Header />
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/projects/:projectId/clinics"  element={<Clinics/>}/>
         <Route path="/projects/"  element={<Projects/>}/>
        <Route path="/Specialty/:ClId?" element={<Specialty/>}/>
        <Route path="/signup" element={<Signup/>} />
        <Route path="/Doctors/:ClId/:SpId/:SpName" element={<Doctors/>} />
        <Route path="/DoctorsTimes/:Id" element={<DoctorsTimes/>} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/UsersAppointments" element={<UsersAppointments/>} />
        <Route path="/search-results" element={<SearchResultsPage/>} />
      </Routes>
      </main>
            < Footer /> 
    </BrowserRouter>
  );
}

export default App;