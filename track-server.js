// Track Page JavaScript with Server Backend

const API_URL = window.location.origin;
const urlParams = new URLSearchParams(window.location.search);
const trackingId = urlParams.get('id');

// Load custom message
window.addEventListener('DOMContentLoaded', async () => {
    if (!trackingId) {
        document.getElementById('status').className = 'status error';
        document.getElementById('status').textContent = 'Invalid tracking link.';
        document.getElementById('share-btn').disabled = true;
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/links/${trackingId}`);
        
        if (response.ok) {
            const linkInfo = await response.json();
            
            if (linkInfo.message) {
                document.getElementById('custom-message').textContent = linkInfo.message;
            }
            
            // Check if location already captured
            if (linkInfo.location) {
                document.getElementById('status').style.display = 'none';
                document.getElementById('share-btn').style.display = 'none';
                document.getElementById('success-message').style.display = 'block';
            }
        }
    } catch (error) {
        console.error('Error loading link info:', error);
    }
});

// Request location from user
async function requestLocation() {
    const statusDiv = document.getElementById('status');
    const shareBtn = document.getElementById('share-btn');
    
    if (!navigator.geolocation) {
        statusDiv.className = 'status error';
        statusDiv.textContent = 'Geolocation is not supported by your browser.';
        return;
    }
    
    shareBtn.disabled = true;
    statusDiv.className = 'status loading';
    statusDiv.textContent = '📍 Getting your location...';
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const locationData = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
                altitude: position.coords.altitude,
                altitudeAccuracy: position.coords.altitudeAccuracy,
                heading: position.coords.heading,
                speed: position.coords.speed,
                timestamp: new Date().toISOString()
            };
            
            // Send to server
            try {
                const response = await fetch(`${API_URL}/api/location`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        trackingId,
                        location: locationData
                    })
                });
                
                if (response.ok) {
                    statusDiv.style.display = 'none';
                    shareBtn.style.display = 'none';
                    document.getElementById('success-message').style.display = 'block';
                } else {
                    statusDiv.className = 'status error';
                    statusDiv.textContent = '❌ Failed to save location. Please try again.';
                    shareBtn.disabled = false;
                }
            } catch (error) {
                statusDiv.className = 'status error';
                statusDiv.textContent = '❌ Network error. Please check your connection.';
                shareBtn.disabled = false;
            }
        },
        (error) => {
            shareBtn.disabled = false;
            statusDiv.className = 'status error';
            
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    statusDiv.textContent = '❌ Location permission denied. Please enable location access in your browser settings.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    statusDiv.textContent = '❌ Location information is unavailable. Please try again.';
                    break;
                case error.TIMEOUT:
                    statusDiv.textContent = '❌ Location request timed out. Please try again.';
                    break;
                default:
                    statusDiv.textContent = '❌ An unknown error occurred. Please try again.';
                    break;
            }
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}
