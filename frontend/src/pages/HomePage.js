import React, { useEffect, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  CardActions, 
  Chip,
  useTheme,
  useMediaQuery,
  CircularProgress
} from '@mui/material';
import { 
  ArrowForward as ArrowForwardIcon,
  LocalLibrary as LocalLibraryIcon,
  Star as StarIcon,
  Category as CategoryIcon,
  LocalShipping as LocalShippingIcon,
  Security as SecurityIcon
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import api from '../utils/api';

const HeroSection = styled('div')(({ theme }) => ({
  background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  color: theme.palette.common.white,
  padding: theme.spacing(15, 0),
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(10, 0),
  },
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeaturedBooks = async () => {
      try {
        // In a real app, you would fetch this from your API
        // const response = await api.get('/books/featured');
        // setFeaturedBooks(response.data);
        
        // Mock data for now
        setTimeout(() => {
          setFeaturedBooks([
            {
              _id: '1',
              title: 'The Great Gatsby',
              author: 'F. Scott Fitzgerald',
              price: 12.99,
              coverImage: 'https://m.media-amazon.com/images/I/71FTb9X6wsL._AC_UF1000,1000_QL80_.jpg',
              rating: 4.5,
              category: 'Classic'
            },
            {
              _id: '2',
              title: 'To Kill a Mockingbird',
              author: 'Harper Lee',
              price: 10.50,
              coverImage: 'https://m.media-amazon.com/images/I/71FxgtFKcUL._AC_UF1000,1000_QL80_.jpg',
              rating: 4.8,
              category: 'Fiction'
            },
            {
              _id: '3',
              title: '1984',
              author: 'George Orwell',
              price: 9.99,
              coverImage: 'https://m.media-amazon.com/images/I/71kxa1-0mfL._AC_UF1000,1000_QL80_.jpg',
              rating: 4.7,
              category: 'Dystopian'
            },
          ]);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to load featured books');
        setLoading(false);
        console.error('Error fetching featured books:', err);
      }
    };

    fetchFeaturedBooks();
  }, []);

  const features = [
    {
      icon: <LocalLibraryIcon color="primary" fontSize="large" />,
      title: 'Wide Selection',
      description: 'Thousands of books across various genres to choose from.'
    },
    {
      icon: <LocalShippingIcon color="primary" fontSize="large" />,
      title: 'Fast Delivery',
      description: 'Quick and reliable shipping to your doorstep.'
    },
    {
      icon: <SecurityIcon color="primary" fontSize="large" />,
      title: 'Secure Payments',
      description: '100% secure payment options with SSL encryption.'
    },
    {
      icon: <CategoryIcon color="primary" fontSize="large" />,
      title: 'Diverse Categories',
      description: 'From fiction to non-fiction, we have it all.'
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="md">
          <Typography 
            variant={isMobile ? 'h4' : 'h2'} 
            component="h1" 
            gutterBottom
            sx={{ fontWeight: 700, mb: 3 }}
          >
            Discover Your Next Favorite Book
          </Typography>
          <Typography 
            variant={isMobile ? 'body1' : 'h6'} 
            component="p" 
            sx={{ mb: 4, maxWidth: '700px', mx: 'auto', opacity: 0.9 }}
          >
            Explore our vast collection of books across all genres. Find your next great read with our handpicked selection of bestsellers and new releases.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button 
              component={RouterLink} 
              to="/books" 
              variant="contained" 
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              Browse Books
            </Button>
            <Button 
              component={RouterLink} 
              to="/categories" 
              variant="outlined" 
              color="inherit" 
              size="large"
              sx={{ color: 'white', borderColor: 'white' }}
            >
              View Categories
            </Button>
          </Box>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <Box sx={{ py: 8, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Typography 
            variant="h4" 
            component="h2" 
            align="center" 
            gutterBottom
            sx={{ fontWeight: 600, mb: 6 }}
          >
            Why Choose Our Bookstore?
          </Typography>
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <FeatureCard elevation={3}>
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                    <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                    <Typography gutterBottom variant="h6" component="h3">
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </FeatureCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Featured Books Section */}
      <Box sx={{ py: 8, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Typography variant="h4" component="h2" sx={{ fontWeight: 600 }}>
              Featured Books
            </Typography>
            <Button 
              component={RouterLink} 
              to="/books" 
              endIcon={<ArrowForwardIcon />}
              sx={{ textTransform: 'none' }}
            >
              View All Books
            </Button>
          </Box>

          {loading ? (
            <Box display="flex" justifyContent="center" my={4}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color="error" align="center">{error}</Typography>
          ) : (
            <Grid container spacing={4}>
              {featuredBooks.map((book) => (
                <Grid item key={book._id} xs={12} sm={6} md={4} lg={3}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardMedia
                      component="img"
                      height="300"
                      image={book.coverImage}
                      alt={book.title}
                      sx={{ objectFit: 'cover' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Chip 
                          label={book.category} 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <StarIcon color="warning" fontSize="small" />
                          <Typography variant="body2" color="text.secondary" ml={0.5}>
                            {book.rating}
                          </Typography>
                        </Box>
                      </Box>
                      <Typography gutterBottom variant="h6" component="h3" noWrap>
                        {book.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {book.author}
                      </Typography>
                      <Typography variant="h6" color="primary" sx={{ mt: 1 }}>
                        ${book.price.toFixed(2)}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button 
                        size="small" 
                        color="primary"
                        component={RouterLink}
                        to={`/books/${book._id}`}
                        fullWidth
                        variant="outlined"
                      >
                        View Details
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      {/* Call to Action */}
      <Box sx={{ py: 8, bgcolor: 'primary.main', color: 'white' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            Ready to Start Reading?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Join thousands of readers who discover amazing books every day.
          </Typography>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large"
            component={RouterLink}
            to="/register"
            sx={{ 
              px: 4, 
              py: 1.5, 
              fontSize: '1.1rem',
              '&:hover': {
                bgcolor: 'secondary.dark',
              }
            }}
          >
            Sign Up Now
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
