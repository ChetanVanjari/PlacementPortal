import { createContext, useContext, useState, useCallback } from 'react';
import { Snackbar, Alert, Slide } from '@mui/material';

const NotificationContext = createContext();

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) throw new Error('useNotification must be used within NotificationProvider');
    return context;
};

export const NotificationProvider = ({ children }) => {
    const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' });

    const showNotification = useCallback((message, severity = 'info') => {
        setNotification({ open: true, message, severity });
    }, []);

    const showSuccess = useCallback((message) => showNotification(message, 'success'), [showNotification]);
    const showError = useCallback((message) => showNotification(message, 'error'), [showNotification]);
    const showWarning = useCallback((message) => showNotification(message, 'warning'), [showNotification]);
    const showInfo = useCallback((message) => showNotification(message, 'info'), [showNotification]);

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') return;
        setNotification(prev => ({ ...prev, open: false }));
    };

    return (
        <NotificationContext.Provider value={{ showNotification, showSuccess, showError, showWarning, showInfo }}>
            {children}
            <Snackbar
                open={notification.open}
                autoHideDuration={4000}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                TransitionComponent={Slide}
            >
                <Alert
                    onClose={handleClose}
                    severity={notification.severity}
                    sx={{
                        width: '100%',
                        borderRadius: 2,
                        background: notification.severity === 'success' ? 'rgba(16, 185, 129, 0.95)' :
                            notification.severity === 'error' ? 'rgba(239, 68, 68, 0.95)' :
                                notification.severity === 'warning' ? 'rgba(245, 158, 11, 0.95)' :
                                    'rgba(99, 102, 241, 0.95)',
                        color: 'white',
                        boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                        '& .MuiAlert-icon': { color: 'white' },
                    }}
                >
                    {notification.message}
                </Alert>
            </Snackbar>
        </NotificationContext.Provider>
    );
};
