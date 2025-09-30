import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getAllUsers } from "../redux/reducers/userSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [input, setInput] = useState({
    name: "",
    email: "",
    gender: "",
    city: "Botad",
  });

  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formdata = new FormData();
    formdata.append("name", input.name);
    formdata.append("email", input.email);
    formdata.append("gender", input.gender);
    formdata.append("city", input.city);
    formdata.append("profile", file);

    await axios.post("http://localhost:9000/api/v1/users", formdata);
    dispatch(getAllUsers());
    navigate("/");
  };

  return (
    <div className="container flex items-center justify-content-center">
      <h2
        className="text-center text-white p-2 m-2"
        style={{ backgroundColor: "blue" }}
      >
        Add New User
      </h2>

      <form className="p-2 m-2" onSubmit={handleSubmit}>
        <div className="form-group m-3">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter Name"
            value={input.name}
            name="name"
            onChange={(e) =>
              setInput({ ...input, [e.target.name]: e.target.value })
            }
          />
        </div>
        <div className="form-group m-3">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter Email"
            value={input.email}
            name="email"
            onChange={(e) =>
              setInput({ ...input, [e.target.name]: e.target.value })
            }
          />
        </div>
        <label htmlFor="gender">Gender</label>
        <div className="form-group">
          <div className="form-check form-check-inline m-3">
            <input
              className="form-check-input"
              type="radio"
              id="male"
              value="Male"
              name="gender"
              onChange={(e) =>
                setInput({ ...input, [e.target.name]: e.target.value })
              }
            />
            <label className="form-check-label" htmlFor="male">
              Male
            </label>
          </div>
          <div className="form-check form-check-inline">
            <input
              className="form-check-input"
              type="radio"
              id="female"
              value="Female"
              name="gender"
              onChange={(e) =>
                setInput({ ...input, [e.target.name]: e.target.value })
              }
            />
            <label className="form-check-label" htmlFor="female">
              Female
            </label>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="city">City</label>
          <select
            className="form-select m-2"
            name="city"
            value={input.city}
            onChange={(e) =>
              setInput({ ...input, [e.target.name]: e.target.value })
            }
          >
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bengaluru">Bengaluru</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Ahmedabad">Ahmedabad</option>
            <option value="Chennai">Chennai</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Pune">Pune</option>
            <option value="Jaipur">Jaipur</option>
            <option value="Lucknow">Lucknow</option>
            <option value="Kanpur">Kanpur</option>
            <option value="Nagpur">Nagpur</option>
            <option value="Indore">Indore</option>
            <option value="Bhopal">Bhopal</option>
            <option value="Patna">Patna</option>
            <option value="Ludhiana">Ludhiana</option>
            <option value="Agra">Agra</option>
            <option value="Nashik">Nashik</option>
            <option value="Vadodara">Vadodara</option>
            <option value="Surat">Surat</option>
            <option value="Coimbatore">Coimbatore</option>
            <option value="Visakhapatnam">Visakhapatnam</option>
            <option value="Thiruvananthapuram">Thiruvananthapuram</option>
            <option value="Ranchi">Ranchi</option>
            <option value="Guwahati">Guwahati</option>

          </select>
        </div>
        <div className="form-group m-3">
          <label htmlFor="profile">Profile</label>
          <input
            type="file"
            name="profile"
            onChange={(e) => setFile(e.target.files[0])}
            className="form-control"
            id="profile"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
        <Link to={"/"}>
          <button type="button" className="btn btn-danger m-3">
            Cancel
          </button>
        </Link>
      </form>
    </div>
  );
};

export default Register;
