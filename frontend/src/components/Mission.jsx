
import React from "react";

function Mission() {
    return (
        <div className="container mt-5 mb-5">

            <h1
                className="text-center text-success"
                style={{
                    fontFamily: "Georgia, serif",
                    fontWeight: "bold",
                    letterSpacing: "2px"
                }}
            >
                Our Mission
            </h1>

            <div
                className="mt-4 p-4 shadow rounded"
                style={{
                    backgroundColor: "#f0fff4",
                    borderLeft: "5px solid #198754"
                }}
            >
                <p
                    style={{
                        fontFamily: "Georgia, serif",
                        fontSize: "19px",
                        lineHeight: "1.9",
                        color: "#333333",
                        textAlign: "justify"
                    }}
                >
                    To transfer innovative ideas, creativity and
                    excellence of the students in an environment
                    in-built with team spirits, integrity and mutual
                    trust, thus seeding entrepreneurship among the
                    students, to minimize education gap coupled with
                    optional specialization to include the idea of
                    research in the minds of talented youth.
                </p>
            </div>

        </div>
    );
}

export default Mission;
