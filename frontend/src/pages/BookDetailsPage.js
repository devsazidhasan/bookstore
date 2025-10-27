// src/pages/BookDetailsPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Container,
    Box,
    Typography,
    Button,
    Grid,
    Paper,
    Divider,
    Chip,
    Rating,
    Tabs,
    Tab,
    IconButton,
    Snackbar,
    Alert,
    useMediaQuery,
    useTheme,
    CircularProgress,
} from '@mui/material';
import {
    AddShoppingCart,
    FavoriteBorder,
    Share,
    ArrowBack,
    StarBorder,
} from '@mui/icons-material';
import { useCart } from '../context/cartContext';

const BookDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [tabValue, setTabValue] = useState(0);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState('');
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchBookDetails = async () => {
            try {
                // In a real app: const response = await api.get(`/books/${id}`);
                // setBook(response.data);

                // Mock data
                setTimeout(() => {
                    setBook({
                        _id: id,
                        title: 'Sample Book Title',
                        author: 'Author Name',
                        description: 'This is a detailed description of the book. It includes information about the plot, characters, and themes. The description is designed to give potential readers a good understanding of what to expect from the book.',
                        price: 24.99,
                        rating: 4.5,
                        reviewCount: 128,
                        pages: 350,
                        publishedDate: '2023-01-15',
                        publisher: 'Sample Publisher',
                        language: 'English',
                        isbn: '978-1234567890',
                        coverImage: 'https://via.placeholder.com/400x600?text=Book+Cover',
                        category: 'Fiction',
                        inStock: 15,
                    });
                    setLoading(false);
                }, 800);
            } catch (err) {
                setError('Failed to load book details');
                setLoading(false);
                console.error('Error fetching book details:', err);
            }
        };

        fetchBookDetails();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(book, 1);
        setSnackbarMessage('Book added to cart!');
        setSnackbarOpen(true);
    };

    const handleTabChange = (event, newValue) => {
        setTabValue(newValue);
    };

    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box textAlign="center" my={4}>
                <Typography color="error" variant="h6">{error}</Typography>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => window.location.reload()}
                    sx={{ mt: 2 }}
                >
                    Retry
                </Button>
            </Box>
        );
    }

    if (!book) {
        return null;
    }

    return (
        <Container maxWidth="lg" sx={{ my: 4 }}>
            <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate(-1)}
                sx={{ mb: 2 }}
            >
                Back to Results
            </Button>

            <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, borderRadius: 2 }}>
                <Grid container spacing={4}>
                    {/* Book Cover */}
                    <Grid item xs={12} md={4}>
                        <Box
                            component="img"
                            src={book.coverImage}
                            alt={book.title}
                            sx={{
                                width: '100%',
                                maxWidth: 350,
                                display: 'block',
                                mx: 'auto',
                                boxShadow: 3,
                                borderRadius: 1,
                            }}
                        />
                    </Grid>

                    {/* Book Details */}
                    <Grid item xs={12} md={8}>
                        <Box>
                            <Chip
                                label={book.category}
                                color="primary"
                                variant="outlined"
                                size="small"
                                sx={{ mb: 2 }}
                            />
                            <Typography variant="h3" component="h1" gutterBottom>
                                {book.title}
                            </Typography>
                            <Typography variant="h5" color="text.secondary" gutterBottom>
                                by {book.author}
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Rating
                                    value={book.rating}
                                    precision={0.5}
                                    readOnly
                                    emptyIcon={<StarBorder fontSize="inherit" />}
                                    sx={{ color: 'gold', mr: 1 }}
                                />
                                <Typography variant="body2" color="text.secondary">
                                    {book.rating} ({book.reviewCount} reviews)
                                </Typography>
                            </Box>

                            <Typography variant="h4" color="primary" sx={{ my: 3 }}>
                                ${book.price.toFixed(2)}
                            </Typography>

                            <Typography variant="body1" paragraph>
                                {book.description.substring(0, 200)}...
                            </Typography>

                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', my: 3 }}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    startIcon={<AddShoppingCart />}
                                    onClick={handleAddToCart}
                                    sx={{ px: 4 }}
                                >
                                    Add to Cart
                                </Button>
                                <Button
                                    variant="outlined"
                                    size="large"
                                    startIcon={<FavoriteBorder />}
                                    sx={{ px: 4 }}
                                >
                                    Add to Wishlist
                                </Button>
                                <IconButton aria-label="share">
                                    <Share />
                                </IconButton>
                            </Box>

                            <Box sx={{ mt: 4 }}>
                                <Typography variant="subtitle2" color="text.secondary">
                                    ISBN: {book.isbn} | {book.pages} pages | {book.language} | Published: {new Date(book.publishedDate).toLocaleDateString()}
                                </Typography>
                                <Typography variant="subtitle2" color={book.inStock > 0 ? 'success.main' : 'error'} sx={{ mt: 1 }}>
                                    {book.inStock > 0 ? `In Stock (${book.inStock} available)` : 'Out of Stock'}
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>

                {/* Tabs for more details */}
                <Box sx={{ width: '100%', mt: 4 }}>
                    <Tabs
                        value={tabValue}
                        onChange={handleTabChange}
                        indicatorColor="primary"
                        textColor="primary"
                        variant={isMobile ? 'scrollable' : 'standard'}
                        scrollButtons="auto"
                        allowScrollButtonsMobile
                    >
                        <Tab label="Description" />
                        <Tab label="Details" />
                        <Tab label={`Reviews (${book.reviewCount})`} />
                    </Tabs>
                    <Box sx={{ p: 2 }}>
                        {tabValue === 0 && (
                            <Typography variant="body1">
                                {book.description}
                                <br /><br />
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris.
                                Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus
                                rhoncus ut eleifend nibh porttitor.
                            </Typography>
                        )}
                        {tabValue === 1 && (
                            <Box>
                                <Typography variant="h6" gutterBottom>Product Details</Typography>
                                <Divider sx={{ mb: 2 }} />
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography><strong>Publisher:</strong> {book.publisher}</Typography>
                                        <Typography><strong>Publication Date:</strong> {new Date(book.publishedDate).toLocaleDateString()}</Typography>
                                        <Typography><strong>Language:</strong> {book.language}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography><strong>ISBN-10:</strong> {book.isbn}</Typography>
                                        <Typography><strong>Pages:</strong> {book.pages}</Typography>
                                        <Typography><strong>Category:</strong> {book.category}</Typography>
                                    </Grid>
                                </Grid>
                            </Box>
                        )}
                        {tabValue === 2 && (
                            <Box>
                                <Typography variant="h6" gutterBottom>Customer Reviews</Typography>
                                <Divider sx={{ mb: 3 }} />
                                <Box sx={{ mb: 4 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Rating value={5} readOnly size="small" />
                                        <Typography variant="body2" sx={{ ml: 1 }}>5 stars (85%)</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Rating value={4} readOnly size="small" />
                                        <Typography variant="body2" sx={{ ml: 1 }}>4 stars (10%)</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Rating value={3} readOnly size="small" />
                                        <Typography variant="body2" sx={{ ml: 1 }}>3 stars (3%)</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Rating value={2} readOnly size="small" />
                                        <Typography variant="body2" sx={{ ml: 1 }}>2 stars (1%)</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                        <Rating value={1} readOnly size="small" />
                                        <Typography variant="body2" sx={{ ml: 1 }}>1 star (1%)</Typography>
                                    </Box>
                                    <Button variant="outlined">Write a Review</Button>
                                </Box>

                                <Divider sx={{ my: 3 }} />

                                <Box sx={{ mb: 3 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mr: 2 }}>John D.</Typography>
                                        <Rating value={5} readOnly size="small" />
                                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>2 days ago</Typography>
                                    </Box>
                                    <Typography variant="body1" sx={{ mb: 1 }}>Amazing book! Couldn't put it down.</Typography>
                                    <Typography variant="body2" color="text.secondary">Verified Purchase</Typography>
                                </Box>

                                <Divider sx={{ my: 3 }} />

                                <Box>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mr: 2 }}>Sarah M.</Typography>
                                        <Rating value={4} readOnly size="small" />
                                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>1 week ago</Typography>
                                    </Box>
                                    <Typography variant="body1" sx={{ mb: 1 }}>Great read, though the ending felt a bit rushed.</Typography>
                                    <Typography variant="body2" color="text.secondary">Verified Purchase</Typography>
                                </Box>
                            </Box>
                        )}
                    </Box>
                </Box>
            </Paper>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            >
                <Alert onClose={handleSnackbarClose} severity="success" sx={{ width: '100%' }}>
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </Container>
    );
};

export default BookDetailsPage;