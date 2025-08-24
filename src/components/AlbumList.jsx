import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import ImageCard from './ImageCard';
import AlbumForm from './AlbumForm';
import { db } from '../firebase';
import {
  Grid,
  Typography,
  CircularProgress,
} from '@mui/material';

export default function AlbumList({ searchTerm, onCancel}) {
  const [albums, setAlbums] = useState([]);
  const [filteredAlbums, setFilteredAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editAlbum, setEditAlbum] = useState(null);

  const fetchAlbums = async () => {
      try {
        const q = query(collection(db, 'albums'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setAlbums(data);
      } catch (error) {
        console.error('Error fetching albums:', error);
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    fetchAlbums();
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = albums.filter((album) =>
      album.title.toLowerCase().includes(term)
    );
    setFilteredAlbums(filtered);
  }, [searchTerm, albums]);

  const handleAlbumUpdated = () => {
       setEditAlbum(null);
    fetchAlbums();
  }
  const onEdit = (album) => {
    // This function can be used to handle album edits
    // For now, it just logs the album data
    setEditAlbum(album);
  };
  
  if (loading) return <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 4 }} />

   if (editAlbum) {
    return <AlbumForm existingAlbum={editAlbum} onAlbumAdded={handleAlbumUpdated} onCancel={onCancel} />;
  }

  if (albums.length === 0) {
    return <Typography variant="body1" align="center" sx={{ mt: 4 }}>No albums found.</Typography>;
  }

  
  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {
        filteredAlbums.length === 0 && albums.length > 0 && (
          albums.map(({ id, title, imageUrl, category }) => (
        <Grid item xs={12} sm={6} md={4} key={id}>
          <ImageCard title={title} imageUrl={imageUrl} category={category} id={id} key={id} onEdit={onEdit}/>
        </Grid>
      ))
        )
      }
      {filteredAlbums.length > 0 && (filteredAlbums.map(({ id, title, imageUrl, category }) => (
        <Grid item xs={12} sm={6} md={4} key={id}>
          <ImageCard title={title} imageUrl={imageUrl} category={category} id={id} key={id} onEdit={onEdit}/>
        </Grid>
      )))
      }
    </Grid>
  );
}
