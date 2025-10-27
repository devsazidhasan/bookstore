import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { booksAPI } from '../utils/api';
import {
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button,
  Box,
  TextField,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Pagination,
  Chip,
  CircularProgress,
  useTheme,
  useMediaQuery,
  IconButton,
} from '@mui/material';
import {
  Search as SearchIcon,
  ViewModule as ViewModuleIcon,
  ViewList as ViewListIcon,
  Star as StarIcon,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const BookCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: theme.shadows[8],
  },
}));

const BookListPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  const [categories, setCategories] = useState([]);
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const fetchCategories = async () => {
    try {
      const response = await booksAPI.getCategories();
      setCategories(response.data || []);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const params = {
          q: searchTerm || undefined,
          category: category || undefined,
          page: page || 1,
          sort: sortBy
        };

        const response = await booksAPI.getBooks(params);
        setBooks(response.data.books || response.data);
        setTotalPages(response.data.totalPages || 1);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching books:', err);
        setError(err.response?.data?.message || 'Failed to load books');
        setLoading(false);
      }
    };

    fetchBooks();
    fetchCategories();
  }, [searchTerm, category, sortBy, page]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.set('q', searchTerm);
    if (category && category !== 'All Categories') params.set('category', category);
    if (sortBy !== 'newest') params.set('sort', sortBy);
    if (page > 1) params.set('page', page);
    
    navigate({ search: params.toString() });
  };

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (event) => {
    setCategory(event.target.value);
    setPage(1);
  };

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
  };

  const toggleViewMode = () => {
    setViewMode(viewMode === 'grid' ? 'list' : 'grid');
  };

  if (loading && books.length === 0) {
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
        <Button variant="contained" color="primary" onClick={() => window.location.reload()} sx={{ mt: 2 }}>
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ my: 4 }}>
      {/* Search and Filter Section */}
      <Box sx={{ mb: 4 }}>
        <form onSubmit={handleSearch}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <TextField
              fullWidth={isMobile}
              variant="outlined"
              placeholder="Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ flexGrow: 1 }}
            />
            <Button 
              type="submit" 
              variant="contained" 
              color="primary"
              size={isMobile ? 'medium' : 'large'}
              sx={{ minWidth: isMobile ? '100%' : 120 }}
            >
              Search
            </Button>
          </Box>
        </form>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 3 }}>
          <FormControl variant="outlined" size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="category-label">Category</InputLabel>
            <Select
              labelId="category-label"
              value={category}
              onChange={handleCategoryChange}
              label="Category"
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl variant="outlined" size="small" sx={{ minWidth: 180 }}>
            <InputLabel id="sort-label">Sort By</InputLabel>
            <Select
              labelId="sort-label"
              value={sortBy}
              onChange={handleSortChange}
              label="Sort By"
            >
              <MenuItem value="newest">Newest</MenuItem>
              <MenuItem value="price-low">Price: Low to High</MenuItem>
              <MenuItem value="price-high">Price: High to Low</MenuItem>
              <MenuItem value="rating">Top Rated</MenuItem>
              <MenuItem value="title-asc">Title: A to Z</MenuItem>
              <MenuItem value="title-desc">Title: Z to A</MenuItem>
            </Select>
          </FormControl>
          
          <Box sx={{ flexGrow: 1 }} />
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="text.secondary">
              {viewMode === 'grid' ? 'Grid View' : 'List View'}
            </Typography>
            <IconButton onClick={toggleViewMode} size="small">
              {viewMode === 'grid' ? <ViewListIcon /> : <ViewModuleIcon />}
            </IconButton>
          </Box>
        </Box>
      </Box>
      
      {/* Results Count */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="subtitle1" color="text.secondary">
          Showing {books.length} of 48 results
        </Typography>
        <Typography variant="subtitle2">
          Page {page} of {totalPages}
        </Typography>
      </Box>
      
      {/* Book Grid */}
      {viewMode === 'grid' ? (
        <Grid container spacing={3}>
          {books.map((book) => (
            <Grid item key={book._id} xs={12} sm={6} md={4} lg={3}>
              <BookCard>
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
                    variant="outlined"
                    fullWidth
                    onClick={() => navigate(`/books/${book._id}`)}
                  >
                    View Details
                  </Button>
                </CardActions>
              </BookCard>
            </Grid>
          ))}
        </Grid>
      ) : (
        // List View
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {books.map((book) => (
            <Card key={book._id} sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
              <CardMedia
                component="img"
                sx={{ width: { xs: '100%', md: 200 }, height: 200, objectFit: 'cover' }}
                image={book.coverImage}
                alt={book.title}
              />
              <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <CardContent sx={{ flex: '1 0 auto' }}>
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
                  <Typography component="h3" variant="h6" gutterBottom>
                    {book.title}
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                    By {book.author}
                  </Typography>
                  <Typography variant="body2" paragraph>
                    {book.description}
                  </Typography>
                </CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', p: 2, pt: 0 }}>
                  <Typography variant="h6" color="primary" sx={{ flexGrow: 1 }}>
                    ${book.price.toFixed(2)}
                  </Typography>
                  <Button 
                    size="small" 
                    variant="contained"
                    color="primary"
                    onClick={() => navigate(`/books/${book._id}`)}
                    sx={{ ml: 2 }}
                  >
                    View Details
                  </Button>
                </Box>
              </Box>
            </Card>
          ))}
        </Box>
      )}
      
      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination 
            count={totalPages} 
            page={page} 
            onChange={handlePageChange} 
            color="primary"
            size={isMobile ? 'small' : 'medium'}
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Container>
  );
};

export default BookListPage;
