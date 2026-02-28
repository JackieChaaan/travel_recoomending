// Navigation Control
const links = {
    home: document.getElementById('linkHome'),
    about: document.getElementById('linkAbout'),
    contact: document.getElementById('linkContact')
};

const panels = {
    home: document.getElementById('home-section'),
    about: document.getElementById('about-section'),
    contact: document.getElementById('contact-section')
};

function showPanel(panelName) {
    Object.values(panels).forEach(panel => panel.classList.remove('active'));
    panels[panelName].classList.add('active');
}

links.home.addEventListener('click', () => showPanel('home'));
links.about.addEventListener('click', () => showPanel('about'));
links.contact.addEventListener('click', () => showPanel('contact'));

// Search Functionality - Task 7 & 8
const btnSearch = document.getElementById('btnSearch');
const btnClear = document.getElementById('btnClear');

function searchCondition() {
    const input = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultDiv = document.getElementById('results-container');
    resultDiv.innerHTML = ''; 

    // Return to home panel if searching from another view
    showPanel('home');

    fetch('travel_recommendation_api.json')
        .then(response => response.json())
        .then(data => {
            if (input === 'beach' || input === 'beaches') {
                display(data.beaches);
            } else if (input === 'temple' || input === 'temples') {
                display(data.temples);
            } else if (input === 'country' || input === 'japan' || input === 'brazil' || input === 'australia') {
                data.countries.forEach(country => {
                    if (input.includes('country') || country.name.toLowerCase().includes(input)) {
                        display(country.cities);
                    }
                });
            } else {
                resultDiv.innerHTML = '<p style="color:white; font-weight:bold;">No matches found. Try searching "beach", "temples", or "Japan".</p>';
            }
        });
}

function display(items) {
    const resultDiv = document.getElementById('results-container');
    items.forEach(item => {
        resultDiv.innerHTML += `
            <div class="result-card">
                <img src="${item.imageUrl}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <button style="margin:20px; padding:10px; background:#2d8a7e; color:white; border:none; border-radius:5px; cursor:pointer;">Visit</button>
            </div>`;
    });
}

btnClear.addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('results-container').innerHTML = '';
});

// User Friendly Alerts
document.getElementById('bookNowBtn').addEventListener('click', () => alert("Our booking portal is opening soon!"));
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    document.getElementById('contactForm').reset();
});

btnSearch.addEventListener('click', searchCondition);