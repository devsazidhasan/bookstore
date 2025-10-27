import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Button, 
  Grid, 
  Paper, 
  Divider, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  IconButton,
  TextField,
  Card,
  CardContent
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { Delete as DeleteIcon, Add as AddIcon, Remove as RemoveIcon } from '@mui/icons-material';
import { useCart } from '../../context/cartContext';

const CartPage = () => {
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { 
    cart, 
    updateCartItem, 
    removeFromCart, 
    clearCart, 
    cartTotal, 
    itemCount 
  } = useCart();
  
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return;
    if (newQuantity > item.inStock) {
      enqueueSnackbar(`Only ${item.inStock} items available in stock`, { variant: 'warning' });
      return;
    }
    updateCartItem(item._id, newQuantity);
  };

  const handleCheckout = () => {
    if (itemCount === 0) {
      enqueueSnackbar('Your cart is empty', { variant: 'warning' });
      return;
    }
    navigate('/checkout');
  };

  const handleContinueShopping = () => {
    navigate('/books');
  };

  if (itemCount === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box textAlign="center" py={10}>
          <Typography variant="h4" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Looks like you haven't added anything to your cart yet.
          </Typography>
          <Button 
            variant="contained" 
            color="primary" 
            size="large"
            onClick={handleContinueShopping}
            sx={{ mt: 2 }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Shopping Cart
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <TableContainer component={Paper} elevation={3}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell align="center">Price</TableCell>
                  <TableCell align="center">Quantity</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.values(cart).map((item) => (
                  <TableRow key={item._id}>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Box 
                          component="img"
                          src={item.imageUrl || '/placeholder-book-cover.jpg'}
                          alt={item.title}
                          sx={{ 
                            width: 60, 
                            height: 80, 
                            objectFit: 'cover',
                            mr: 2,
                            borderRadius: 1
                          }}
                        />
                        <Box>
                          <Typography variant="subtitle1">{item.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            by {item.author}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      ${item.price?.toFixed(2) || '0.00'}
                    </TableCell>
                    <TableCell align="center">
                      <Box display="flex" alignItems="center" justifyContent="center">
                        <IconButton 
                          size="small" 
                          onClick={() => handleQuantityChange(item, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <RemoveIcon fontSize="small" />
                        </IconButton>
                        <TextField
                          size="small"
                          value={item.quantity}
                          onChange={(e) => handleQuantityChange(item, parseInt(e.target.value) || 1)}
                          inputProps={{
                            style: { 
                              textAlign: 'center',
                              width: '40px',
                              padding: '8px 0'
                            },
                            type: 'number',
                            min: 1,
                            max: item.inStock
                          }}
                          variant="outlined"
                          sx={{ mx: 1 }}
                        />
                        <IconButton 
                          size="small" 
                          onClick={() => handleQuantityChange(item, item.quantity + 1)}
                          disabled={item.quantity >= item.inStock}
                        >
                          <AddIcon fontSize="small" />
                        </IconButton>
                      </Box>
                      {item.quantity > item.inStock && (
                        <Typography variant="caption" color="error">
                          Only {item.inStock} available
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell align="right">
                      ${(item.price * item.quantity).toFixed(2)}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton 
                        onClick={() => removeFromCart(item._id)}
                        color="error"
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          
          <Box mt={2} display="flex" justifyContent="space-between">
            <Button 
              variant="outlined" 
              onClick={handleContinueShopping}
              sx={{ mt: 2 }}
            >
              Continue Shopping
            </Button>
            <Button 
              variant="outlined" 
              color="error" 
              onClick={clearCart}
              disabled={itemCount === 0}
              sx={{ mt: 2 }}
            >
              Clear Cart
            </Button>
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Order Summary
              </Typography>
              <Divider sx={{ my: 2 }} />
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Subtotal ({itemCount} items)</Typography>
                <Typography>${cartTotal.toFixed(2)}</Typography>
              </Box>
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Shipping</Typography>
                <Typography>Free</Typography>
              </Box>
              
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography>Tax</Typography>
                <Typography>$0.00</Typography>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Box display="flex" justifyContent="space-between" mb={3}>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h6">${cartTotal.toFixed(2)}</Typography>
              </Box>
              
              <Button
                fullWidth
                variant="contained"
                color="primary"
                size="large"
                onClick={handleCheckout}
                disabled={itemCount === 0 || loading}
              >
                {loading ? 'Processing...' : 'Proceed to Checkout'}
              </Button>
              
              <Typography variant="body2" color="text.secondary" align="center" mt={2}>
                or
              </Typography>
              
              <Button
                fullWidth
                variant="outlined"
                color="primary"
                size="large"
                onClick={handleContinueShopping}
                sx={{ mt: 1 }}
              >
                Continue Shopping
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;
