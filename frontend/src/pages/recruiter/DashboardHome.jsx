import { useState, useEffect } from 'react';
import { Box, Typography, Grid, Paper } from '@mui/material';
import { Work, Groups, CalendarMonth, CheckCircle, TrendingUp } from '@mui/icons-material';
import { recruiterService } from '../../services';

const StatCard = ({ icon, title, value, color, trend }) => (
    <Paper sx={{ p: 3, background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', borderColor: color } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Box>
                <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)', mb: 1 }}>{title}</Typography>
                <Typography variant="h3" fontWeight="700" sx={{ color: '#EEEFE0' }}>{value}</Typography>
                {trend && <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, gap: 0.5 }}><TrendingUp sx={{ fontSize: 16, color: '#6B8F71' }} /><Typography variant="caption" sx={{ color: '#6B8F71' }}>{trend}</Typography></Box>}
            </Box>
            <Box sx={{ width: 56, height: 56, borderRadius: 3, background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</Box>
        </Box>
    </Paper>
);

const DashboardHome = () => {
    const [profile, setProfile] = useState(null);
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadData(); }, []);

    const loadData = async () => {
        try {
            const [profileRes, jobsRes] = await Promise.all([recruiterService.getProfile(), recruiterService.getJobs()]);
            if (profileRes.success) setProfile(profileRes.data);
            if (jobsRes.success) setJobs(jobsRes.data);
        } catch (error) { console.error('Failed to load data:', error); } finally { setLoading(false); }
    };

    const totalApplications = jobs.reduce((sum, job) => sum + (job.application_count || 0), 0);

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #6B8F71 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>
                Welcome, {profile?.company_name || 'Recruiter'}! 🏢
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(238, 239, 224, 0.6)', mb: 4 }}>Manage your job postings and applications</Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard icon={<Work sx={{ fontSize: 28, color: '#6B8F71' }} />} title="Active Jobs" value={jobs.filter(j => j.status === 'approved').length} color="#6B8F71" />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard icon={<Groups sx={{ fontSize: 28, color: '#819A91' }} />} title="Total Applications" value={totalApplications} color="#819A91" trend="Active" />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard icon={<CalendarMonth sx={{ fontSize: 28, color: '#D4A574' }} />} title="Pending Jobs" value={jobs.filter(j => j.status === 'pending').length} color="#D4A574" />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <StatCard icon={<CheckCircle sx={{ fontSize: 28, color: '#A7C1A8' }} />} title="Hired" value={0} color="#A7C1A8" />
                </Grid>
            </Grid>

            <Paper sx={{ p: 3, background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3 }}>
                <Typography variant="h6" fontWeight="600" sx={{ color: '#EEEFE0', mb: 3 }}>Recent Job Postings</Typography>
                {jobs.length === 0 ? (
                    <Box textAlign="center" py={4}><Work sx={{ fontSize: 48, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No jobs posted yet</Typography></Box>
                ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {jobs.slice(0, 5).map((job) => (
                            <Box key={job.id} sx={{ p: 2, borderRadius: 2, background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Box><Typography fontWeight="600" sx={{ color: '#EEEFE0' }}>{job.title}</Typography><Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>{job.location} • {job.job_type}</Typography></Box>
                                <Box textAlign="right"><Typography variant="body2" sx={{ color: '#819A91' }}>{job.application_count || 0} applicants</Typography><Typography variant="caption" sx={{ color: job.status === 'approved' ? '#6B8F71' : '#D4A574', textTransform: 'capitalize' }}>{job.status}</Typography></Box>
                            </Box>
                        ))}
                    </Box>
                )}
            </Paper>
        </Box>
    );
};

export default DashboardHome;
