import React, { Component } from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    // You can also log the error to an error reporting service
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Container maxWidth="md" sx={{ mt: 8, textAlign: 'center' }}>
          <Box sx={{ mb: 4 }}>
            <ErrorOutlineIcon sx={{ fontSize: 100, color: 'error.main' }} />
          </Box>
          
          <Typography variant="h4" gutterBottom>
            Something went wrong
          </Typography>
          
          <Typography variant="body1" color="textSecondary" paragraph>
            We're sorry for the inconvenience. An unexpected error has occurred.
          </Typography>
          
          {process.env.NODE_ENV === 'development' && this.state.error && (
            <Box 
              component="pre" 
              sx={{ 
                textAlign: 'left', 
                p: 2, 
                mt: 2, 
                backgroundColor: 'background.paper',
                borderRadius: 1,
                maxHeight: 200,
                overflow: 'auto'
              }}
            >
              {this.state.error.toString()}
              <br />
              {this.state.errorInfo?.componentStack}
            </Box>
          )}
          
          <Button 
            variant="contained" 
            color="primary"
            size="large"
            onClick={this.handleReload}
            sx={{ mt: 3 }}
          >
            Reload Page
          </Button>
        </Container>
      );
    }

    return this.props.children; 
  }
}

export default ErrorBoundary;
