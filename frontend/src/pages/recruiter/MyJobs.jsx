import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Paper, Chip, CircularProgress, Grid, Card, CardContent, Button, IconButton, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { Work, LocationOn, AttachMoney, Groups, Edit, Delete } from '@mui/icons-material';
import { recruiterService } from '../../services';

const MyJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deleteId, setDeleteId] = useState(null);

    useEffect(() => { loadJobs(); }, []);

    const loadJobs = async () => {
        try {
            const response = await recruiterService.getJobs();
            if (response.success) setJobs(response.data);
        } catch (error) { console.error('Failed to load jobs:', error); } finally { setLoading(false); }
    };

    const handleDelete = async () => {
        try {
            await recruiterService.deleteJob(deleteId);
            setJobs(jobs.filter(j => j.id !== deleteId));
            setDeleteId(null);
        } catch (error) { console.error('Failed to delete:', error); }
    };

    const formatPackage = (pkg) => `₹${(parseFloat(pkg) / 100000).toFixed(1)} LPA`;

    const getStatusColor = (status) => {
        const colors = { approved: { bg: 'rgba(16,185,129,0.2)', color: '#10b981' }, pending: { bg: 'rgba(245,158,11,0.2)', color: '#f59e0b' }, rejected: { bg: 'rgba(239,68,68,0.2)', color: '#ef4444' }, closed: { bg: 'rgba(107,114,128,0.2)', color: '#9ca3af' } };
        return colors[status] || colors.pending;
    };

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #fff 0%, #6ee7b7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>My Job Postings</Typography>
                <Button component={Link} to="/recruiter/post-job" variant="contained" sx={{ background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)' }}>+ Post New Job</Button>
            </Box>

            {jobs.length === 0 ? (
                <Box textAlign="center" py={8}><Work sx={{ fontSize: 64, color: 'rgba(255,255,255,0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(255,255,255,0.5)' }}>No jobs posted yet</Typography></Box>
            ) : (
                <Grid container spacing={3}>
                    {jobs.map((job) => (
                        <Grid item xs={12} md={6} key={job.id}>
                            <Card sx={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                        <Box>
                                            <Typography variant="h6" fontWeight="600" sx={{ color: 'white' }}>{job.title}</Typography>
                                            <Chip label={job.status} size="small" sx={{ ...getStatusColor(job.status), mt: 0.5, textTransform: 'capitalize' }} />
                                        </Box>
                                        <Box>
                                            <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.5)' }}><Edit fontSize="small" /></IconButton>
                                            <IconButton size="small" onClick={() => setDeleteId(job.id)} sx={{ color: '#ef4444' }}><Delete fontSize="small" /></IconButton>
                                        </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}><LocationOn sx={{ fontSize: 14, mr: 0.5 }} />{job.location}</Typography>
                                        <Typography variant="body2" sx={{ color: '#10b981' }}><AttachMoney sx={{ fontSize: 14 }} />{formatPackage(job.package)}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Groups sx={{ fontSize: 18, color: '#6366f1' }} /><Typography variant="body2" sx={{ color: '#6366f1' }}>{job.application_count || 0} applicants</Typography></Box>
                                        <Button component={Link} to={`/recruiter/applications?job=${job.id}`} size="small" sx={{ color: '#818cf8' }}>View Applications</Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} PaperProps={{ sx: { background: '#1e293b', borderRadius: 3 } }}>
                <DialogTitle sx={{ color: 'white' }}>Delete Job?</DialogTitle>
                <DialogContent><Typography sx={{ color: 'rgba(255,255,255,0.7)' }}>This action cannot be undone.</Typography></DialogContent>
                <DialogActions><Button onClick={() => setDeleteId(null)}>Cancel</Button><Button onClick={handleDelete} sx={{ color: '#ef4444' }}>Delete</Button></DialogActions>
            </Dialog>
        </Box>
    );
};

export default MyJobs;
