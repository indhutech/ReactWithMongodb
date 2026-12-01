import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import Mission from "./components/Mission";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";



function App()
{
    const [editStudent, setEditStudent] = useState(null);//changes
  return(
  <BrowserRouter>
        <Navbar />

    <div className="container mt-5">
      
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/AboutUs" element={<AboutUs />} />
                <Route path="/mission" element={<Mission />} />
                

<Route path="/contact" element={<Contact />} />
                <Route
                        path="/login"
                        element={
                            <>
                               <h3
                                className="text-center text-success"
                                style={{
                                    fontFamily: "Georgia, serif",
                                    fontSize: "30px",
                                    fontWeight: "bold",
                                    fontStyle: "italic",
                                    letterSpacing: "2px"
                                }}
                            >
                                Welcome to the Register
                            </h3>

      <StudentForm
                                    editStudent={editStudent}
                                    setEditStudent={setEditStudent}
                                />

                                <StudentTable
                                    setEditStudent={setEditStudent}
                                />
                            </>
                        }
                    />
               
               
                <Route path="/services" element={<h2>Services Page</h2>} />
                <Route path="/contact" element={<h2>Contact Page</h2>} />
            </Routes>
          
        
         {/* changes */}

         
        {/*
        <StudentForm editStudent={editStudent} setEditStudent={setEditStudent}/>
        <StudentTable setEditStudent={setEditStudent}/>
        */}
        
    </div>
       <Footer />
    </BrowserRouter>
    
  );
  
}
export default App;