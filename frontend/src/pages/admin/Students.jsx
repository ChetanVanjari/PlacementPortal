import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Chip, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Alert } from '@mui/material';
import { School, CheckCircle, Cancel } from '@mui/icons-material';
import { adminService } from '../../services';

const Students = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => { loadStudents(); }, []);

    const loadStudents = async () => {
        try {
            const response = await adminService.getPendingStudents();
            if (response.success) setStudents(response.data);
        } catch (error) { console.error('Failed to load:', error); } finally { setLoading(false); }
    };

    const handleApprove = async (id) => {
        try {
            await adminService.approveStudent(id, true);
            setMessage({ type: 'success', text: 'Student approved!' });
            loadStudents();
        } catch (error) { setMessage({ type: 'error', text: 'Failed to approve' }); }
    };

    const handleReject = async (id) => {
        try {
            await adminService.approveStudent(id, false);
            setMessage({ type: 'success', text: 'Student rejected' });
            loadStudents();
        } catch (error) { setMessage({ type: 'error', text: 'Failed to reject' }); }
    };

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress sx={{ color: '#819A91' }} /></Box>;

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D4A574 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 4 }}>Student Management</Typography>

            {message.text && <Alert severity={message.type} onClose={() => setMessage({ type: '', text: '' })} sx={{ mb: 3 }}>{message.text}</Alert>}

            {students.length === 0 ? (
                <Box textAlign="center" py={8}><School sx={{ fontSize: 64, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No pending students</Typography></Box>
            ) : (
                <TableContainer component={Paper} sx={{ background: 'rgba(238, 239, 224, 0.03)', border: '1px solid rgba(167, 193, 168, 0.15)', borderRadius: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Name</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Email</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Department</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>CGPA</TableCell>
                                <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {students.map((s) => (
                                <TableRow key={s.id}>
                                    <TableCell sx={{ color: '#EEEFE0', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{s.full_name || 'Not Set'}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{s.user?.email}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{s.department || 'Not Set'}</TableCell>
                                    <TableCell sx={{ color: 'rgba(238, 239, 224, 0.7)', borderColor: 'rgba(167, 193, 168, 0.15)' }}>{s.cgpa || '-'}</TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(167, 193, 168, 0.15)' }}>
                                        <Button size="small" startIcon={<CheckCircle />} onClick={() => handleApprove(s.id)} sx={{ color: '#6B8F71', mr: 1 }}>Approve</Button>
                                        <Button size="small" startIcon={<Cancel />} onClick={() => handleReject(s.id)} sx={{ color: '#C17B7B' }}>Reject</Button>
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

export default Students;
