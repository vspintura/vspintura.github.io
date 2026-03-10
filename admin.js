// admin.js

// Login form handler
const loginHandler = (event) => {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;

    if (username === 'VS_Pintura@23' && password === 'admin123') {
        console.log('Login successful!');
        // Implement further logic for successful login
    } else {
        console.log('Login failed!');
        // Implement error handling for failed login
    }
};

// Section switching
const switchSection = (section) => {
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.style.display = 'none');
    document.getElementById(section).style.display = 'block';
};

// Contact info form handler
const contactFormHandler = (event) => {
    event.preventDefault();
    const contactInfo = {
        name: event.target.name.value,
        email: event.target.email.value,
        message: event.target.message.value
    };
    console.log('Contact Info Submitted: ', contactInfo);
    // Implement logic to send contact info
};

// Gallery management
const addImageToGallery = (image) => {
    const gallery = document.getElementById('gallery');
    const img = document.createElement('img');
    img.src = URL.createObjectURL(image);
    gallery.appendChild(img);
};

// Budget requests table
const budgetTable = [
    { requestor: 'Dept A', amount: 1000, status: 'Pending' },
    { requestor: 'Dept B', amount: 1500, status: 'Approved' }
];

const renderBudgetRequests = () => {
    const table = document.getElementById('budget-requests');
    budgetTable.forEach(req => {
        const row = table.insertRow();
        row.insertCell(0).innerText = req.requestor;
        row.insertCell(1).innerText = req.amount;
        row.insertCell(2).innerText = req.status;
    });
};

// Visitor analytics
const visitorData = {
    totalVisits: 500,
    uniqueVisitors: 300
};

const renderVisitorAnalytics = () => {
    console.log('Total Visits: ', visitorData.totalVisits);
    console.log('Unique Visitors: ', visitorData.uniqueVisitors);
};

// Credentials management
const manageCredentials = (newCredentials) => {
    // Logic to update credentials
    console.log('Credentials updated: ', newCredentials);
};

// Event listeners
document.getElementById('loginForm').addEventListener('submit', loginHandler);
