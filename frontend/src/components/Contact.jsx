
import React from "react";

function Contact() {

    return (
        <div className="container mt-5 mb-5">

            <h1
                className="text-center text-success mb-3"
                style={{
                    fontFamily: "Georgia, serif",
                    fontWeight: "bold",
                    letterSpacing: "2px"
                }}
            >
                Contact Us
            </h1>

            <h3 className="text-center">
                AMS UNIVERSITY
            </h3>

            <p className="text-center text-secondary">
                (Approved by AICTE, Affiliated to Anna University)
                <br />
                EXCELLENCE Institution
                <br />
                Thottiyam, Namakkal District - 637 001,
                Tamilnadu, India.
                <br />
                Phone: 04286 - 280591, 280590
                <br />
                Mobile: 9003884867
                <br />
            </p>

            <hr />

            {/* Principal and Administration */}

            <h3 className="text-success mb-3">Administration Contacts</h3>

            <div className="row g-3">

                <div className="col-md-4">
                    <div className="card shadow p-3 h-100">
                        <h5 className="text-success">Principal</h5>
                        <p>Phone: 04286 - 280590</p>
                        <p>9003884867</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow p-3 h-100">
                        <h5 className="text-success">Vice Principal</h5>
                        <p>Phone: 9003884867</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow p-3 h-100">
                        <h5 className="text-success">Office</h5>
                        <p>04286 - 280590</p>
                        <p>04286 - 280592</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow p-3 h-100">
                        <h5 className="text-success">Office</h5>
                        <p>94433-20486</p>
                        <p>90038-84868</p>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow p-3 h-100">
                        <h5 className="text-success">Fax</h5>
                        <p>04286 - 252590</p>
                    </div>
                </div>

            </div>

            <hr className="my-4" />
            

    

            {/* Department Contacts */}

            <h3 className="text-success mb-3">
                DEPARTMENTS IN ENGG.
            </h3>

            <div className="row g-3">

                
                   
                    <h6>Computer Science and Engineering</h6>
                    <h6>Electronics and Communication Engineering</h6>
                    <h6>Electrical and Electronics Engineering</h6>
                    <h6>Civil Engineering</h6>
                    <h6>Master of Computer Applications (MCA)</h6>
               

            </div>

            <hr className="my-4" />

            {/* Location */}

            <h3 className="text-success mb-3">Our Location</h3>

            <div className="row">

                <div className="col-md-7 mb-3">

<iframe
    title="AMS University Location"
    src="https://maps.google.com/maps?q=Kongunadu%20College%20of%20Engineering%20and%20Technology&t=&z=15&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="350"
    style={{
        border: "0",
        borderRadius: "10px"
    }}
    allowFullScreen
    loading="lazy">
</iframe>
<a
    href="https://www.google.com/maps/search/?api=1&query=Kongunadu+College+of+Engineering+and+Technology"
    target="_blank"
    rel="noreferrer"
    className="btn btn-success mt-3"
>
    View Larger Map
</a>

                </div>

                <div className="col-md-5">

                    <div className="card shadow p-3 h-100">

                        <h5 className="text-success">
                            Travel Information
                        </h5>

                        <p>Chennai - 346 km</p>
                        <p>Coimbatore - 171 km</p>
                        <p>Salem - 74.9 km</p>
                        <p>Trichy - 75.6 km</p>
                        

                        <hr />

                        <h6 className="text-success">
                            Transportation
                        </h6>

                        <p>Nearest Airport: Trichy</p>
                        <p>Railway Junction: Trichy / Namakkal</p>
                        <p>National Highway: NH47</p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Contact;
