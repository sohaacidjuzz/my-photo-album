// src/components/AlbumForm.jsx
import React, { useEffect, useState } from 'react';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';

import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,

} from '@mui/material';

const categories = ['Nature', 'People', 'Architecture', 'Travel', 'Food'];

export default function AlbumForm({ existingAlbum, onAlbumAdded, onCancel  }) {
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);


  useEffect(() => {
    if (existingAlbum) {
      setTitle(existingAlbum.title || '');
      setImageUrl(existingAlbum.imageUrl || '');
      setCategory(existingAlbum.category || '');
    }
  }, [existingAlbum]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (existingAlbum) {
         const docRef = doc(db, 'albums', existingAlbum.id);
         await updateDoc(docRef, {
          title,
          imageUrl,
          category,
        });
      } else {
        await addDoc(collection(db, 'albums'), {
          title,
          imageUrl,
          category,
          createdAt: new Date(),
        });
      }

      setSuccess(true);
      setTitle('');
      setImageUrl('');
      setCategory('');
      onAlbumAdded();
    } catch (error) {
      console.error('Error adding document: ', error);
    } finally {
      setLoading(false);
    }
  };


  return (
    <Card sx={{ maxWidth: 500, margin: '0 auto', mt: 4 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {existingAlbum ? 'Edit Album' : 'Add New Album'}
        </Typography>
        <form onSubmit={handleSubmit}>
          <FormControl fullWidth margin="normal" required>
            <InputLabel>Category</InputLabel>
            <Select
              value={category}
              label="Category"
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            label="Image Title"
            variant="outlined"
            fullWidth
            margin="normal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <TextField
            label="Image URL"
            variant="outlined"
            fullWidth
            margin="normal"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            required
          />
          <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                        <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={loading}
            fullWidth
            sx={{ mt: 2 }}
          >
            {loading ? (<CircularProgress size={24} color="inherit" />) : existingAlbum ? 'Update Album' : 'Add Album'}
          </Button>
          <Button
              variant="outlined"
              color="secondary"
              onClick={onCancel}
              fullWidth
          >
            Back
          </Button>
          </Stack>
          {success && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Album {existingAlbum ? 'updated' : 'added'} successfully!
            </Alert>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
