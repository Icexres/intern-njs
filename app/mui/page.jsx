"use client";

import {AppBar,Toolbar,Typography,Button,Container,Grid,Card,CardContent,Box,ThemeProvider,createTheme,} from "@mui/material";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
    },
    background: {
      default: "#121212",
      paper: "#1e1e1e",
    },
  },
});

export default function Home() {
  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "background.default",
          color: "text.primary",
        }}
      >
        {/* Navbar */}
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              My Dashboard
            </Typography>

            <Button color="inherit">Profile</Button>
            <Button color="inherit">Logout</Button>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Container sx={{ mt: 5 }}>
          <Typography variant="h4" gutterBottom>
            Dashboard
          </Typography>

          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Welcome back! Here is an overview of your account.
          </Typography>

          {/* Dashboard Cards */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    Total Users
                  </Typography>

                  <Typography variant="h3" sx={{ mt: 2 }}>
                    1,250
                  </Typography>

                  <Typography color="success.main">
                    +12% this month
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    Orders
                  </Typography>

                  <Typography variant="h3" sx={{ mt: 2 }}>
                    856
                  </Typography>

                  <Typography color="success.main">
                    +8% this month
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6">
                    Revenue
                  </Typography>

                  <Typography variant="h3" sx={{ mt: 2 }}>
                    $24K
                  </Typography>

                  <Typography color="success.main">
                    +15% this month
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Recent Activity */}
          <Box
            sx={{
              mt: 5,
              p: 3,
              backgroundColor: "background.paper",
              borderRadius: 2,
            }}
          >
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>

            <Typography color="text.secondary">
              You have 5 new orders and 12 new users today.
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}