
import React from "react";
import "./Home.css";

function Home() {
    return (

        
        <div className="home-container">

<h1
    className="text-center text-success"
    style={{
        fontFamily: "Georgia, serif",
        fontSize: "40px",
        fontWeight: "bold",
        fontStyle: "italic",
        letterSpacing: "2px"
    }}
>
    Welcome to AMS University
</h1>

            <div
                id="studentCarousel"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="3000"
            >

                {/* Carousel Indicators */}
                <div className="carousel-indicators">

                    <button
                        type="button"
                        data-bs-target="#studentCarousel"
                        data-bs-slide-to="0"
                        className="active"
                        aria-current="true"
                        aria-label="Slide 1">
                    </button>

                    <button
                        type="button"
                        data-bs-target="#studentCarousel"
                        data-bs-slide-to="1"
                        aria-label="Slide 2">
                    </button>

                    <button
                        type="button"
                        data-bs-target="#studentCarousel"
                        data-bs-slide-to="2"
                        aria-label="Slide 3">
                    </button>

                </div>

                {/* Carousel Images */}
                <div className="carousel-inner">

                    <div className="carousel-item active">
                        <img
                            src="/images/s1.jpg"
                            className="d-block w-100"
                            alt="Students learning"
                        />

                        <div className="carousel-caption">
                            <h3>Welcome Students</h3>
                            <p>Manage Student Details Easily</p>
                        </div>
                    </div>

                    <div className="carousel-item">
                        <img
                            src="/images/s2.jpg"
                            className="d-block w-100"
                            alt="Students studying"
                        />

                        <div className="carousel-caption">
                            <h3>Student Information</h3>
                            <p>Keep Your Student Records Organized</p>
                        </div>
                    </div>

                    <div className="carousel-item">
                        <img
                            src="/images/s3.jpg"
                            className="d-block w-100"
                            alt="Students in classroom"
                        />

                        <div className="carousel-caption">
                            <h3>Student Management</h3>
                            <p>Simple and Easy Management System</p>
                        </div>
                    </div>

                </div>

                {/* Previous Button */}
                <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#studentCarousel"
                    data-bs-slide="prev">

                    <span className="carousel-control-prev-icon"></span>
                    <span className="visually-hidden">Previous</span>
                </button>

                {/* Next Button */}
                <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#studentCarousel"
                    data-bs-slide="next">

                    <span className="carousel-control-next-icon"></span>
                    <span className="visually-hidden">Next</span>
                </button>


{/* Student Information Cards */}
<div className="row mt-5 g-4">

    <div className="col-md-3">
        <div className="card student-card">
            <div className="card-body text-center">
                <h1>👨‍🎓</h1>
                <h4>Total Students</h4>
                <h2>150+</h2>
                <p>Student Details</p>
            </div>
        </div>
    </div>

    <div className="col-md-3">
        <div className="card student-card">
            <div className="card-body text-center">
                <h1>📚</h1>
                <h4>Courses</h4>
                <h2>10+</h2>
                <p>Available Courses</p>
            </div>
        </div>
    </div>

    <div className="col-md-3">
        <div className="card student-card">
            <div className="card-body text-center">
                <h1>📝</h1>
                <h4>Registration</h4>
                <h2>Easy</h2>
                <p>Register New Students</p>
            </div>
        </div>
    </div>

    <div className="col-md-3">
        <div className="card student-card">
            <div className="card-body text-center">
                <h1>📋</h1>
                <h4>Student Records</h4>
                <h2>Manage</h2>
                <p>View Student Information</p>
            </div>
        </div>
    </div>


{/* Student Achievements Section */}
<div className="container mt-5 mb-5">

    <h2 className="achievement-title">
        🏆 Our Student Achievements
    </h2>

    <p className="achievement-subtitle">
        Celebrating Excellence, Talent and Success
    </p>

    <div className="row g-4">

        {/* Gold Medalist */}
        <div className="col-md-3 col-sm-6">
            <div className="achievement-card">
                <div className="achievement-icon">🥇</div>
                <h4>Gold Medalists</h4>
                <h2>25+</h2>
                <p>Students awarded university gold medals.</p>
            </div>
        </div>

        {/* University Rank Holders */}
        <div className="col-md-3 col-sm-6">
            <div className="achievement-card">
                <div className="achievement-icon">🏅</div>
                <h4>Rank Holders</h4>
                <h2>40+</h2>
                <p>Students secured top university ranks.</p>
            </div>
        </div>

        {/* Academic Excellence */}
        <div className="col-md-3 col-sm-6">
            <div className="achievement-card">
                <div className="achievement-icon">🎓</div>
                <h4>Academic Excellence</h4>
                <h2>95%</h2>
                <p>Excellent academic performance.</p>
            </div>
        </div>

        {/* Sports Achievers */}
        <div className="col-md-3 col-sm-6">
            <div className="achievement-card">
                <div className="achievement-icon">🏆</div>
                <h4>Sports Achievers</h4>
                <h2>30+</h2>
                <p>Students achieved success in sports.</p>
            </div>
        </div>

    </div>
</div>



</div>


            </div>
        </div>
    );
}

export default Home;
