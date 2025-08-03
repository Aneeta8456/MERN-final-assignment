import React, { useState, useEffect } from 'react';
import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Grid,
  Box
} from '@mui/material';
import axios from 'axios';

const Home = () => {
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get('http://localhost:3001/get');
      setBlogs(res.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete?')) {
      try {
        await axios.delete(`http://localhost:3001/delete/${id}`);
        fetchBlogs(); 
      } catch (error) {
        console.error('Error deleting blog:', error);
      }
    }
  };

  const handleUpdate = (id) => {
    alert(`Update blog ${id}`);
  };

  return (
    <Box sx={{ flexGrow: 1, padding: 4 }}>
      <Grid container spacing={3}>
        {blogs.map((blog) => (
          <Grid item xs={12} sm={6} md={4} key={blog._id}>
            <Card sx={{ maxWidth: 345, margin: 'auto' }}>
              <CardMedia
                component="img"
                height="200"
                image={blog.image || 'https://via.placeholder.com/300x200?text=No+Image'}
                alt={blog.title}
/>

              <CardContent>
                <Typography variant="body2" color="textSecondary">
                  {blog.category}
                </Typography>
                <Typography gutterBottom variant="h6" component="div">
                  {blog.title}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => handleDelete(blog._id)}
                  sx={{ backgroundColor: '#9c27b0' }}
                >
                  Delete
                </Button>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => handleUpdate(blog._id)}
                  sx={{ backgroundColor: '#9c27b0' }}
                >
                  Update
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;




