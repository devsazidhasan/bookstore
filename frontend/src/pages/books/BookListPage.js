import React, { useState, useEffect } from 'react';
import { Container, Grid, Typography, CircularProgress, Box, Card, CardContent, CardMedia, CardActionArea } from '@mui/material';
import { useSnackbar } from 'notistack';
import * as bookService from '../../services/bookService';

const BookListPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const { success, data, message } = await bookService.getAllBooks();
        if (success) {
          setBooks(data);
        } else {
          enqueueSnackbar(message || 'Failed to fetch books', { variant: 'error' });
        }
      } catch (error) {
        console.error('Error fetching books:', error);
        enqueueSnackbar('An error occurred while fetching books', { variant: 'error' });
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [enqueueSnackbar]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        All Books
      </Typography>
      
      {books.length === 0 ? (
        <Typography variant="body1">No books available.</Typography>
      ) : (
        <Grid container spacing={4}>
          {books.map((book) => (
            <Grid item key={book._id} xs={12} sm={6} md={4} lg={3}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardActionArea href={`/books/${book._id}`}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={book.imageUrl || '/placeholder-book-cover.jpg'}
                    alt={book.title}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h6" component="div" noWrap>
                      {book.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {book.author}
                    </Typography>
                    <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                      ${book.price?.toFixed(2) || '0.00'}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default BookListPage;
