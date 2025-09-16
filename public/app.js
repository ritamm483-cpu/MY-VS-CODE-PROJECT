const API = ''; // leave empty to use same origin or set to 'http://localhost:5000'

// Helpers
function qs(sel) { return document.querySelector(sel) }
function qsa(sel) { return Array.from(document.querySelectorAll(sel)) }

// Show notification
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
  
  if (type === 'success') {
    notification.classList.add('bg-green-500', 'text-white');
  } else {
    notification.classList.add('bg-red-500', 'text-white');
  }
  
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.classList.remove('translate-x-full');
  }, 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.add('translate-x-full');
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Show loading state
function showLoading(element) {
  element.classList.add('loading');
  const originalText = element.textContent;
  element.textContent = 'Loading...';
  return originalText;
}

// Hide loading state
function hideLoading(element, originalText) {
  element.classList.remove('loading');
  element.textContent = originalText;
}

// Load abilities for dropdown
async function loadAbilities() {
  try {
    const res = await fetch((API || '') + '/api/abilities');
    const abilities = await res.json();
    const select = qs('#ability-select');
    select.innerHTML = '<option value="">-- Select Skill --</option>';
    abilities.forEach(ability => {
      const option = document.createElement('option');
      option.value = ability;
      option.textContent = ability;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading abilities:', error);
  }
}

// Forms
qs('#mentor-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = showLoading(submitBtn);
  
  try {
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (data.abilities) data.abilities = data.abilities.split(',').map(s => s.trim());
    
    const res = await fetch((API || '') + '/api/register/mentor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    const json = await res.json();
    
    if (json.success) {
      showNotification('🎉 Mentor registered successfully!', 'success');
      e.target.reset();
      loadAbilities();
    } else {
      showNotification('❌ Registration failed. Please try again.', 'error');
    }
  } catch (error) {
    showNotification('❌ Network error. Please check your connection.', 'error');
  } finally {
    hideLoading(submitBtn, originalText);
  }
});

qs('#student-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalText = showLoading(submitBtn);
  
  try {
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (data.abilities) data.abilities = data.abilities.split(',').map(s => s.trim());
    
    const res = await fetch((API || '') + '/api/register/student', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    const json = await res.json();
    
    if (json.success) {
      showNotification('🎉 Student registered successfully!', 'success');
      e.target.reset();
    } else {
      showNotification('❌ Registration failed. Please try again.', 'error');
    }
  } catch (error) {
    showNotification('❌ Network error. Please check your connection.', 'error');
  } finally {
    hideLoading(submitBtn, originalText);
  }
});

// Load mentors
async function loadMentors(qParams = {}) {
  const container = qs('#mentor-list');
  container.innerHTML = '<div class="col-span-full text-center py-8"><div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div><p class="mt-2 text-slate-600">Loading mentors...</p></div>';
  
  try {
    const qsArr = Object.entries(qParams).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
    const url = (API || '') + '/api/mentors' + (qsArr ? '?' + qsArr : '');
    const res = await fetch(url);
    const mentors = await res.json();
    
    container.innerHTML = '';
    
    if (mentors.length === 0) {
      container.innerHTML = '<div class="col-span-full text-center py-8"><p class="text-slate-600">No mentors found matching your criteria.</p></div>';
      return;
    }
    
    mentors.forEach(m => {
      const div = document.createElement('div');
      div.className = 'mentor-card';
      div.innerHTML = `
        <div class="flex items-center mb-4">
          <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
            <span class="text-xl">👨‍🏫</span>
          </div>
          <div>
            <h3>${m.name}</h3>
            <p class="text-sm text-slate-500">${m.role || 'Mentor'} • ${m.city || 'Location not specified'}</p>
          </div>
        </div>
        <div class="space-y-2 mb-4">
          <p><span class="font-medium">Experience:</span> ${m.experience || 'Not specified'}</p>
          <p><span class="font-medium">Skills:</span> ${(m.abilities || []).join(', ') || 'Not specified'}</p>
        </div>
        <div class="flex flex-col sm:flex-row gap-2">
          <button data-id="${m._id}" class="view-profile">View Profile</button>
          <button data-id="${m._id}" class="send-request">Send Request</button>
        </div>
      `;
      container.appendChild(div);
    });
  } catch (error) {
    container.innerHTML = '<div class="col-span-full text-center py-8"><p class="text-red-600">Error loading mentors. Please try again.</p></div>';
    console.error('Error loading mentors:', error);
  }
}

// Search functionality
qs('#search-btn').addEventListener('click', () => {
  const ability = qs('#ability-select').value;
  const city = qs('#city-filter').value;
  const q = qs('#search-q').value;
  const params = {};
  if (ability) params.ability = ability;
  if (city) params.city = city;
  if (q) params.q = q;
  loadMentors(params);
});

// Enter key search
qs('#search-q').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    qs('#search-btn').click();
  }
});

// Handle click events for dynamic buttons
qs('#mentor-list').addEventListener('click', async (e) => {
  if (e.target.classList.contains('view-profile')) {
    const id = e.target.dataset.id;
    const button = e.target;
    const originalText = showLoading(button);
    
    try {
      const res = await fetch((API || '') + '/api/mentors/' + id);
      const m = await res.json();
      
      qs('#profile-body').innerHTML = `
        <div class="flex items-center mb-6">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
            <span class="text-2xl">👨‍🏫</span>
          </div>
          <div>
            <h2>${m.name}</h2>
            <p class="text-slate-600">${m.role || 'Mentor'} • ${m.city || 'Location not specified'}</p>
          </div>
        </div>
        <div class="space-y-4">
          <div>
            <h4 class="font-semibold text-slate-900 mb-2">Experience</h4>
            <p class="text-slate-600">${m.experience || 'Not specified'}</p>
          </div>
          <div>
            <h4 class="font-semibold text-slate-900 mb-2">Skills & Abilities</h4>
            <div class="flex flex-wrap gap-2">
              ${(m.abilities || []).map(ability => `<span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">${ability}</span>`).join('')}
            </div>
          </div>
          <div>
            <h4 class="font-semibold text-slate-900 mb-2">About</h4>
            <p class="text-slate-600">${m.bio || 'No bio available'}</p>
          </div>
          <div>
            <h4 class="font-semibold text-slate-900 mb-2">Contact</h4>
            <p class="text-slate-600">${m.contact || 'Contact information not available'}</p>
          </div>
        </div>
      `;
      qs('#profile-modal').classList.remove('hidden');
    } catch (error) {
      showNotification('❌ Error loading profile. Please try again.', 'error');
    } finally {
      hideLoading(button, originalText);
    }
  }
  
  if (e.target.classList.contains('send-request')) {
    const mentorId = e.target.dataset.id;
    const studentId = prompt('Enter your student ID (from registration response):');
    if (!studentId) {
      showNotification('❌ Student ID required to send request', 'error');
      return;
    }
    
    const message = prompt('Message to mentor (optional):');
    const button = e.target;
    const originalText = showLoading(button);
    
    try {
      const res = await fetch((API || '') + '/api/mentors/' + mentorId + '/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, message })
      });
      
      const json = await res.json();
      
      if (json.success) {
        showNotification('✅ Request sent successfully!', 'success');
      } else {
        showNotification('❌ Failed to send request. Please try again.', 'error');
      }
    } catch (error) {
      showNotification('❌ Network error. Please check your connection.', 'error');
    } finally {
      hideLoading(button, originalText);
    }
  }
});

// Modal close functionality
qs('#modal-close').addEventListener('click', () => {
  qs('#profile-modal').classList.add('hidden');
});

// Close modal on outside click
qs('#profile-modal').addEventListener('click', (e) => {
  if (e.target === qs('#profile-modal')) {
    qs('#profile-modal').classList.add('hidden');
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadAbilities();
  loadMentors();
  
  // Check if user came from get-started.html or student-dashboard.html
  const referrer = document.referrer;
  if (referrer.includes('get-started.html') || referrer.includes('student-dashboard.html')) {
    // Scroll to the registration section after a short delay
    setTimeout(() => {
      const registerSection = document.getElementById('register');
      if (registerSection) {
        registerSection.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
        
        // Add a subtle highlight effect
        registerSection.style.transition = 'box-shadow 0.3s ease';
        registerSection.style.boxShadow = '0 0 20px rgba(59, 130, 246, 0.3)';
        
        // Remove highlight after 3 seconds
        setTimeout(() => {
          registerSection.style.boxShadow = '';
        }, 3000);
      }
    }, 500);
  }
});