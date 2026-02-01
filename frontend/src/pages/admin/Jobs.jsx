import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Chip, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Alert } from '@mui/material';
import { Work, CheckCircle, Cancel } from '@mui/icons-material';
import { adminService } from '../../services';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => { loadJobs(); }, []);

    const loadJobs = async () => {
        try {
            const response = await adminService.getPendingJobs();
            if (response.success) setJobs(response.data);
        } catch (error) { console.error('Failed to load:', error); } finally { setLoading(false); }
    };

    const handleApprove = async (id, approved) => {
        try {
            const status = approved ? 'approved' : 'rejected';
            await adminService.approveJob(id, status);
            setMessage({ type: 'success', text: approved ? 'Job approved!' : 'Job rejected' });
            loadJobs();
        } catch (error) { setMessage({ type: 'error', text: 'Failed to update' }); }
    };

    const formatPackage = (pkg) => `₹${(parseFloat(pkg) / 100000).toFixed(1)} LPA`;

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress sx={{ color: '#819A91' }} /></Box>;

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D4A574 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 4 }}>Job Approvals</Typography>

            {message.text && <Alert severity={message.type} onClose={() => setMessage({ type: '', text: '' })} sx={{ mb: 3 }}>{message.text}</Alert>}

            {jobs.length === 0 ? (
                <Box textAlign="center" py={8}><Work sx={{ fontSize: 64, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No pending jobs</Typography></Box>
            ) : (
                <TableContainer component={Paper} sx={{ background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Title</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Company</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Location</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Package</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {jobs.map((j) => (
                                <TableRow key={j.id}>
                                    <TableCell sx={{ color: '#EEEFE0', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{j.title}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{j.recruiter?.company_name}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{j.location}</TableCell>
                                    <TableCell sx={{ color: '#6B8F71', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{formatPackage(j.package)}</TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(167, 193, 168, 0.15)' }}>
                                        <Button size="small" startIcon={<CheckCircle />} onClick={() => handleApprove(j.id, true)} sx={{ color: '#6B8F71', mr: 1 }}>Approve</Button>
                                        <Button size="small" startIcon={<Cancel />} onClick={() => handleApprove(j.id, false)} sx={{ color: '#C17B7B' }}>Reject</Button>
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

export default Jobs;
