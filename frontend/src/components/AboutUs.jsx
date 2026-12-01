
import React from "react";

function AboutUs() {
    return (
        <div className="container mt-5 mb-5">

            <h1
                className="text-center text-success mb-5"
                style={{
                    fontFamily: "Georgia, serif",
                    fontWeight: "bold",
                    letterSpacing: "2px"
                }}
            >
                Welcome to AMS University!
            </h1>

            <div className="row align-items-center">

                {/* Left Side Image */}
                <div className="col-md-5 mb-4">

                    <img
                        src="/images/uni.jpg"
                        alt="AMS University"
                        className="img-fluid rounded shadow"
                        style={{
                            width: "100%",
                            height: "350px",
                            objectFit: "cover"
                        }}
                    />

                </div>

                {/* Right Side Content */}
                <div className="col-md-7">

                    <h3 className="text-success"
                        style={{ fontFamily: "Georgia, serif" }}>
                        About Our University
                    </h3>

                    <p style={{
                        fontFamily: "Georgia, serif",
                        fontSize: "18px",
                        lineHeight: "1.9",
                        color: "#444",
                        textAlign: "justify"
                    }}>
                        We provide quality education and encourage
                        students to achieve academic excellence.
                        Our university focuses on innovation,
                        creativity, practical knowledge and
                        student development.
                    </p>

                    <h4 className="text-success mt-4">
                        Our Vision
                    </h4>

                    <p>
                        To develop talented, confident and successful
                        students through quality education.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default AboutUs;
