import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Chip, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Alert } from '@mui/material';
import { Business, CheckCircle, Cancel } from '@mui/icons-material';
import { adminService } from '../../services';

const Recruiters = () => {
    const [recruiters, setRecruiters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => { loadRecruiters(); }, []);

    const loadRecruiters = async () => {
        try {
            const response = await adminService.getPendingRecruiters();
            if (response.success) setRecruiters(response.data);
        } catch (error) { console.error('Failed to load:', error); } finally { setLoading(false); }
    };

    const handleVerify = async (id, verified) => {
        try {
            await adminService.verifyRecruiter(id, verified);
            setMessage({ type: 'success', text: verified ? 'Recruiter verified!' : 'Recruiter rejected' });
            loadRecruiters();
        } catch (error) { setMessage({ type: 'error', text: 'Failed to update' }); }
    };

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress sx={{ color: '#819A91' }} /></Box>;

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D4A574 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 4 }}>Recruiter Management</Typography>

            {message.text && <Alert severity={message.type} onClose={() => setMessage({ type: '', text: '' })} sx={{ mb: 3 }}>{message.text}</Alert>}

            {recruiters.length === 0 ? (
                <Box textAlign="center" py={8}><Business sx={{ fontSize: 64, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No pending recruiters</Typography></Box>
            ) : (
                <TableContainer component={Paper} sx={{ background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Company</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Email</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Contact Person</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Website</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {recruiters.map((r) => (
                                <TableRow key={r.id}>
                                    <TableCell sx={{ color: '#EEEFE0', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{r.company_name || 'Not Set'}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{r.user?.email}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{r.contact_person || '-'}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{r.company_website || '-'}</TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(167, 193, 168, 0.15)' }}>
                                        <Button size="small" startIcon={<CheckCircle />} onClick={() => handleVerify(r.id, true)} sx={{ color: '#6B8F71', mr: 1 }}>Verify</Button>
                                        <Button size="small" startIcon={<Cancel />} onClick={() => handleVerify(r.id, false)} sx={{ color: '#C17B7B' }}>Reject</Button>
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

export default Recruiters;
