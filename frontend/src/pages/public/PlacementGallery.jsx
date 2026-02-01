import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Box, Typography, Container, Grid, Card, CardContent, Avatar, Chip, Button, FormControl, InputLabel, Select, MenuItem, CircularProgress, AppBar, Toolbar } from '@mui/material';
import { EmojiEvents, School, Business, TrendingUp, Star } from '@mui/icons-material';
import { publicService } from '../../services';
import '../../index.css';

const PlacementGallery = () => {
    const [placements, setPlacements] = useState([]);
    const [years, setYears] = useState([]);
    const [selectedYear, setSelectedYear] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadData(); }, []);
    useEffect(() => { loadPlacements(); }, [selectedYear]);

    const loadData = async () => {
        try {
            const yearsRes = await publicService.getPlacementYears();
            if (yearsRes.success) setYears(yearsRes.data);
        } catch (error) { console.error('Failed to load years:', error); }
    };

    const loadPlacements = async () => {
        setLoading(true);
        try {
            const params = selectedYear ? { year: selectedYear } : {};
            const response = await publicService.getPlacementGallery(params);
            if (response.success) setPlacements(response.data);
        } catch (error) { console.error('Failed to load placements:', error); } finally { setLoading(false); }
    };

    const formatPackage = (pkg) => `₹${(parseFloat(pkg) / 100000).toFixed(1)} LPA`;

    const featured = placements.filter(p => p.is_featured).slice(0, 4); // Show up to 4 to match row size
    const regular = placements.filter(p => !p.is_featured || !featured.find(f => f.id === p.id));

    const particles = Array.from({ length: 15 }, (_, i) => (
        <div key={i} className="particle" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 20}s`, animationDuration: `${15 + Math.random() * 10}s` }} />
    ));

    // Reusable Placement Card Component
    const PlacementCard = ({ placement, isFeaturedCard }) => (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            background: isFeaturedCard
                ? 'linear-gradient(135deg, rgba(212, 165, 116, 0.15) 0%, rgba(201, 147, 106, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(129, 154, 145, 0.1) 0%, rgba(167, 193, 168, 0.05) 100%)',
            border: isFeaturedCard
                ? '1px solid rgba(212, 165, 116, 0.3)'
                : '1px solid rgba(167, 193, 168, 0.2)',
            borderRadius: 4,
            transition: 'all 0.3s',
            '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: isFeaturedCard
                    ? '0 20px 40px rgba(212, 165, 116, 0.2)'
                    : '0 20px 40px rgba(129, 154, 145, 0.15)',
                borderColor: isFeaturedCard ? 'rgba(212, 165, 116, 0.5)' : 'rgba(129, 154, 145, 0.4)'
            }
        }}>
            <CardContent sx={{ p: isFeaturedCard ? 4 : 3, textAlign: 'center', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                {isFeaturedCard && <Star sx={{ color: '#D4A574', mb: 2, mx: 'auto' }} />}

                <Avatar sx={{
                    width: 64,
                    height: 64,
                    mx: 'auto',
                    mb: 2,
                    bgcolor: isFeaturedCard ? '#D4A574' : '#819A91',
                    fontSize: 24,
                    fontWeight: 700,
                    border: isFeaturedCard ? '3px solid rgba(212, 165, 116, 0.5)' : '2px solid rgba(129, 154, 145, 0.3)',
                    color: '#EEEFE0'
                }}>
                    {placement.student?.full_name?.charAt(0) || 'S'}
                </Avatar>

                <Typography variant="subtitle1" fontWeight="700" sx={{ color: '#EEEFE0', mb: 0.5 }}>
                    {placement.student?.full_name || 'Alumnus'}
                </Typography>

                <Typography variant="body2" sx={{ color: 'rgba(238, 239, 224, 0.5)', mb: 2, minHeight: '3em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {placement.student?.department || 'Department N/A'}
                </Typography>

                <Box sx={{ mt: 'auto' }}>
                    <Box sx={{ p: 2, borderRadius: 2, background: 'rgba(0,0,0,0.2)', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1 }}>
                            <Business sx={{ fontSize: 16, color: '#D1D8BE' }} />
                            <Typography variant="body2" fontWeight="600" sx={{ color: '#D1D8BE' }}>{placement.company_name}</Typography>
                        </Box>
                        <Typography variant="h6" fontWeight="800" sx={{ color: '#6B8F71' }}>
                            {formatPackage(placement.package)}
                        </Typography>
                    </Box>
                    <Chip
                        label={placement.placement_year}
                        size="small"
                        sx={{
                            bgcolor: isFeaturedCard ? 'rgba(212, 165, 116, 0.2)' : 'rgba(129, 154, 145, 0.2)',
                            color: isFeaturedCard ? '#D4A574' : '#819A91'
                        }}
                    />
                </Box>
            </CardContent>
        </Card>
    );

    return (
        <Box className="auth-background" sx={{ minHeight: '100vh' }}>
            <div className="particles">{particles}</div>

            {/* Navigation - Sage Theme */}
            <AppBar position="fixed" sx={{ background: 'rgba(26, 36, 32, 0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(167, 193, 168, 0.15)', boxShadow: 'none' }}>
                <Toolbar sx={{ justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box sx={{ width: 40, height: 40, borderRadius: '12px', background: 'linear-gradient(135deg, #819A91 0%, #A7C1A8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <School sx={{ color: '#EEEFE0', fontSize: 20 }} />
                        </Box>
                        <Typography variant="h6" fontWeight="700" sx={{ color: '#EEEFE0' }}>Placement Portal</Typography>
                    </Box>
                    <Button component={Link} to="/login" variant="outlined" sx={{ borderColor: 'rgba(129, 154, 145, 0.5)', color: '#A7C1A8', '&:hover': { borderColor: '#819A91', background: 'rgba(129, 154, 145, 0.15)' } }}>Login</Button>
                </Toolbar>
            </AppBar>

            <Container maxWidth="lg" sx={{ pt: 12, pb: 6, position: 'relative', zIndex: 1 }}>
                {/* Hero Section - Sage Theme */}
                <Box textAlign="center" sx={{ mb: 6 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <Box sx={{ width: 80, height: 80, borderRadius: '24px', background: 'linear-gradient(135deg, #D4A574 0%, #C9936A 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 40px rgba(212, 165, 116, 0.4)', animation: 'pulse 2s ease-in-out infinite' }}>
                            <EmojiEvents sx={{ fontSize: 40, color: '#EEEFE0' }} />
                        </Box>
                    </Box>
                    <Typography variant="h3" fontWeight="800" sx={{ background: 'linear-gradient(135deg, #EEEFE0 0%, #D1D8BE 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', mb: 2 }}>
                        Placement Gallery 🎉
                    </Typography>
                    <Typography variant="h6" sx={{ color: 'rgba(238, 239, 224, 0.6)', maxWidth: 600, mx: 'auto' }}>
                        Celebrating our students' success stories and career achievements
                    </Typography>
                </Box>

                {/* Filter - Sage Theme */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
                    <FormControl sx={{ minWidth: 240 }}>
                        <InputLabel sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Filter by Year</InputLabel>
                        <Select
                            value={selectedYear}
                            label="Filter by Year"
                            onChange={(e) => setSelectedYear(e.target.value)}
                            displayEmpty
                            sx={{
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(167, 193, 168, 0.3)' },
                                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(129, 154, 145, 0.5)' },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#819A91' },
                                color: '#EEEFE0'
                            }}
                        >
                            <MenuItem value="">
                                <em>- Select Year -</em>
                            </MenuItem>
                            {years.map(year => <MenuItem key={year} value={year}>{year}</MenuItem>)}
                        </Select>
                    </FormControl>
                </Box>

                {loading ? (
                    <Box display="flex" justifyContent="center" py={8}><CircularProgress sx={{ color: '#819A91' }} /></Box>
                ) : placements.length === 0 ? (
                    <Box textAlign="center" py={8}>
                        <EmojiEvents sx={{ fontSize: 80, color: 'rgba(238, 239, 224, 0.2)', mb: 2 }} />
                        <Typography variant="h6" sx={{ color: 'rgba(238, 239, 224, 0.5)' }}>No placements found</Typography>
                    </Box>
                ) : (
                    <>
                        {/* Featured Section - Terracotta Accent */}
                        {featured.length > 0 && !selectedYear && (
                            <Box sx={{ mb: 6 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                    <Star sx={{ color: '#D4A574' }} />
                                    <Typography variant="h5" fontWeight="700" sx={{ color: '#EEEFE0' }}>Featured Placements</Typography>
                                </Box>
                                <Grid container spacing={3}>
                                    {featured.map((p) => (
                                        <Grid item xs={12} sm={6} md={4} lg={3} key={p.id} sx={{ display: 'flex' }}>
                                            <PlacementCard placement={p} isFeaturedCard={true} />
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        )}

                        {/* All Placements - Sage Theme */}
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                                <TrendingUp sx={{ color: '#6B8F71' }} />
                                <Typography variant="h5" fontWeight="700" sx={{ color: '#EEEFE0' }}>
                                    {selectedYear ? `Placements for ${selectedYear}` : "All Placements"} ({placements.length})
                                </Typography>
                            </Box>
                            <Grid container spacing={3}>
                                {(selectedYear ? placements : regular).map((p) => (
                                    <Grid item xs={12} sm={6} md={4} lg={3} key={p.id} sx={{ display: 'flex' }}>
                                        <PlacementCard placement={p} isFeaturedCard={false} />
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </>
                )}

                {/* Stats Footer - Sage Theme */}
                <Box sx={{ mt: 8, p: 4, borderRadius: 4, background: 'linear-gradient(135deg, rgba(129, 154, 145, 0.1) 0%, rgba(167, 193, 168, 0.05) 100%)', border: '1px solid rgba(129, 154, 145, 0.2)', textAlign: 'center' }}>
                    <Grid container spacing={4}>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="h3" fontWeight="800" sx={{ color: '#819A91' }}>{placements.length}</Typography>
                            <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Total Placements</Typography>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="h3" fontWeight="800" sx={{ color: '#6B8F71' }}>{placements.length > 0 ? formatPackage(Math.max(...placements.map(p => p.package))) : '₹0'}</Typography>
                            <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Highest Package</Typography>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Typography variant="h3" fontWeight="800" sx={{ color: '#D4A574' }}>{new Set(placements.map(p => p.company_name)).size}</Typography>
                            <Typography sx={{ color: 'rgba(238, 239, 224, 0.6)' }}>Companies Visited</Typography>
                        </Grid>
                    </Grid>
                </Box>
            </Container>
        </Box>
    );
};

export default PlacementGallery;
