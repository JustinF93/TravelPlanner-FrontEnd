import * as React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
  CssBaseline,
  Avatar,
  Tooltip,
  Menu,
  MenuItem,
  Breadcrumbs,
  Link as MUILink,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Menu as MenuIcon, Home, TravelExplore, AccountCircle, Dashboard, Logout } from '@mui/icons-material';
import { ITrip } from '../types/models';

const drawerWidth = 240;

const menuItems = [
  { label: 'Home', icon: <Home />, path: '/' },
  { label: 'Trips', icon: <TravelExplore />, path: '/trips' },
];

const userSettings = [
  { label: 'Profile', icon: <AccountCircle /> },
  { label: 'Dashboard', icon: <Dashboard /> },
  { label: 'Logout', icon: <Logout />, color: 'error.main' },
];

interface ResponsiveLayoutProps {
  children: React.ReactNode;
  trip?: ITrip | null;
}

export default function ResponsiveLayout({ children, trip }: ResponsiveLayoutProps) {
  const theme = useTheme();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const drawer = (
    <div>
      <Toolbar />
      <Divider sx={{ bgcolor: 'neutral.main' }} />
      <List>
        {menuItems.map(({ label, icon, path }) => {
          const selected = location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
          return (
            <ListItem key={label} disablePadding>
              <ListItemButton
                component={Link}
                to={path}
                selected={selected}
                sx={{
                  '&.Mui-selected': {
                    bgcolor: 'accent.main',
                    color: 'accent.contrastText',
                    '& .MuiListItemIcon-root': { color: 'accent.contrastText' },
                  },
                  '&:hover': {
                    bgcolor: 'accent.light',
                    color: 'accent.contrastText',
                    '& .MuiListItemIcon-root': { color: 'accent.contrastText' },
                  },
                }}
              >
                <ListItemIcon sx={{ color: selected ? 'accent.contrastText' : 'neutral.contrastText' }}>
                  {icon}
                </ListItemIcon>
                <ListItemText primary={label} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </div>
  );

  // --- PAGE TITLE LOGIC ---
  const routeTitles: Record<string, string> = {
    '/': 'Home',
    '/trips': 'Trips',
    '/trips/:id': trip?.title || 'Trip Details',
  };

  const getPageTitle = () => {
    if (trip) return trip.title;
    const match = Object.keys(routeTitles).find((path) => {
      if (path.includes(':id')) {
        const basePath = path.split('/:')[0];
        return location.pathname.startsWith(basePath);
      }
      return location.pathname === path;
    });
    return match ? routeTitles[match] : 'Page';
  };

  const pageTitle = getPageTitle();

  // --- DYNAMIC BREADCRUMBS LOGIC ---
  const pathnames = location.pathname.split('/').filter(Boolean);

  const renderBreadcrumbLabel = (segment: string) => {
    // If this segment is part of the trip path, show trip.title
    if (trip && location.pathname.includes(`/trips/${segment}`)) return trip.title;

    // Skip numeric IDs entirely
    if (/^\d+$/.test(segment)) return null;

    // Convert kebab-case to human-readable
    return segment.replace(/-/g, ' ');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1, bgcolor: 'primary.main' }}>
        <Toolbar>
          {isMobile && (
            <IconButton color="inherit" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2 }}>
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" noWrap sx={{ flexGrow: 1, fontFamily: theme.typography.fontFamily, fontWeight: 700 }}>
            {pageTitle}
          </Typography>

          <Tooltip title="User Menu">
            <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
              <Avatar alt="User Avatar" src="/static/images/avatar/2.jpg" />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={anchorElUser}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
          >
            {userSettings.map((setting) => (
              <MenuItem key={setting.label} onClick={handleCloseUserMenu} sx={{ color: setting.color || 'primary.contrastText' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {setting.icon}
                  {setting.label}
                </Box>
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
        {isMobile && (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: 'block', md: 'none' },
              '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, bgcolor: 'secondary.main', color: 'secondary.contrastText' },
            }}
          >
            {drawer}
          </Drawer>
        )}
        {!isMobile && (
          <Drawer
            variant="permanent"
            sx={{
              display: { xs: 'none', md: 'block' },
              '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', bgcolor: 'secondary.main', color: 'secondary.contrastText' },
            }}
            open
          >
            {drawer}
          </Drawer>
        )}
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, width: { md: `calc(100% - ${drawerWidth}px)` } }}>
        <Toolbar />

        <Box sx={{ mb: 3 }}>
          {/* --- DYNAMIC BREADCRUMBS --- */}
          <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 1 }}>
            <MUILink
              component={Link}
              underline="hover"
              color="neutral.contrastText"
              to="/"
              sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
            >
              <Home fontSize="small" />
              Home
            </MUILink>

            {pathnames.map((segment, index) => {
              const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
              const label = renderBreadcrumbLabel(segment);

              if (!label) return null; // Skip numeric IDs

              const isLast = index === pathnames.length - 1;
              return isLast ? (
                <Typography color="text.primary" key={routeTo}>
                  {label}
                </Typography>
              ) : (
                <MUILink component={Link} to={routeTo} color="neutral.contrastText" key={routeTo}>
                  {label}
                </MUILink>
              );
            })}
          </Breadcrumbs>

          <Typography variant="h4" fontWeight="bold">
            {pageTitle}
          </Typography>
        </Box>

        {children}
      </Box>
    </Box>
  );
}