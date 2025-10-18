// Tab switching
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    
    // Activate button
    event.target.classList.add('active');
}

// Generate unique tracking link
function generateLink() {
    const linkName = document.getElementById('link-name').value || 'Anonymous';
    const customMessage = document.getElementById('custom-message').value;
    
    // Generate unique ID
    const trackingId = generateId();
    
    // Store link info in localStorage
    const linkInfo = {
        id: trackingId,
        name: linkName,
        message: customMessage,
        created: new Date().toISOString(),
        location: null
    };
    
    saveLink(linkInfo);
    
    // Generate tracking URL
    const baseUrl = window.location.origin + window.location.pathname.replace('index.html', '');
    const trackingUrl = `${baseUrl}track.html?id=${trackingId}`;
    
    // Display the link
    document.getElementById('tracking-url').value = trackingUrl;
    document.getElementById('generated-link').style.display = 'block';
}

// Generate random ID
function generateId() {
    return 'track_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Copy link to clipboard
function copyLink() {
    const input = document.getElementById('tracking-url');
    input.select();
    document.execCommand('copy');
    
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Copied!';
    btn.style.background = '#4caf50';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 2000);
}

// Save link to localStorage
function saveLink(linkInfo) {
    let links = JSON.parse(localStorage.getItem('trackingLinks') || '[]');
    links.push(linkInfo);
    localStorage.setItem('trackingLinks', JSON.stringify(links));
}

// Load and display all tracked locations
function loadLocations() {
    const links = JSON.parse(localStorage.getItem('trackingLinks') || '[]');
    const listContainer = document.getElementById('locations-list');
    
    if (links.length === 0) {
        listContainer.innerHTML = '<p class="loading">No tracking links created yet.</p>';
        return;
    }
    
    // Filter links with locations
    const trackedLinks = links.filter(link => link.location);
    
    if (trackedLinks.length === 0) {
        listContainer.innerHTML = '<p class="loading">No locations captured yet. Share your tracking links!</p>';
        return;
    }
    
    // Sort by timestamp (newest first)
    trackedLinks.sort((a, b) => new Date(b.location.timestamp) - new Date(a.location.timestamp));
    
    listContainer.innerHTML = trackedLinks.map(link => {
        const loc = link.location;
        const date = new Date(loc.timestamp);
        const mapUrl = `https://www.google.com/maps?q=${loc.latitude},${loc.longitude}`;
        
        return `
            <div class="location-item">
                <h3>${escapeHtml(link.name)}</h3>
                <p><strong>Accuracy:</strong> ±${loc.accuracy.toFixed(2)} meters</p>
                <div class="coordinates">
                    <p><strong>Latitude:</strong> ${loc.latitude}</p>
                    <p><strong>Longitude:</strong> ${loc.longitude}</p>
                    ${loc.altitude !== null ? `<p><strong>Altitude:</strong> ${loc.altitude}m</p>` : ''}
                </div>
                <p class="timestamp">📅 ${date.toLocaleString()}</p>
                <a href="${mapUrl}" target="_blank" class="map-link">🗺️ View on Google Maps</a>
            </div>
        `;
    }).join('');
}

// Update location for a tracking link
function updateLocation(trackingId, locationData) {
    let links = JSON.parse(localStorage.getItem('trackingLinks') || '[]');
    const linkIndex = links.findIndex(link => link.id === trackingId);
    
    if (linkIndex !== -1) {
        links[linkIndex].location = locationData;
        localStorage.setItem('trackingLinks', JSON.stringify(links));
        return true;
    }
    return false;
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Export function for track.js to use
window.updateLocation = updateLocation;
