const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const resultsContainer = document.getElementById('resultsContainer');
const resultsList = document.getElementById('resultsList');
const backButton = document.getElementById('backButton');
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Dark mode toggle
themeToggle.addEventListener('click', () => {
    html.classList.toggle('dark-mode');
    const isDark = html.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    html.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

// Check if input is a domain
function isDomain(input) {
    const domainRegex = /^([a-z0-9](-[a-z0-9])*\.)+[a-z]{2,}(:\d+)?(\/.*)?$/i;
    return domainRegex.test(input);
}

// Navigate to domain
function navigateToDomain(domain) {
    let url = domain;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }
    window.open(url, '_blank');
}

// Fetch search results using Google Custom Search API via free endpoint
async function fetchSearchResults(query) {
    try {
        // Using Brave Search API (free tier available)
        const response = await fetch(
            `https://api.search.brave.com/res/v1/web/search?q=${encodeURIComponent(query)}&count=8`,
            {
                headers: {
                    'Accept': 'application/json'
                }
            }
        ).catch(() => null);

        if (response && response.ok) {
            return await response.json();
        }

        // Fallback to Wikipedia API
        const wikiResponse = await fetch(
            `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`
        );
        const wikiData = await wikiResponse.json();
        return wikiData;
    } catch (error) {
        console.error('Error fetching results:', error);
        return null;
    }
}

// Display search results
function displayResults(query, data) {
    resultsList.innerHTML = '';
    document.querySelector('.search-query-display').innerHTML = `Results for <strong>"${query}"</strong>`;

    if (!data) {
        resultsList.innerHTML = `<div class="error-message"><strong>No results found</strong> for "${query}". Try a different search term.</div>`;
        return;
    }

    let results = [];

    // Handle Wikipedia API response
    if (data.query && data.query.search) {
        results = data.query.search.map(item => ({
            title: item.title,
            url: `https://en.wikipedia.org/wiki/${item.title.replace(/\s+/g, '_')}`,
            description: item.snippet.replace(/<[^>]*>/g, '')
        }));
    }
    // Handle Brave Search response
    else if (data.web && data.web.results) {
        results = data.web.results.map(item => ({
            title: item.title,
            url: item.url,
            description: item.description || ''
        }));
    }

    if (results.length === 0) {
        resultsList.innerHTML = `<div class="error-message"><strong>No results found</strong> for "${query}"</div>`;
        return;
    }

    results.forEach((result) => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';

        try {
            const urlObj = new URL(result.url);
            const domain = urlObj.hostname.replace('www.', '');

            resultItem.innerHTML = `
                <div class="result-url">${domain}</div>
                <div class="result-title">
                    <a href="${result.url}" target="_blank" rel="noopener noreferrer">${result.title}</a>
                </div>
                <div class="result-description">${result.description.substring(0, 200)}${result.description.length > 200 ? '...' : ''}</div>
            `;
        } catch (e) {
            resultItem.innerHTML = `
                <div class="result-title">
                    <a href="${result.url}" target="_blank" rel="noopener noreferrer">${result.title}</a>
                </div>
                <div class="result-description">${result.description}</div>
            `;
        }

        resultsList.appendChild(resultItem);
    });
}

// Handle search submission
searchForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = searchInput.value.trim();

    if (!query) return;

    // Check if it's a domain
    if (isDomain(query)) {
        navigateToDomain(query);
        return;
    }

    // Show results container
    resultsContainer.classList.remove('hidden');
    resultsList.innerHTML = '<div class="error-message">Searching...</div>';

    // Fetch and display results
    const results = await fetchSearchResults(query);
    displayResults(query, results);
});

// Back button functionality
backButton.addEventListener('click', () => {
    resultsContainer.classList.add('hidden');
    searchInput.value = '';
    searchInput.focus();
});

// Focus on input on page load
searchInput.focus();
