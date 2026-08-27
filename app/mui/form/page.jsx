"use client";

import {Alert,Box,Button,Card,CardContent,Checkbox,FormControl,FormControlLabel,FormLabel,MenuItem,Radio,RadioGroup,Select,Snackbar,TextField,Typography,} from "@mui/material";

import { useState } from "react";

export default function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [gender, setGender] = useState("");
  const [terms, setTerms] = useState(false);
  const [open, setOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name || !email || !role || !gender || !terms) {
      alert("Please complete all fields.");
      return;
    }

    setOpen(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "background.default",
        py: 5,
        px: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 600,
          margin: "auto",
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            User Registration
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Create a new user account.
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            {/* Name */}
            <TextField
              label="Full Name"
              fullWidth
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              sx={{ mb: 2 }}
            />

            {/* Email */}
            <TextField
              label="Email Address"
              type="email"
              fullWidth
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              sx={{ mb: 2 }}
            />

            {/* Role */}
            <FormControl fullWidth sx={{ mb: 2 }}>
              <FormLabel sx={{ mb: 1 }}>
                Select Role
              </FormLabel>

              <Select
                value={role}
                onChange={(event) => setRole(event.target.value)}
                displayEmpty
              >
                <MenuItem value="">
                  Select a role
                </MenuItem>

                <MenuItem value="developer">
                  Developer
                </MenuItem>

                <MenuItem value="designer">
                  Designer
                </MenuItem>

                <MenuItem value="manager">
                  Manager
                </MenuItem>
              </Select>
            </FormControl>

            {/* Gender */}
            <FormControl sx={{ mb: 2 }}>
              <FormLabel>Gender</FormLabel>

              <RadioGroup
                row
                value={gender}
                onChange={(event) => setGender(event.target.value)}
              >
                <FormControlLabel
                  value="male"
                  control={<Radio />}
                  label="Male"
                />

                <FormControlLabel
                  value="female"
                  control={<Radio />}
                  label="Female"
                />

                <FormControlLabel
                  value="other"
                  control={<Radio />}
                  label="Other"
                />
              </RadioGroup>
            </FormControl>

            {/* Terms */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={terms}
                  onChange={(event) =>
                    setTerms(event.target.checked)
                  }
                />
              }
              label="I agree to the terms and conditions"
            />

            {/* Submit */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              sx={{ mt: 3 }}
            >
              Register
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Success Message */}
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={() => setOpen(false)}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setOpen(false)}
        >
          User registered successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}   