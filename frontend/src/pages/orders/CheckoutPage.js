import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { useCart } from '../../context/cartContext';
import { useAuth } from '../../context/authContext';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Paper,
  Divider,
  TextField,
  FormControlLabel,
  Checkbox,
  Card,
  CardContent,
  Stepper,
  Step,
  StepLabel,
  CircularProgress
} from '@mui/material';

const CheckoutPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [shippingAddress, setShippingAddress] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [loading, setLoading] = useState(false);
  
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    // Pre-fill user data if available
    if (user) {
      setShippingAddress(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.email || '',
        ...(user.shippingAddress || {})
      }));
    }
  }, [user]);

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
  };

  const handleSubmitOrder = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Clear cart and show success message
      clearCart();
      enqueueSnackbar('Order placed successfully!', { variant: 'success' });
      
      // Navigate to order confirmation
      navigate('/order-confirmation/12345'); // Replace with actual order ID
    } catch (error) {
      console.error('Error placing order:', error);
      enqueueSnackbar('Failed to place order. Please try again.', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const steps = ['Shipping Address', 'Payment Method', 'Review Order'];

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="First Name"
                name="firstName"
                value={shippingAddress.firstName}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Last Name"
                name="lastName"
                value={shippingAddress.lastName}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Address"
                name="address"
                value={shippingAddress.address}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="City"
                name="city"
                value={shippingAddress.city}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="State/Province/Region"
                name="state"
                value={shippingAddress.state}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="ZIP / Postal code"
                name="zipCode"
                value={shippingAddress.zipCode}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Country"
                name="country"
                value={shippingAddress.country}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Phone Number"
                name="phone"
                value={shippingAddress.phone}
                onChange={handleAddressChange}
                margin="normal"
              />
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Payment Method
            </Typography>
            <Box>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={paymentMethod === 'credit_card'}
                    onChange={() => handlePaymentMethodChange('credit_card')}
                    value="credit_card"
                    color="primary"
                  />
                }
                label="Credit Card"
              />
              {paymentMethod === 'credit_card' && (
                <Box mt={2} p={2} bgcolor="#f5f5f5" borderRadius={1}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        required
                        fullWidth
                        label="Card Number"
                        placeholder="1234 5678 9012 3456"
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        fullWidth
                        label="Expiry Date"
                        placeholder="MM/YY"
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        required
                        fullWidth
                        label="CVV"
                        placeholder="123"
                        margin="normal"
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        required
                        fullWidth
                        label="Name on Card"
                        margin="normal"
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Box>
            <Box mt={2}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={paymentMethod === 'paypal'}
                    onChange={() => handlePaymentMethodChange('paypal')}
                    value="paypal"
                    color="primary"
                  />
                }
                label="PayPal"
              />
            </Box>
          </Box>
        );
      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Order Summary
            </Typography>
            <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
              {Object.values(cart).map((item) => (
                <Box key={item._id} mb={2}>
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box display="flex" alignItems="center">
                      <Box
                        component="img"
                        src={item.imageUrl || '/placeholder-book-cover.jpg'}
                        alt={item.title}
                        sx={{ width: 50, height: 70, objectFit: 'cover', mr: 2 }}
                      />
                      <Box>
                        <Typography variant="subtitle1">{item.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Qty: {item.quantity}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography>${(item.price * item.quantity).toFixed(2)}</Typography>
                  </Box>
                  <Divider sx={{ my: 1 }} />
                </Box>
              ))}
              <Box mt={2}>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography>Subtotal</Typography>
                  <Typography>${cartTotal.toFixed(2)}</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={1}>
                  <Typography>Shipping</Typography>
                  <Typography>Free</Typography>
                </Box>
                <Box display="flex" justifyContent="space-between" mb={2}>
                  <Typography>Tax</Typography>
                  <Typography>$0.00</Typography>
                </Box>
                <Divider />
                <Box display="flex" justifyContent="space-between" mt={2}>
                  <Typography variant="h6">Total</Typography>
                  <Typography variant="h6">${cartTotal.toFixed(2)}</Typography>
                </Box>
              </Box>
            </Paper>
            
            <Box mt={4}>
              <Typography variant="h6" gutterBottom>
                Shipping Address
              </Typography>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography>{`${shippingAddress.firstName} ${shippingAddress.lastName}`}</Typography>
                <Typography>{shippingAddress.address}</Typography>
                <Typography>{`${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zipCode}`}</Typography>
                <Typography>{shippingAddress.country}</Typography>
                <Typography>Phone: {shippingAddress.phone}</Typography>
              </Paper>
            </Box>
            
            <Box mt={4}>
              <Typography variant="h6" gutterBottom>
                Payment Method
              </Typography>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Typography textTransform="capitalize">
                  {paymentMethod.replace('_', ' ')}
                </Typography>
              </Paper>
            </Box>
          </Box>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Checkout
      </Typography>
      
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      
      <Paper sx={{ p: 3, mb: 3 }}>
        {getStepContent(activeStep)}
      </Paper>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          sx={{ mt: 1, mr: 1 }}
        >
          Back
        </Button>
        <Box>
          {activeStep === steps.length - 1 ? (
            <Button
              variant="contained"
              color="primary"
              onClick={handleSubmitOrder}
              disabled={loading}
              sx={{ mt: 1, ml: 1 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Place Order'}
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary"
              onClick={handleNext}
              sx={{ mt: 1, ml: 1 }}
            >
              Next
            </Button>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default CheckoutPage;
