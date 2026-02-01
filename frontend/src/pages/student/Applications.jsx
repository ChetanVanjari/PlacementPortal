import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Chip, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { Assignment, Business } from '@mui/icons-material';
import { studentService } from '../../services';

const Applications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadApplications();
    }, []);

    const loadApplications = async () => {
        try {
            const response = await studentService.getApplications();
            if (response.success) setApplications(response.data);
        } catch (error) {
            console.error('Failed to load applications:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            applied: { bg: 'rgba(99,102,241,0.2)', color: '#6366f1' },
            shortlisted: { bg: 'rgba(245,158,11,0.2)', color: '#f59e0b' },
            selected: { bg: 'rgba(16,185,129,0.2)', color: '#10b981' },
            rejected: { bg: 'rgba(239,68,68,0.2)', color: '#ef4444' },
        };
        return colors[status] || colors.applied;
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>
                My Applications
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}>
                Track your job applications
            </Typography>

            {loading ? (
                <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>
            ) : applications.length === 0 ? (
                <Box textAlign="center" py={8}>
                    <Assignment sx={{ fontSize: 64, color: 'rgba(255,255,255,0.2)', mb: 2 }} />
                    <Typography sx={{ color: 'rgba(255,255,255,0.5)' }}>No applications yet</Typography>
                </Box>
            ) : (
                <TableContainer component={Paper} sx={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Job Title</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Company</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Applied On</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Status</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {applications.map((app) => (
                                <TableRow key={app.id} sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' } }}>
                                    <TableCell sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.08)' }}>{app.job?.title}</TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Business sx={{ fontSize: 16, color: 'rgba(255,255,255,0.5)' }} />
                                            <Typography sx={{ color: 'rgba(255,255,255,0.7)' }}>{app.job?.recruiter?.company_name}</Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell sx={{ color: 'rgba(255,255,255,0.5)', borderColor: 'rgba(255,255,255,0.08)' }}>
                                        {new Date(app.applied_at).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                                        <Chip label={app.status} size="small" sx={{ ...getStatusColor(app.status), textTransform: 'capitalize' }} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default Applications;
