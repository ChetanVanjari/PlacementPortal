import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Chip, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, FormControl, InputLabel, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Alert } from '@mui/material';
import { Groups, CalendarMonth } from '@mui/icons-material';
import { recruiterService } from '../../services';

const Applications = () => {
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState('');
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [interviewDialog, setInterviewDialog] = useState(null);
    const [interviewData, setInterviewData] = useState({ interview_date: '', interview_time: '', interview_mode: 'online', interview_link: '' });
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => { loadJobs(); }, []);
    useEffect(() => { if (selectedJob) loadApplications(selectedJob); }, [selectedJob]);

    const loadJobs = async () => {
        try {
            const response = await recruiterService.getJobs();
            if (response.success) { setJobs(response.data); if (response.data.length > 0) setSelectedJob(response.data[0].id); }
        } catch (error) { console.error('Failed to load jobs:', error); } finally { setLoading(false); }
    };

    const loadApplications = async (jobId) => {
        try {
            const response = await recruiterService.getJobApplications(jobId);
            if (response.success) setApplications(response.data);
        } catch (error) { console.error('Failed to load applications:', error); }
    };

    const handleStatusChange = async (appId, status) => {
        try {
            await recruiterService.updateApplicationStatus(appId, status);
            loadApplications(selectedJob);
        } catch (error) { console.error('Failed to update status:', error); }
    };

    const handleScheduleInterview = async () => {
        try {
            await recruiterService.scheduleInterview({ application_id: interviewDialog.id, ...interviewData });
            setMessage({ type: 'success', text: 'Interview scheduled!' });
            setInterviewDialog(null);
            loadApplications(selectedJob);
        } catch (error) { setMessage({ type: 'error', text: 'Failed to schedule interview' }); }
    };

    const getStatusColor = (status) => {
        const colors = { applied: { bg: 'rgba(99,102,241,0.2)', color: '#6366f1' }, shortlisted: { bg: 'rgba(245,158,11,0.2)', color: '#f59e0b' }, selected: { bg: 'rgba(16,185,129,0.2)', color: '#10b981' }, rejected: { bg: 'rgba(239,68,68,0.2)', color: '#ef4444' } };
        return colors[status] || colors.applied;
    };

    if (loading) return <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>;

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #fff 0%, #6ee7b7 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 4 }}>Manage Applications</Typography>

            {message.text && <Alert severity={message.type} onClose={() => setMessage({ type: '', text: '' })} sx={{ mb: 3 }}>{message.text}</Alert>}

            <FormControl sx={{ minWidth: 300, mb: 3 }}>
                <InputLabel>Select Job</InputLabel>
                <Select value={selectedJob} label="Select Job" onChange={(e) => setSelectedJob(e.target.value)}>
                    {jobs.map(job => <MenuItem key={job.id} value={job.id}>{job.title}</MenuItem>)}
                </Select>
            </FormControl>

            {applications.length === 0 ? (
                <Box textAlign="center" py={8}><Groups sx={{ fontSize: 64, color: 'rgba(255,255,255,0.2)', mb: 2 }} /><Typography sx={{ color: 'rgba(255,255,255,0.5)' }}>No applications yet</Typography></Box>
            ) : (
                <TableContainer component={Paper} sx={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Student</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Department</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>CGPA</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Status</TableCell>
                                <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {applications.map((app) => (
                                <TableRow key={app.id}>
                                    <TableCell sx={{ color: 'white', borderColor: 'rgba(255,255,255,0.08)' }}>{app.student?.full_name}</TableCell>
                                    <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>{app.student?.department}</TableCell>
                                    <TableCell sx={{ color: 'rgba(255,255,255,0.7)', borderColor: 'rgba(255,255,255,0.08)' }}>{app.student?.cgpa}</TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.08)' }}><Chip label={app.status} size="small" sx={{ ...getStatusColor(app.status), textTransform: 'capitalize' }} /></TableCell>
                                    <TableCell sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                                        <Button size="small" onClick={() => handleStatusChange(app.id, 'shortlisted')} disabled={app.status !== 'applied'} sx={{ color: '#f59e0b', mr: 1 }}>Shortlist</Button>
                                        <Button size="small" onClick={() => handleStatusChange(app.id, 'rejected')} sx={{ color: '#ef4444', mr: 1 }}>Reject</Button>
                                        <Button size="small" onClick={() => setInterviewDialog(app)} disabled={app.status !== 'shortlisted'} sx={{ color: '#10b981' }}><CalendarMonth sx={{ fontSize: 16, mr: 0.5 }} />Schedule</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <Dialog open={!!interviewDialog} onClose={() => setInterviewDialog(null)} maxWidth="sm" fullWidth PaperProps={{ sx: { background: '#1e293b', borderRadius: 3 } }}>
                <DialogTitle sx={{ color: 'white' }}>Schedule Interview</DialogTitle>
                <DialogContent>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                        <TextField label="Date" type="date" value={interviewData.interview_date} onChange={(e) => setInterviewData({ ...interviewData, interview_date: e.target.value })} InputLabelProps={{ shrink: true }} />
                        <TextField label="Time" type="time" value={interviewData.interview_time} onChange={(e) => setInterviewData({ ...interviewData, interview_time: e.target.value })} InputLabelProps={{ shrink: true }} />
                        <FormControl><InputLabel>Mode</InputLabel><Select value={interviewData.interview_mode} label="Mode" onChange={(e) => setInterviewData({ ...interviewData, interview_mode: e.target.value })}><MenuItem value="online">Online</MenuItem><MenuItem value="offline">Offline</MenuItem></Select></FormControl>
                        {interviewData.interview_mode === 'online' && <TextField label="Meeting Link" value={interviewData.interview_link} onChange={(e) => setInterviewData({ ...interviewData, interview_link: e.target.value })} />}
                    </Box>
                </DialogContent>
                <DialogActions><Button onClick={() => setInterviewDialog(null)}>Cancel</Button><Button onClick={handleScheduleInterview} sx={{ background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)', color: 'white' }}>Schedule</Button></DialogActions>
            </Dialog>
        </Box>
    );
};

export default Applications;
