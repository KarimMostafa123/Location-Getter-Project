// Admin Dashboard JavaScript with Server Backend

// API Base URL
const API_URL = window.location.origin;

// Tab switching
function showTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');
}

// Generate tracking link
async function generateLink() {
    const linkName = document.getElementById('link-name').value || 'Anonymous';
    const customMessage = document.getElementById('custom-message').value;
    
    try {
        const response = await fetch(`${API_URL}/api/links`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: linkName,
                message: customMessage
            })
        });
        
        const result = await response.json();
        
        if (result.success) {
            const trackingUrl = `${API_URL}/track.html?id=${result.trackingId}`;
            document.getElementById('tracking-url').value = trackingUrl;
            document.getElementById('generated-link').style.display = 'block';
        }
    } catch (error) {
        alert('Error generating link: ' + error.message);
    }
}

// Copy link to clipboard
function copyLink() {
    const input = document.getElementById('tracking-url');
    input.select();
    input.setSelectionRange(0, 99999); // For mobile devices
    
    // Modern clipboard API
    navigator.clipboard.writeText(input.value).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.background = '#4caf50';
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
        }, 2000);
    }).catch(() => {
        // Fallback for older browsers
        document.execCommand('copy');
        alert('Link copied to clipboard!');
    });
}

// Load and display all tracked locations
async function loadLocations() {
    const listContainer = document.getElementById('locations-list');
    listContainer.innerHTML = '<p class="loading">Loading...</p>';
    
    try {
        const response = await fetch(`${API_URL}/api/links`);
        const links = await response.json();
        
        if (links.length === 0) {
            listContainer.innerHTML = '<p class="loading">No tracking links created yet.</p>';
            return;
        }
        
        const trackedLinks = links.filter(link => link.location);
        
        if (trackedLinks.length === 0) {
            listContainer.innerHTML = '<p class="loading">No locations captured yet. Share your tracking links!</p>';
            return;
        }
        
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
                    <button class="btn-delete" onclick="deleteLink('${link.id}')">Delete</button>
                </div>
            `;
        }).join('');
    } catch (error) {
        listContainer.innerHTML = '<p class="loading error">Error loading locations: ' + error.message + '</p>';
    }
}

// Delete a tracking link
async function deleteLink(linkId) {
    if (!confirm('Are you sure you want to delete this link?')) {
        return;
    }
    
    try {
        await fetch(`${API_URL}/api/links/${linkId}`, {
            method: 'DELETE'
        });
        loadLocations();
    } catch (error) {
        alert('Error deleting link: ' + error.message);
    }
}

// Escape HTML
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
