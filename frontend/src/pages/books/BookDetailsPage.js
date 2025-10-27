import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Paper,
  Divider,
  CircularProgress,
  Chip,
  Rating,
  IconButton,
} from '@mui/material';
import { useSnackbar } from 'notistack';
import { ShoppingCart, ArrowBack } from '@mui/icons-material';
import * as bookService from '../../services/bookService';
import { useCart } from '../../context/cartContext';

const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { addToCart } = useCart();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchBookDetails = async () => {
      try {
        const { success, data } = await bookService.getBookById(id);
        if (success) {
          setBook(data);
        } else {
          enqueueSnackbar('Failed to load book details', { variant: 'error' });
          navigate('/books');
        }
      } catch (error) {
        console.error('Error fetching book details:', error);
        enqueueSnackbar('An error occurred while loading book details', { variant: 'error' });
        navigate('/books');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBookDetails();
    }
  }, [id, navigate, enqueueSnackbar]);

  const handleAddToCart = () => {
    if (book) {
      addToCart({
        _id: book._id,
        title: book.title,
        price: book.price,
        imageUrl: book.imageUrl,
        quantity: quantity,
        inStock: book.quantity
      });
      enqueueSnackbar('Added to cart', { variant: 'success' });
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (!book) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h6">Book not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box mb={3}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate(-1)}
          sx={{ mb: 2 }}
        >
          Back to Books
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box
              component="img"
              src={book.imageUrl || '/placeholder-book-cover.jpg'}
              alt={book.title}
              sx={{
                width: '100%',
                maxHeight: '500px',
                objectFit: 'contain',
                borderRadius: 1,
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Typography variant="h4" component="h1" gutterBottom>
              {book.title}
            </Typography>
            
            <Typography variant="h6" color="text.secondary" gutterBottom>
              by {book.author}
            </Typography>
            
            <Box display="flex" alignItems="center" mb={2}>
              <Rating value={book.rating?.average || 0} precision={0.5} readOnly />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({book.rating?.count || 0} reviews)
              </Typography>
            </Box>
            
            <Box mb={3}>
              <Chip 
                label={book.quantity > 0 ? 'In Stock' : 'Out of Stock'} 
                color={book.quantity > 0 ? 'success' : 'error'} 
                size="small"
                sx={{ mb: 2 }}
              />
              <Typography variant="h4" color="primary" gutterBottom>
                ${book.price?.toFixed(2) || '0.00'}
              </Typography>
            </Box>
            
            <Box mb={4}>
              <Typography variant="body1" paragraph>
                {book.description || 'No description available.'}
              </Typography>
              
              <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                {book.categories?.map((category, index) => (
                  <Chip key={index} label={category} size="small" />
                ))}
              </Box>
              
              <Typography variant="body2" color="text.secondary">
                Published: {new Date(book.publishedDate).toLocaleDateString()}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Pages: {book.pageCount || 'N/A'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ISBN: {book.isbn || 'N/A'}
              </Typography>
            </Box>
            
            <Box display="flex" gap={2} flexWrap="wrap">
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<ShoppingCart />}
                onClick={handleAddToCart}
                disabled={book.quantity <= 0}
                sx={{ minWidth: '200px' }}
              >
                {book.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              
              <Button
                variant="outlined"
                color="primary"
                size="large"
                disabled={book.quantity <= 0}
                sx={{ minWidth: '200px' }}
              >
                Buy Now
              </Button>
            </Box>
          </Grid>
        </Grid>
        
        {book.reviews && book.reviews.length > 0 && (
          <Box mt={6}>
            <Divider sx={{ my: 3 }} />
            <Typography variant="h5" gutterBottom>
              Customer Reviews
            </Typography>
            {book.reviews.map((review, index) => (
              <Box key={index} mb={3} p={2} bgcolor="action.hover" borderRadius={1}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {review.user?.name || 'Anonymous'}
                  </Typography>
                  <Rating value={review.rating} readOnly size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary" mb={1}>
                  {new Date(review.date).toLocaleDateString()}
                </Typography>
                <Typography variant="body1">
                  {review.comment}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default BookDetailsPage;
