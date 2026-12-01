
import { useEffect, useState } from "react";
import api from "../services/api";

function StudentForm({ editStudent, setEditStudent }) {

    const [student, setStudent] = useState({
        name: "",
        email: "",
        course: ""
    });

    useEffect(() => {
        if (editStudent) {
            setStudent(editStudent);
        }
    }, [editStudent]);

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (student._id) {

                await api.put(`/students/${student._id}`, student);

                alert("Student updated successfully!");

                setEditStudent(null);
            }
            else {

                await api.post("/students", student);

                alert("Student Registered Successfully!");
            }

            setStudent({
                name: "",
                email: "",
                course: ""
            });

        }
        catch (error) {
            alert("Error");
            console.log(error);
        }
    };

    return (
        <div className="container mt-4 mb-4">

           <h5
                className="text-success text-left"
                style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "25px",
                    fontWeight: "bold",
                    fontStyle: "italic",
                    letterSpacing: "1.5px"
                }}
            >
                  Student Register
            </h5><br/>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">
                    <label>Name</label>
                    <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={student.name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Email</label>
                    <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={student.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label>Course</label>
                    <input
                        type="text"
                        className="form-control"
                        name="course"
                        value={student.course}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    {student._id ? "Update" : "Register"}
                </button>

            </form>
        </div>
    );
}

export default StudentForm;
