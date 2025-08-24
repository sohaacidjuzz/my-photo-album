import React from 'react';
import { Card, CardMedia, CardContent, Typography, Button } from '@mui/material';

const ImageCard = ({ title, imageUrl, category, id, onEdit }) => {
  return (
    <Card sx={{ borderRadius: 2, boxShadow: 3, height: '100%' }}>
      {imageUrl && (
        <CardMedia
          component="img"
          height="200"
          image={imageUrl}
          alt={title}
        />
      )}
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary">
          Category: {category}
        </Typography>
        <Button 
           variant="outlined"
                size="small"
                sx={{ mt: 1 }}
                onClick={() => onEdit({ id, title, imageUrl, category })}
        >
          Edit
        </Button>
      </CardContent>
    </Card>
  );
};

export default ImageCard;
