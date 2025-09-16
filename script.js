// College data with rank ranges
const collegesData = [
    {
        name: "Indian Institute of Technology Bombay",
        location: "Mumbai, Maharashtra",
        state: "maharashtra",
        minRank: 1,
        maxRank: 2000
    },
    {
        name: "College of Engineering, Pune",
        location: "Pune, Maharashtra",
        state: "maharashtra",
        minRank: 5000,
        maxRank: 15000
    },
    {
        name: "VJTI Mumbai",
        location: "Mumbai, Maharashtra",
        state: "maharashtra",
        minRank: 3000,
        maxRank: 10000
    },
    {
        name: "Indian Institute of Technology Delhi",
        location: "New Delhi",
        state: "delhi",
        minRank: 1,
        maxRank: 2500
    },
    {
        name: "Delhi Technological University",
        location: "New Delhi",
        state: "delhi",
        minRank: 8000,
        maxRank: 20000
    },
    {
        name: "Indian Institute of Technology Madras",
        location: "Chennai, Tamil Nadu",
        state: "tamilnadu",
        minRank: 1,
        maxRank: 3000
    },
    {
        name: "Anna University",
        location: "Chennai, Tamil Nadu",
        state: "tamilnadu",
        minRank: 10000,
        maxRank: 30000
    },
    {
        name: "Indian Institute of Science Bangalore",
        location: "Bangalore, Karnataka",
        state: "karnataka",
        minRank: 1,
        maxRank: 1000
    },
    {
        name: "RV College of Engineering",
        location: "Bangalore, Karnataka",
        state: "karnataka",
        minRank: 5000,
        maxRank: 20000
    },
    {
        name: "Indian Institute of Technology Kharagpur",
        location: "Kharagpur, West Bengal",
        state: "westbengal",
        minRank: 1,
        maxRank: 3500
    },
    {
        name: "Jadavpur University",
        location: "Kolkata, West Bengal",
        state: "westbengal",
        minRank: 4000,
        maxRank: 15000
    },
    {
        name: "Indian Institute of Technology Gandhinagar",
        location: "Gandhinagar, Gujarat",
        state: "gujarat",
        minRank: 2000,
        maxRank: 8000
    },
    {
        name: "LD College of Engineering",
        location: "Ahmedabad, Gujarat",
        state: "gujarat",
        minRank: 10000,
        maxRank: 30000
    },
    {
        name: "Indian Institute of Technology Jodhpur",
        location: "Jodhpur, Rajasthan",
        state: "rajasthan",
        minRank: 3000,
        maxRank: 12000
    },
    {
        name: "MNIT Jaipur",
        location: "Jaipur, Rajasthan",
        state: "rajasthan",
        minRank: 8000,
        maxRank: 25000
    },
    {
        name: "Indian Institute of Technology Hyderabad",
        location: "Hyderabad, Andhra Pradesh",
        state: "andhrapradesh",
        minRank: 1500,
        maxRank: 6000
    },
    {
        name: "NIT Calicut",
        location: "Calicut, Kerala",
        state: "kerala",
        minRank: 5000,
        maxRank: 18000
    },
    {
        name: "Indian Institute of Technology Kanpur",
        location: "Kanpur, Uttar Pradesh",
        state: "uttarpradesh",
        minRank: 1000,
        maxRank: 4000
    }
];

document.addEventListener('DOMContentLoaded', function() {
    const jeeRankInput = document.getElementById('jeeRank');
    const stateSelect = document.getElementById('stateSelect');
    const findButton = document.getElementById('findColleges');
    const collegeList = document.getElementById('collegeList');

    findButton.addEventListener('click', findColleges);

    function findColleges() {
        const rank = parseInt(jeeRankInput.value);
        const selectedState = stateSelect.value;
        
        if (isNaN(rank) || rank <= 0) {
            alert('Please enter a valid JEE rank');
            return;
        }

        const filteredColleges = collegesData.filter(college => {
            const rankMatch = rank >= college.minRank && rank <= college.maxRank;
            const stateMatch = selectedState === 'all' || college.state === selectedState;
            return rankMatch && stateMatch;
        });

        displayColleges(filteredColleges);
    }

    function displayColleges(colleges) {
        collegeList.innerHTML = '';

        if (colleges.length === 0) {
            collegeList.innerHTML = '<div class="no-results">No colleges found matching your criteria. Try adjusting your rank or state selection.</div>';
            return;
        }

        colleges.forEach(college => {
            const collegeCard = document.createElement('div');
            collegeCard.className = 'college-card';
            
            collegeCard.innerHTML = `
                <h3 class="college-name">${college.name}</h3>
                <p class="college-location">${college.location}</p>
                <p class="college-rank">Rank Range: ${college.minRank.toLocaleString()} - ${college.maxRank.toLocaleString()}</p>
            `;
            
            collegeList.appendChild(collegeCard);
        });
    }

    // Initialize with some results
    displayColleges(collegesData.slice(0, 6));
});
