import { useState, useEffect } from 'react';
import { Box, Typography, Paper, Chip, CircularProgress, Grid, Card, CardContent } from '@mui/material';
import { CalendarMonth, AccessTime, LocationOn, Videocam, Business } from '@mui/icons-material';
import { studentService } from '../../services';

const Interviews = () => {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadInterviews();
    }, []);

    const loadInterviews = async () => {
        try {
            const response = await studentService.getInterviews();
            if (response.success) setInterviews(response.data);
        } catch (error) {
            console.error('Failed to load interviews:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            scheduled: { bg: 'rgba(99,102,241,0.2)', color: '#6366f1' },
            completed: { bg: 'rgba(16,185,129,0.2)', color: '#10b981' },
            cancelled: { bg: 'rgba(239,68,68,0.2)', color: '#ef4444' },
        };
        return colors[status] || colors.scheduled;
    };

    return (
        <Box>
            <Typography variant="h4" fontWeight="700" sx={{ background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 1 }}>
                Scheduled Interviews
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.6)', mb: 4 }}>
                Your upcoming interview schedule
            </Typography>

            {loading ? (
                <Box display="flex" justifyContent="center" py={6}><CircularProgress /></Box>
            ) : interviews.length === 0 ? (
                <Box textAlign="center" py={8}>
                    <CalendarMonth sx={{ fontSize: 64, color: 'rgba(255,255,255,0.2)', mb: 2 }} />
                    <Typography sx={{ color: 'rgba(255,255,255,0.5)' }}>No interviews scheduled</Typography>
                </Box>
            ) : (
                <Grid container spacing={3}>
                    {interviews.map((interview) => (
                        <Grid item xs={12} md={6} key={interview.id}>
                            <Card sx={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3 }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                        <Box>
                                            <Typography variant="h6" fontWeight="600" sx={{ color: 'white' }}>
                                                {interview.application?.job?.title}
                                            </Typography>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Business sx={{ fontSize: 14, color: 'rgba(255,255,255,0.5)' }} />
                                                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)' }}>
                                                    {interview.application?.job?.recruiter?.company_name}
                                                </Typography>
                                            </Box>
                                        </Box>
                                        <Chip label={interview.status} size="small" sx={{ ...getStatusColor(interview.status), textTransform: 'capitalize' }} />
                                    </Box>

                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <CalendarMonth sx={{ fontSize: 16, color: '#818cf8' }} />
                                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                                {new Date(interview.interview_date).toLocaleDateString()}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <AccessTime sx={{ fontSize: 16, color: '#f59e0b' }} />
                                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                                {interview.interview_time}
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            {interview.interview_mode === 'online' ? (
                                                <Videocam sx={{ fontSize: 16, color: '#10b981' }} />
                                            ) : (
                                                <LocationOn sx={{ fontSize: 16, color: '#10b981' }} />
                                            )}
                                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', textTransform: 'capitalize' }}>
                                                {interview.interview_mode}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {interview.interview_link && (
                                        <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: 'rgba(99,102,241,0.1)' }}>
                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>Meeting Link:</Typography>
                                            <Typography variant="body2" sx={{ color: '#818cf8' }}>
                                                <a href={interview.interview_link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                                                    {interview.interview_link}
                                                </a>
                                            </Typography>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
};

export default Interviews;
