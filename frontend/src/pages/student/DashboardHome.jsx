import { useState, useEffect } from 'react';
import { Box, Typography, Grid, Paper, Chip, LinearProgress } from '@mui/material';
import { Work, Assignment, CalendarMonth, CheckCircle, TrendingUp, School } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { studentService } from '../../services';

// Stat Card Component with improved styling
const StatCard = ({ icon, title, value, color, trend }) => (
    <Paper
        sx={{
            p: 3,
            height: '100%',
            background: 'rgba(238, 239, 224, 0.03)',
            border: '1px solid rgba(167, 193, 168, 0.15)',
            borderRadius: 3,
            transition: 'all 0.3s ease',
            '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: color,
                boxShadow: `0 10px 40px ${color}20`
            }
        }}
    >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
                <Typography
                    variant="body2"
                    sx={{
                        color: 'rgba(238, 239, 224, 0.5)',
                        mb: 1,
                        fontSize: '0.875rem',
                        letterSpacing: '0.5px'
                    }}
                >
                    {title}
                </Typography>
                <Typography
                    variant="h3"
                    fontWeight="700"
                    sx={{
                        color: '#EEEFE0',
                        fontSize: { xs: '2rem', md: '2.5rem' }
                    }}
                >
                    {value}
                </Typography>
                {trend && (
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 1.5, gap: 0.5 }}>
                        <TrendingUp sx={{ fontSize: 16, color: '#6B8F71' }} />
                        <Typography variant="caption" sx={{ color: '#6B8F71', fontWeight: 500 }}>
                            {trend}
                        </Typography>
                    </Box>
                )}
            </Box>
            <Box
                sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 3,
                    background: `${color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                }}
            >
                {icon}
            </Box>
        </Box>
    </Paper>
);

const DashboardHome = () => {
    const { user } = useAuth();
    const [profile, setProfile] = useState(null);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [profileRes, applicationsRes] = await Promise.all([
                studentService.getProfile(),
                studentService.getApplications()
            ]);
            if (profileRes.success) setProfile(profileRes.data);
            if (applicationsRes.success) setApplications(applicationsRes.data);
        } catch (error) {
            console.error('Failed to load data:', error);
        } finally {
            setLoading(false);
        }
    };

    const profileCompletion = profile
        ? [
            profile.full_name !== 'Not Set',
            profile.department !== 'Not Set',
            profile.cgpa,
            profile.phone,
            profile.resume_url,
            profile.photo_url,
            profile.skills?.length > 0
        ].filter(Boolean).length / 7 * 100
        : 0;

    const stats = {
        applied: applications.filter(a => a.status === 'applied').length,
        shortlisted: applications.filter(a => a.status === 'shortlisted').length,
        selected: applications.filter(a => a.status === 'selected').length
    };

    return (
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
            {/* Header Section */}
            <Box sx={{ mb: 5 }}>
                <Typography
                    variant="h4"
                    fontWeight="700"
                    sx={{
                        background: 'linear-gradient(135deg, #EEEFE0 0%, #A7C1A8 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 1,
                        fontSize: { xs: '1.75rem', md: '2.125rem' }
                    }}
                >
                    Welcome back, {profile?.full_name !== 'Not Set' ? profile?.full_name?.split(' ')[0] : 'Student'}! 👋
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>
                    Here's your placement journey overview
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
                <Grid item xs={6} sm={6} md={3}>
                    <StatCard
                        icon={<Assignment sx={{ fontSize: 28, color: '#819A91' }} />}
                        title="Applications"
                        value={applications.length}
                        color="#819A91"
                    />
                </Grid>
                <Grid item xs={6} sm={6} md={3}>
                    <StatCard
                        icon={<Work sx={{ fontSize: 28, color: '#D4A574' }} />}
                        title="Shortlisted"
                        value={stats.shortlisted}
                        color="#D4A574"
                        trend="Active"
                    />
                </Grid>
                <Grid item xs={6} sm={6} md={3}>
                    <StatCard
                        icon={<CalendarMonth sx={{ fontSize: 28, color: '#A7C1A8' }} />}
                        title="Interviews"
                        value={stats.shortlisted}
                        color="#A7C1A8"
                    />
                </Grid>
                <Grid item xs={6} sm={6} md={3}>
                    <StatCard
                        icon={<CheckCircle sx={{ fontSize: 28, color: '#6B8F71' }} />}
                        title="Selected"
                        value={stats.selected}
                        color="#6B8F71"
                    />
                </Grid>
            </Grid>

            {/* Profile & Quick Actions Row */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {/* Profile Completion */}
                <Grid item xs={12} md={4}>
                    <Paper
                        sx={{
                            p: 3,
                            height: '100%',
                            background: 'rgba(238, 239, 224, 0.03)',
                            border: '1px solid rgba(167, 193, 168, 0.15)',
                            borderRadius: 3
                        }}
                    >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                            <Typography variant="h6" fontWeight="600" sx={{ color: '#EEEFE0' }}>
                                Profile Completion
                            </Typography>
                            <Chip
                                label={`${Math.round(profileCompletion)}%`}
                                sx={{
                                    background: profileCompletion === 100
                                        ? 'linear-gradient(135deg, #6B8F71, #819A91)'
                                        : 'rgba(129, 154, 145, 0.2)',
                                    color: '#EEEFE0',
                                    fontWeight: 600
                                }}
                            />
                        </Box>
                        <LinearProgress
                            variant="determinate"
                            value={profileCompletion}
                            sx={{
                                height: 10,
                                borderRadius: 5,
                                bgcolor: 'rgba(238, 239, 224, 0.1)',
                                '& .MuiLinearProgress-bar': {
                                    background: 'linear-gradient(90deg, #819A91, #A7C1A8)',
                                    borderRadius: 5
                                }
                            }}
                        />
                        <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)', mt: 2 }}>
                            {profileCompletion === 100
                                ? '🎉 Your profile is complete!'
                                : 'Complete your profile to increase visibility to recruiters'}
                        </Typography>
                    </Paper>
                </Grid>

                {/* Quick Actions */}
                <Grid item xs={12} md={4}>
                    <Paper
                        sx={{
                            p: 3,
                            height: '100%',
                            background: 'linear-gradient(135deg, rgba(129, 154, 145, 0.1) 0%, rgba(167, 193, 168, 0.05) 100%)',
                            border: '1px solid rgba(129, 154, 145, 0.2)',
                            borderRadius: 3
                        }}
                    >
                        <Typography variant="h6" fontWeight="600" sx={{ color: '#EEEFE0', mb: 3 }}>
                            Quick Actions
                        </Typography>
                        <Grid container spacing={2}>
                            {[
                                { label: 'Update Profile', icon: <School sx={{ color: '#A7C1A8', fontSize: 28 }} />, path: '/student/profile' },
                                { label: 'Browse Jobs', icon: <Work sx={{ color: '#A7C1A8', fontSize: 28 }} />, path: '/student/jobs' }
                            ].map((action) => (
                                <Grid item xs={6} key={action.label}>
                                    <Box
                                        component="a"
                                        href={action.path}
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            p: 2.5,
                                            borderRadius: 2,
                                            background: 'rgba(238, 239, 224, 0.05)',
                                            border: '1px solid rgba(167, 193, 168, 0.15)',
                                            cursor: 'pointer',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                background: 'rgba(129, 154, 145, 0.2)',
                                                borderColor: 'rgba(129, 154, 145, 0.4)',
                                                transform: 'translateY(-2px)'
                                            }
                                        }}
                                    >
                                        {action.icon}
                                        <Typography variant="body2" sx={{ color: '#EEEFE0', mt: 1.5, fontWeight: 500 }}>
                                            {action.label}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Grid>

                {/* Recent Applications */}
                <Grid item xs={12} md={4}>
                    <Paper
                        sx={{
                            p: 3,
                            height: '100%',
                            background: 'rgba(238, 239, 224, 0.03)',
                            border: '1px solid rgba(167, 193, 168, 0.15)',
                            borderRadius: 3
                        }}
                    >
                        <Typography variant="h6" fontWeight="600" sx={{ color: '#EEEFE0', mb: 3 }}>
                            Recent Applications
                        </Typography>
                        {applications.length === 0 ? (
                            <Box sx={{ textAlign: 'center', py: 3 }}>
                                <Assignment sx={{ fontSize: 48, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} />
                                <Typography sx={{ color: 'rgba(238, 239, 224, 0.5)', fontSize: '0.9rem' }}>
                                    No applications yet. Start applying for jobs!
                                </Typography>
                            </Box>
                        ) : (
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                {applications.slice(0, 3).map((app) => (
                                    <Box
                                        key={app.id}
                                        sx={{
                                            p: 2,
                                            borderRadius: 2,
                                            background: 'rgba(238, 239, 224, 0.03)',
                                            border: '1px solid rgba(167, 193, 168, 0.15)',
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            gap: 2
                                        }}
                                    >
                                        <Box sx={{ overflow: 'hidden' }}>
                                            <Typography
                                                fontWeight="600"
                                                sx={{
                                                    color: '#EEEFE0',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis'
                                                }}
                                            >
                                                {app.job?.title}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    color: 'rgba(238, 239, 224, 0.5)',
                                                    whiteSpace: 'nowrap',
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis'
                                                }}
                                            >
                                                {app.job?.recruiter?.company_name}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={app.status}
                                            size="small"
                                            sx={{
                                                textTransform: 'capitalize',
                                                flexShrink: 0,
                                                bgcolor: app.status === 'selected' ? 'rgba(107,143,113,0.2)'
                                                    : app.status === 'shortlisted' ? 'rgba(212,165,116,0.2)'
                                                        : app.status === 'rejected' ? 'rgba(193,123,123,0.2)'
                                                            : 'rgba(129,154,145,0.2)',
                                                color: app.status === 'selected' ? '#6B8F71'
                                                    : app.status === 'shortlisted' ? '#D4A574'
                                                        : app.status === 'rejected' ? '#C17B7B'
                                                            : '#819A91'
                                            }}
                                        />
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default DashboardHome;
