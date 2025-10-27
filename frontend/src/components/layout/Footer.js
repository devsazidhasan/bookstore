import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Link,
  Divider,
  IconButton
} from '@mui/material';
import { 
  Facebook as FacebookIcon, 
  Twitter as TwitterIcon, 
  Instagram as InstagramIcon,
  LinkedIn as LinkedInIcon
} from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[800],
        p: 6,
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              BookStore
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your one-stop destination for all your reading needs. Find the best books across all genres.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Quick Links
            </Typography>
            <Box>
              <Link component={RouterLink} to="/" color="inherit" display="block" mb={1}>
                Home
              </Link>
              <Link component={RouterLink} to="/books" color="inherit" display="block" mb={1}>
                Books
              </Link>
              <Link component={RouterLink} to="/categories" color="inherit" display="block" mb={1}>
                Categories
              </Link>
              <Link component={RouterLink} to="/about" color="inherit" display="block" mb={1}>
                About Us
              </Link>
              <Link component={RouterLink} to="/contact" color="inherit" display="block">
                Contact
              </Link>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Customer Service
            </Typography>
            <Box>
              <Link component={RouterLink} to="/shipping" color="inherit" display="block" mb={1}>
                Shipping Policy
              </Link>
              <Link component={RouterLink} to="/returns" color="inherit" display="block" mb={1}>
                Return Policy
              </Link>
              <Link component={RouterLink} to="/privacy" color="inherit" display="block" mb={1}>
                Privacy Policy
              </Link>
              <Link component={RouterLink} to="/terms" color="inherit" display="block">
                Terms & Conditions
              </Link>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Connect With Us
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Follow us on social media for the latest updates and offers.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <IconButton aria-label="Facebook" color="primary">
                <FacebookIcon />
              </IconButton>
              <IconButton aria-label="Twitter" color="primary">
                <TwitterIcon />
              </IconButton>
              <IconButton aria-label="Instagram" color="primary">
                <InstagramIcon />
              </IconButton>
              <IconButton aria-label="LinkedIn" color="primary">
                <LinkedInIcon />
              </IconButton>
            </Box>
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Subscribe to our newsletter
              </Typography>
              {/* Add newsletter subscription form here */}
            </Box>
          </Grid>
        </Grid>
        <Divider sx={{ my: 4 }} />
        <Grid container justifyContent="space-between" alignItems="center">
          <Grid item>
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} BookStore. All rights reserved.
            </Typography>
          </Grid>
          <Grid item>
            <Typography variant="body2" color="text.secondary">
              Made with ❤️ for book lovers
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Footer;
