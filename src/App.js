import AlbumForm from './components/AlbumForm';
import AlbumList from './components/AlbumList';
import './App.css';
import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  InputBase,
  Box,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { styled, alpha } from '@mui/material/styles';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: theme.spacing(2),
  width: '100%',
  maxWidth: 300,
  [theme.breakpoints.up('sm')]: {
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  paddingLeft: `calc(1em + ${theme.spacing(4)})`,
  width: '100%',
}));

function App() {
  const [showForm, setShowForm] = useState(false);
  const [refreshList, setRefreshList] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAlbumAdded = () => {
    setShowForm(false);
    setRefreshList((prev) => !prev);
  }

  const handleFormClose = () => {
    setShowForm(false);
    setRefreshList((prev) => !prev);
  }

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Photofolio</Typography>
          {!showForm && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="Search…"
                  inputProps={{ 'aria-label': 'search' }}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </Search>
              <Button color="inherit" onClick={() => setShowForm(true)}>
                Add Album
              </Button>
            </Box>

          )}
        </Toolbar>
      </AppBar>
      <Container>
        {showForm ? (
          <AlbumForm onAlbumAdded={handleAlbumAdded} onCancel={handleFormClose} />
        ) : (
          <AlbumList key={refreshList} onCancel={handleFormClose} searchTerm={searchQuery}/>
        )}
      </Container>
    </>
  );
}

export default App;
