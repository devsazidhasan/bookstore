// src/pages/CartPage.js
import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
    Container,
    Box,
    Typography,
    Button,
    Grid,
    Paper,
    Divider,
    TextField,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    useMediaQuery,
    useTheme,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    FormHelperText,
    Checkbox,
    FormControlLabel,
} from '@mui/material';
import {
    Delete as DeleteIcon,
    Add as AddIcon,
    Remove as RemoveIcon,
    LocalShipping,
    Payment,
    ArrowBack,
} from '@mui/icons-material';
import { useCart } from '../context/cartContext';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal, cartCount, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const [shippingMethod, setShippingMethod] = useState('standard');
    const [couponCode, setCouponCode] = useState('');
    const [giftWrap, setGiftWrap] = useState(false);
    const [orderNotes, setOrderNotes] = useState('');
    const [error, setError] = useState('');

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const navigate = useNavigate();

    const shippingCosts = {
        standard: 4.99,
        express: 12.99,
        nextDay: 24.99,
    };

    const subtotal = cartTotal;
    const shipping = shippingCosts[shippingMethod] || 0;
    const tax = (subtotal + shipping) * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(productId);
        } else {
            updateQuantity(productId, newQuantity);
        }
    };

    const handleCheckout = () => {
        if (cartCount === 0) {
            setError('Your cart is empty');
            return;
        }
        navigate('/checkout');
    };

    const handleApplyCoupon = () => {
        // In a real app, you would validate the coupon code with your backend
        setError('Invalid or expired coupon code');
    };

    if (cartCount === 0) {
        return (
            <Container maxWidth="lg" sx={{ my: 8, textAlign: 'center' }}>
                <LocalShipping sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h4" gutterBottom>
                    Your cart is empty
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                    Looks like you haven't added any items to your cart yet.
                </Typography>
                <Button
                    variant="contained"
                    color="primary"
                    component={RouterLink}
                    to="/books"
                    sx={{ mt: 2 }}
                >
                    Continue Shopping
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ my: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{ mb: 2 }}
                >
                    Continue Shopping
                </Button>
                <Typography variant="h4" component="h1" gutterBottom>
                    Shopping Cart ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Cart Items */}
                <Grid item xs={12} md={8}>
                    <TableContainer component={Paper} elevation={3}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Product</TableCell>
                                    <TableCell align="right">Price</TableCell>
                                    <TableCell align="center">Quantity</TableCell>
                                    <TableCell align="right">Total</TableCell>
                                    <TableCell></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {cart.map((item) => (
                                    <TableRow key={item._id}>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                <Box
                                                    component="img"
                                                    src={item.coverImage}
                                                    alt={item.title}
                                                    sx={{ width: 80, height: 120, objectFit: 'cover', mr: 2 }}
                                                />
                                                <Box>
                                                    <Typography variant="subtitle1" component={RouterLink} to={`/books/${item._id}`} sx={{ textDecoration: 'none', color: 'inherit', '&:hover': { color: 'primary.main' } }}>
                                                        {item.title}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {item.author}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell align="right">${item.price.toFixed(2)}</TableCell>
                                        <TableCell align="center">
                                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <RemoveIcon fontSize="small" />
                                                </IconButton>
                                                <TextField
                                                    size="small"
                                                    value={item.quantity}
                                                    onChange={(e) => {
                                                        const newQuantity = parseInt(e.target.value) || 1;
                                                        handleQuantityChange(item._id, newQuantity);
                                                    }}
                                                    inputProps={{ min: 1, style: { textAlign: 'center', width: '40px' } }}
                                                    sx={{ mx: 1, width: '60px' }}
                                                />
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                                >
                                                    <AddIcon fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </TableCell>
                                        <TableCell align="right">${(item.price * item.quantity).toFixed(2)}</TableCell>
                                        <TableCell>
                                            <IconButton
                                                size="small"
                                                onClick={() => removeFromCart(item._id)}
                                                color="error"
                                            >
                                                <DeleteIcon fontSize="small" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                        <Button
                            variant="outlined"
                            startIcon={<DeleteIcon />}
                            onClick={clearCart}
                            color="error"
                        >
                            Clear Cart
                        </Button>
                        <Button
                            variant="outlined"
                            component={RouterLink}
                            to="/books"
                        >
                            Continue Shopping
                        </Button>
                    </Box>

                    <Paper elevation={3} sx={{ p: 3, mt: 4 }}>
                        <Typography variant="h6" gutterBottom>
                            Order Notes
                        </Typography>
                        <TextField
                            fullWidth
                            multiline
                            rows={3}
                            placeholder="Notes about your order, e.g. special notes for delivery"
                            value={orderNotes}
                            onChange={(e) => setOrderNotes(e.target.value)}
                        />
                    </Paper>
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} md={4}>
                    <Paper elevation={3} sx={{ p: 3, position: 'sticky', top: 20 }}>
                        <Typography variant="h6" gutterBottom>
                            Order Summary
                        </Typography>

                        <Box sx={{ my: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                <Typography>Subtotal</Typography>
                                <Typography>${subtotal.toFixed(2)}</Typography>
                            </Box>

                            <Box sx={{ mb: 2 }}>
                                <FormControl fullWidth size="small" sx={{ mt: 1, mb: 2 }}>
                                    <InputLabel>Shipping</InputLabel>
                                    <Select
                                        value={shippingMethod}
                                        label="Shipping"
                                        onChange={(e) => setShippingMethod(e.target.value)}
                                    >
                                        <MenuItem value="standard">Standard Delivery: ${shippingCosts.standard.toFixed(2)}</MenuItem>
                                        <MenuItem value="express">Express Delivery: ${shippingCosts.express.toFixed(2)}</MenuItem>
                                        <MenuItem value="nextDay">Next Day Delivery: ${shippingCosts.nextDay.toFixed(2)}</MenuItem>
                                    </Select>
                                </FormControl>
                            </Box>

                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={giftWrap}
                                        onChange={(e) => setGiftWrap(e.target.checked)}
                                        color="primary"
                                    />
                                }
                                label="Gift wrap this order ($3.99)"
                                sx={{ mb: 2 }}
                            />

                            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                                <TextField
                                    fullWidth
                                    size="small"
                                    label="Coupon Code"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    error={!!error}
                                    helperText={error}
                                />
                                <Button
                                    variant="outlined"
                                    onClick={handleApplyCoupon}
                                    disabled={!couponCode.trim()}
                                >
                                    Apply
                                </Button>
                            </Box>

                            <Divider sx={{ my: 2 }} />

                            <Box sx={{ mb: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Subtotal</Typography>
                                    <Typography>${subtotal.toFixed(2)}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Shipping</Typography>
                                    <Typography>${shipping.toFixed(2)}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Typography>Tax</Typography>
                                    <Typography>${tax.toFixed(2)}</Typography>
                                </Box>
                                {giftWrap && (
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                        <Typography>Gift Wrap</Typography>
                                        <Typography>$3.99</Typography>
                                    </Box>
                                )}
                                {couponCode && (
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, color: 'success.main' }}>
                                        <Typography>Coupon ({couponCode})</Typography>
                                        <Typography>-$0.00</Typography>
                                    </Box>
                                )}
                                <Divider sx={{ my: 1 }} />
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                    <Typography variant="subtitle1" fontWeight="bold">Total</Typography>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        ${(giftWrap ? total + 3.99 : total).toFixed(2)}
                                    </Typography>
                                </Box>
                            </Box>

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                startIcon={<Payment />}
                                onClick={handleCheckout}
                                disabled={loading}
                                sx={{ py: 1.5, fontWeight: 'bold' }}
                            >
                                {loading ? 'Processing...' : 'Proceed to Checkout'}
                            </Button>

                            <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 2 }}>
                                <span role="img" aria-label="secure">🔒</span> Secure Checkout
                            </Typography>
                            <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mt: 1 }}>
                                All transactions are secure and encrypted
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default CartPage;