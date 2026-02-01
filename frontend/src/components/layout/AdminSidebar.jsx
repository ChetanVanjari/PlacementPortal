import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Avatar, IconButton, Divider } from '@mui/material';
import { Dashboard, School, Business, Work, EmojiEvents, Logout, ChevronLeft, Settings } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 280;

const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/admin/dashboard' },
    { text: 'Students', icon: <School />, path: '/admin/students' },
    { text: 'Recruiters', icon: <Business />, path: '/admin/recruiters' },
    { text: 'Jobs', icon: <Work />, path: '/admin/jobs' },
    { text: 'Placements', icon: <EmojiEvents />, path: '/admin/placements' },
];

const AdminSidebar = ({ open, onClose, variant }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => { logout(); navigate('/login'); };

    return (
        <Drawer variant={variant} open={open} onClose={onClose}
            sx={{ width: drawerWidth, flexShrink: 0, '& .MuiDrawer-paper': { width: drawerWidth, background: 'linear-gradient(180deg, #4A5850 0%, #1a2420 100%)', borderRight: '1px solid rgba(167, 193, 168, 0.15)' } }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ width: 48, height: 48, borderRadius: '14px', background: 'linear-gradient(135deg, #D4A574 0%, #C9936A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(212, 165, 116, 0.4)' }}>
                        <Settings sx={{ color: '#EEEFE0', fontSize: 24 }} />
                    </Box>
                    <Box>
                        <Typography variant="h6" fontWeight="700" sx={{ color: '#EEEFE0' }}>Placement</Typography>
                        <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>Admin Portal</Typography>
                    </Box>
                    {variant === 'temporary' && <IconButton onClick={onClose} sx={{ ml: 'auto', color: 'rgba(238, 239, 224, 0.5)' }}><ChevronLeft /></IconButton>}
                </Box>

                <Box sx={{ px: 3, py: 2 }}>
                    <Box sx={{ p: 2, borderRadius: 3, background: 'rgba(212, 165, 116, 0.15)', border: '1px solid rgba(212, 165, 116, 0.25)', display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: '#D4A574', width: 44, height: 44, color: '#EEEFE0' }}>{user?.email?.charAt(0).toUpperCase()}</Avatar>
                        <Box sx={{ overflow: 'hidden' }}>
                            <Typography variant="body2" fontWeight="600" sx={{ color: '#EEEFE0' }}>{user?.email?.split('@')[0]}</Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>Administrator</Typography>
                        </Box>
                    </Box>
                </Box>

                <Divider sx={{ borderColor: 'rgba(167, 193, 168, 0.15)', mx: 2 }} />

                <List sx={{ px: 2, py: 2, flex: 1 }}>
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton component={Link} to={item.path} onClick={variant === 'temporary' ? onClose : undefined}
                                    sx={{ borderRadius: 2, py: 1.5, px: 2, background: isActive ? 'linear-gradient(135deg, rgba(212, 165, 116, 0.25) 0%, rgba(201, 147, 106, 0.15) 100%)' : 'transparent', border: isActive ? '1px solid rgba(212, 165, 116, 0.4)' : '1px solid transparent', '&:hover': { background: isActive ? 'linear-gradient(135deg, rgba(212, 165, 116, 0.3) 0%, rgba(201, 147, 106, 0.2) 100%)' : 'rgba(129, 154, 145, 0.1)' } }}>
                                    <ListItemIcon sx={{ minWidth: 40, color: isActive ? '#D4A574' : 'rgba(238, 239, 224, 0.5)' }}>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 600 : 400, color: isActive ? '#EEEFE0' : 'rgba(238, 239, 224, 0.7)' }} />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>

                <Box sx={{ p: 2 }}>
                    <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, py: 1.5, px: 2, background: 'rgba(193, 123, 123, 0.15)', border: '1px solid rgba(193, 123, 123, 0.25)', '&:hover': { background: 'rgba(193, 123, 123, 0.25)' } }}>
                        <ListItemIcon sx={{ minWidth: 40, color: '#C17B7B' }}><Logout /></ListItemIcon>
                        <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 500, color: '#C17B7B' }} />
                    </ListItemButton>
                </Box>
            </Box>
        </Drawer>
    );
};

export default AdminSidebar;
