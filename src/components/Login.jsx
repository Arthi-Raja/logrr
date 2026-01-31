import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  IconButton,
  TextField,
  Typography,
  Paper,
  Divider,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", remember: false });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    alert(`Login Successful ✅\nEmail: ${form.email}`);
    // Optional: redirect to dashboard later
    // navigate("/dashboard");
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center">
      <Paper elevation={6} sx={{ width: 420, p: 4, borderRadius: 3 }}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h5" fontWeight={700}>
            Welcome Back
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Please enter your detials to continue
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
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

          <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
            <FormControlLabel
              control={<Checkbox name="remember" checked={form.remember} onChange={handleChange} />}
              label="Remember me"
            />
            <Typography variant="body2" sx={{ color: "#667eea", cursor: "pointer" }}>
              Forgot password?
            </Typography>
          </Box>

          {/* Submit */}
          <Button
            fullWidth
            type="submit"
            sx={{
              mt: 2,
              py: 1.4,
              fontWeight: 600,
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "#fff",
              "&:hover": { background: "linear-gradient(135deg, #5568d3, #6b3fa0)" },
            }}
          >
            Sign In
          </Button>

          <Divider sx={{ my: 3 }}>Or continue with</Divider>

          {/* Router Sign up link */}
          <Typography variant="body2" align="center" mt={2}>
            Don't have an account?{" "}
            <span
              style={{ color: "#667eea", fontWeight: 600, cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </Typography>
        </form>
      </Paper>
    </div>
  );
};

export default Login;