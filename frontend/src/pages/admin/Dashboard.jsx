import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, IconButton, useTheme, useMediaQuery, AppBar, Toolbar, Typography } from '@mui/material';
import { Menu } from '@mui/icons-material';
import AdminSidebar from '../../components/layout/AdminSidebar';
import DashboardHome from './DashboardHome';
import Students from './Students';
import Recruiters from './Recruiters';
import Jobs from './Jobs';
import Placements from './Placements';

const drawerWidth = 280;

const Dashboard = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    return (
        <Box sx={{ display: 'flex', minHeight: '100vh', background: '#0f172a' }}>
            {isMobile && (
                <AppBar position="fixed" sx={{ background: 'rgba(15, 23, 42, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(255,255,255,0.08)', boxShadow: 'none' }}>
                    <Toolbar>
                        <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 2 }}><Menu /></IconButton>
                        <Typography variant="h6" fontWeight="600">Admin Portal</Typography>
                    </Toolbar>
                </AppBar>
            )}

            <AdminSidebar open={isMobile ? mobileOpen : true} onClose={() => setMobileOpen(false)} variant={isMobile ? 'temporary' : 'permanent'} />

            <Box component="main" sx={{ flexGrow: 1, p: 3, width: { md: `calc(100% - ${drawerWidth}px)` }, mt: isMobile ? 8 : 0 }}>
                <Routes>
                    <Route path="dashboard" element={<DashboardHome />} />
                    <Route path="students" element={<Students />} />
                    <Route path="recruiters" element={<Recruiters />} />
                    <Route path="jobs" element={<Jobs />} />
                    <Route path="placements" element={<Placements />} />
                    <Route path="*" element={<Navigate to="dashboard" replace />} />
                </Routes>
            </Box>
        </Box>
    );
};

export default Dashboard;
