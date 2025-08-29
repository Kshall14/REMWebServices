import React from 'react';
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
// import IconButton from '@mui/material/IconButton';
// import Menu from '@mui/material/Menu';
// import MenuItem from '@mui/material/MenuItem';
// import MenuIcon from '@mui/icons-material/Menu';
import { Link, useLocation } from 'react-router-dom';
const pages = [
    { name: 'Main', path: '/' },
    { name: 'Web Promotions', path: '/webpromotions' }
];
//const pages = ['Products', 'Pricing', 'Blog'];

function REMHeader() {
    const [activePage, setActivePage] = React.useState('');

    const handlePageClick = (page) => {
        setActivePage(page);
    };

    return (
        <AppBar position="static">
            <Container maxWidth="lg">
                <Toolbar disableGutters>
                    {/* Logo */}
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        component={Link}
                        to="/"
                        sx={{
                            mr: 2,
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        Logo
                    </Typography>

                    {/* Desktop menu */}
                    <Box sx={{ flexGrow: 1, display: 'flex' }}>
                        {pages.map((page) => (
                            <Button
                                key={page.name}
                                component={Link}
                                to={page.path}
                                sx={{
                                    my: 2,
                                    color: activePage === page.path ? 'yellow' : 'white',
                                    backgroundColor:
                                        location.pathname === page.path
                                            ? 'rgba(255,255,255,0.2)'
                                            : 'transparent',
                                    display: 'block',
                                    '&:hover': {
                                        backgroundColor: 'rgba(255,255,255,0.2)',
                                        color: 'yellow',
                                    },
                                }}
                            >
                                {page.name}
                            </Button>
                        ))}
                    </Box>
                    
                    {/* Mobile menu (commented out for now) If we need the mobile menu you must un-comment the includes above  */}
                    {/* <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>  This is what tells the program whether or not to make the burger bar it checks the side of the 'Display:'*/}
                    {/*
                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                            size="large"
                            aria-label="menu"
                            aria-controls="menu-appbar"
                            aria-haspopup="true"
                            onClick={(e) => setAnchorElNav(e.currentTarget)}
                            color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                            id="menu-appbar"
                            anchorEl={anchorElNav}
                            open={Boolean(anchorElNav)}
                            onClose={() => setAnchorElNav(null)}
                            sx={{ display: { xs: 'block', md: 'none' } }}
                        >
                            {pages.map((page) => (
                                <MenuItem 
                                    key={page} 
                                    onClick={() => {
                                        setActivePage(page);
                                        setAnchorElNav(null);
                                    }}
                                >
                                    <Typography 
                                        textAlign="center" 
                                        sx={{ color: activePage === page ? 'yellow' : 'inherit' }}
                                    >
                                        {page}
                                    </Typography>
                                </MenuItem>
                            ))}
                        </Menu>
                    </Box>
                    */}
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default REMHeader;
