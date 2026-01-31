import React, { useState } from "react";
import {
  Box,
  Button,
  Divider,
  IconButton,
  TextField,
  Typography,
  Paper,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import PersonIcon from "@mui/icons-material/Person";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.gender) {
      alert("Please fill all fields");
      return;
    }

    alert(`Registration Successful ✅\nName: ${form.name}\nGender: ${form.gender}`);
    navigate("/");
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <Paper elevation={6} sx={{ width: 420, p: 4, borderRadius: 3 }}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h5" fontWeight={700}>
            Create Account
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Fill details to register
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            margin="normal"
            required
            InputProps={{
              startAdornment: <PersonIcon sx={{ mr: 1, color: "gray" }} />,
            }}
          />

          {/* Email */}
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            margin="normal"
            required
            InputProps={{
              startAdornment: <EmailIcon sx={{ mr: 1, color: "gray" }} />,
            }}
          />

          {/* Password */}
          <TextField
            fullWidth
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={handleChange}
            margin="normal"
            required
            InputProps={{
              startAdornment: <LockIcon sx={{ mr: 1, color: "gray" }} />,
              endAdornment: (
                <IconButton onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              ),
            }}
          />

          {/* Gender */}
          <FormControl component="fieldset" sx={{ mt: 2 }}>
            <FormLabel component="legend">Gender</FormLabel>
            <RadioGroup
              row
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <FormControlLabel value="Male" control={<Radio />} label="Male" />
              <FormControlLabel value="Female" control={<Radio />} label="Female" />
              <FormControlLabel value="Other" control={<Radio />} label="Other" />
            </RadioGroup>
          </FormControl>

          {/* Submit */}
          <Button
            fullWidth
            type="submit"
            sx={{
              mt: 3,
              py: 1.4,
              fontWeight: 600,
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "#fff",
              "&:hover": {
                background: "linear-gradient(135deg, #5568d3, #6b3fa0)",
              },
            }}
          >
            Register
          </Button>

          <Divider sx={{ my: 3 }} />

          {/* Login link */}
          <Typography variant="body2" align="center" mt={2}>
            Already have account?{" "}
            <span
              style={{ color: "#667eea", fontWeight: 600, cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              Login
            </span>
          </Typography>
        </form>
      </Paper>
    </div>
  );
};

export default Register;