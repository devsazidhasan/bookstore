import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  TextField, 
  Button, 
  Box, 
  Avatar,
  IconButton
} from '@mui/material';
import { Edit as EditIcon } from '@mui/icons-material';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    // Add more user fields as needed
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle profile update
    setIsEditing(false);
  };

  return (
    <Container maxWidth="md" sx={{ my: 4 }}>
      <Typography variant="h4" gutterBottom>My Profile</Typography>
      
      <Paper elevation={3} sx={{ p: 4 }}>
        <Box display="flex" flexDirection="column" alignItems="center" mb={4}>
          <Box position="relative">
            <Avatar 
              sx={{ width: 120, height: 120, mb: 2 }}
              src="/default-avatar.png"
            />
            {isEditing && (
              <IconButton 
                color="primary" 
                sx={{ position: 'absolute', right: 0, bottom: 10 }}
              >
                <EditIcon />
              </IconButton>
            )}
          </Box>
          
          <Typography variant="h6">{user.name}</Typography>
          <Typography color="textSecondary">{user.email}</Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            value={user.name}
            onChange={handleChange}
            margin="normal"
            disabled={!isEditing}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={user.email}
            onChange={handleChange}
            margin="normal"
            disabled={!isEditing}
          />
          
          <Box mt={3} display="flex" gap={2} justifyContent="flex-end">
            {!isEditing ? (
              <Button 
                variant="contained" 
                color="primary"
                onClick={() => setIsEditing(true)}
                startIcon={<EditIcon />}
              >
                Edit Profile
              </Button>
            ) : (
              <>
                <Button 
                  variant="outlined" 
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  variant="contained" 
                  color="primary"
                >
                  Save Changes
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProfilePage;
