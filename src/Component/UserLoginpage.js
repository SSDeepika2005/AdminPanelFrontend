import React, { useState } from 'react';
import "./UserLoginpage.css";
import { useNavigate } from "react-router-dom";
import {
  MDBContainer,
  MDBCol,
  MDBRow,
  MDBBtn,
  MDBCheckbox
} from 'mdb-react-ui-kit';
import "mdb-react-ui-kit/dist/css/mdb.min.css";
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';

const UserLoginpage = () => {
  const navigate = useNavigate();

  // State for email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      // Call backend login API
     const res = await fetch("http://localhost:8080/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({email,password })
});


      const data = await res.json();

      if (data.token) {
        // Save JWT in localStorage
        localStorage.setItem("token", data.token);
localStorage.setItem("role", data.roles);
 localStorage.setItem("email", email);
        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        alert("Invalid credentials!");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    }
  };

  return (
    <MDBContainer fluid className="p-3 my-5">
      <MDBRow>
        <MDBCol col='10' md='6'>
          <img 
            src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.svg" 
            className="img-fluid" 
            alt="Phone" 
          />
        </MDBCol>

        <MDBCol col='4' md='4' className="logincss">
          <h3 className="logintext">Admin Login</h3>

          <h6>Email</h6>
          <FormControl sx={{ width: '40ch', marginBottom: '1rem' }}>
            <OutlinedInput
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </FormControl>

          <h6>Password</h6>
          <FormControl sx={{ width: '40ch', marginBottom: '1rem' }}>
            <OutlinedInput
              placeholder="Enter password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </FormControl>

          <div className="txt">
            <MDBCheckbox name='flexCheck' value='' id='flexCheckDefault' label='Remember me' />
            <a href="!#" className="txt">Forgot password?</a>
          </div>

          <div className="txt" style={{ marginTop: '1rem' }}>
            <MDBBtn onClick={handleLogin}>Sign in</MDBBtn>
          </div>
        </MDBCol>
      </MDBRow>
    </MDBContainer>
  );
};

export default UserLoginpage;
