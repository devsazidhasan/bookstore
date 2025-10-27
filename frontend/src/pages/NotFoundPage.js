import React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
      <Box sx={{ mb: 4 }}>
        <ErrorOutlineIcon sx={{ fontSize: 100, color: 'error.main' }} />
      </Box>
      
      <Typography variant="h2" gutterBottom>
        404 - Page Not Found
      </Typography>
      
      <Typography variant="h6" color="textSecondary" paragraph sx={{ mb: 4 }}>
        Oops! The page you are looking for doesn't exist or has been moved.
      </Typography>
      
      <Button 
        variant="contained" 
        color="primary"
        size="large"
        onClick={() => navigate('/')}
      >
        Go to Homepage
      </Button>
    </Container>
  );
};

export default NotFoundPage;
