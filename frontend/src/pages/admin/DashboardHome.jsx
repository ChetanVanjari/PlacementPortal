import { useState, useEffect } from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import { School, Business, Work, Groups, EmojiEvents, TrendingUp } from '@mui/icons-material';
import { adminService } from '../../services';

const StatCard = ({ icon, title, value, subValue, color }) => (
    <Paper sx={{ p: 3, background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', borderColor: color } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
                <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)', mb: 1 }}>{title}</Typography>
                <Typography variant="h3" fontWeight="700" sx={{ color: '#EEEFE0' }}>{value}</Typography>
                {subValue && <Typography variant="caption" sx={{ color }}>{subValue}</Typography>}
            </Box>
            <Box sx={{ width: 56, height: 56, borderRadius: 3, background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</Box>
        </Box>
    </Paper>
);

const DashboardHome = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadStats(); }, []);

    const loadStats = async () => {
        try {
            const response = await adminService.getStats();
            if (response.success) setStats(response.data);
        } catch (error) { console.error('Failed to load stats:', error); } finally { setLoading(false); }
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D4A574 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>Admin Dashboard 🛡️</Typography>
            <Typography variant="body1" sx={{ color: 'rgba(238, 239, 224, 0.6)', mb: 4 }}>Manage the placement portal</Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={4}>
                    <StatCard icon={<School sx={{ fontSize: 28, color: '#819A91' }} />} title="Students" value={stats?.students?.total || 0} subValue={`${stats?.students?.pending || 0} pending`} color="#819A91" />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <StatCard icon={<Business sx={{ fontSize: 28, color: '#6B8F71' }} />} title="Recruiters" value={stats?.recruiters?.total || 0} subValue={`${stats?.recruiters?.pending || 0} pending`} color="#6B8F71" />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <StatCard icon={<Work sx={{ fontSize: 28, color: '#D4A574' }} />} title="Jobs" value={stats?.jobs?.total || 0} subValue={`${stats?.jobs?.pending || 0} pending approval`} color="#D4A574" />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <StatCard icon={<Groups sx={{ fontSize: 28, color: '#A7C1A8' }} />} title="Applications" value={stats?.applications?.total || 0} subValue={`${stats?.applications?.shortlisted || 0} shortlisted`} color="#A7C1A8" />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <StatCard icon={<EmojiEvents sx={{ fontSize: 28, color: '#C9936A' }} />} title="Placements" value={stats?.placements?.total || 0} subValue={`${stats?.placements?.current_year || 0} this year`} color="#C9936A" />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                    <StatCard icon={<TrendingUp sx={{ fontSize: 28, color: '#D1D8BE' }} />} title="Selected" value={stats?.applications?.selected || 0} subValue="Hired candidates" color="#D1D8BE" />
                </Grid>
            </Grid>

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, background: 'linear-gradient(135deg, rgba(129, 154, 145, 0.1) 0%, rgba(167, 193, 168, 0.05) 100%)', border: '1px solid rgba(129, 154, 145, 0.2)', borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight="600" sx={{ color: '#EEEFE0', mb: 2 }}>⚡ Quick Actions</Typography>
                        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2 }}>
                            {[{ label: 'Approve Students', path: '/admin/students', count: stats?.students?.pending },
                            { label: 'Verify Recruiters', path: '/admin/recruiters', count: stats?.recruiters?.pending },
                            { label: 'Review Jobs', path: '/admin/jobs', count: stats?.jobs?.pending },
                            { label: 'Add Placement', path: '/admin/placements' }
                            ].map(action => (
                                <Box key={action.label} component="a" href={action.path} sx={{ p: 2, borderRadius: 2, background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', textDecoration: 'none', transition: 'all 0.3s', '&:hover': { background: 'rgba(129, 154, 145, 0.15)', borderColor: 'rgba(129, 154, 145, 0.4)' } }}>
                                    <Typography variant="body2" sx={{ color: '#EEEFE0' }}>{action.label}</Typography>
                                    {action.count > 0 && <Typography variant="caption" sx={{ color: '#D4A574' }}>{action.count} pending</Typography>}
                                </Box>
                            ))}
                        </Box>
                    </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3 }}>
                        <Typography variant="h6" fontWeight="600" sx={{ color: '#EEEFE0', mb: 2 }}>📊 Application Status</Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {[{ label: 'Applied', count: stats?.applications?.applied || 0, color: '#819A91' },
                            { label: 'Shortlisted', count: stats?.applications?.shortlisted || 0, color: '#D4A574' },
                            { label: 'Selected', count: stats?.applications?.selected || 0, color: '#6B8F71' },
                            { label: 'Rejected', count: stats?.applications?.rejected || 0, color: '#C17B7B' }
                            ].map(item => (
                                <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.7)' }}>{item.label}</Typography>
                                    <Typography variant="body2" fontWeight="600" sx={{ color: item.color }}>{item.count}</Typography>
                                </Box>
                            ))}
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default DashboardHome;
