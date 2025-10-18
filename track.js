// Get tracking ID from URL
const urlParams = new URLSearchParams(window.location.search);
const trackingId = urlParams.get('id');

// Load custom message if exists
window.addEventListener('DOMContentLoaded', () => {
    if (!trackingId) {
        document.getElementById('status').className = 'status error';
        document.getElementById('status').textContent = 'Invalid tracking link.';
        document.getElementById('share-btn').disabled = true;
        return;
    }
    
    // Get link info from localStorage (if same browser) or use default
    const links = JSON.parse(localStorage.getItem('trackingLinks') || '[]');
    const linkInfo = links.find(link => link.id === trackingId);
    
    if (linkInfo && linkInfo.message) {
        document.getElementById('custom-message').textContent = linkInfo.message;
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
    
    // Request high accuracy location
    navigator.geolocation.getCurrentPosition(
        // Success callback
        (position) => {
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
            
            // Save location data
            saveLocationData(trackingId, locationData);
            
            // Show success message
            statusDiv.style.display = 'none';
            shareBtn.style.display = 'none';
            document.getElementById('success-message').style.display = 'block';
        },
        // Error callback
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
        // Options for high accuracy
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Save location data to localStorage
function saveLocationData(trackingId, locationData) {
    // Try to update using the parent window function if available
    if (window.opener && window.opener.updateLocation) {
        window.opener.updateLocation(trackingId, locationData);
    }
    
    // Also save to this window's localStorage
    let links = JSON.parse(localStorage.getItem('trackingLinks') || '[]');
    const linkIndex = links.findIndex(link => link.id === trackingId);
    
    if (linkIndex !== -1) {
        links[linkIndex].location = locationData;
        localStorage.setItem('trackingLinks', JSON.stringify(links));
    } else {
        // If link doesn't exist, create it
        links.push({
            id: trackingId,
            name: 'External Link',
            message: '',
            created: new Date().toISOString(),
            location: locationData
        });
        localStorage.setItem('trackingLinks', JSON.stringify(links));
    }
    
    // Also send to server if you implement backend (see below)
    // sendToServer(trackingId, locationData);
}

// Optional: Send to server (implement this if you add a backend)
async function sendToServer(trackingId, locationData) {
    try {
        const response = await fetch('/api/location', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                trackingId,
                location: locationData
            })
        });
        
        if (!response.ok) {
            console.error('Failed to send location to server');
        }
    } catch (error) {
        console.error('Error sending location to server:', error);
    }
}
