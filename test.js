// Simple test suite for EchoSearch

console.log('🧪 EchoSearch Testing Suite\n');

// Test 1: Domain Detection
console.log('Test 1: Domain Detection');
function isDomain(input) {
    const domainRegex = /^([a-z0-9](-[a-z0-9])*\.)+[a-z]{2,}(:\d+)?(\/.*)?$/i;
    return domainRegex.test(input);
}

const domainTests = [
    { input: 'google.com', expected: true },
    { input: 'github.com', expected: true },
    { input: 'reddit.com/r/programming', expected: true },
    { input: 'localhost:3000', expected: true },
    { input: 'python tutorial', expected: false },
    { input: 'search for cats', expected: false }
];

domainTests.forEach(test => {
    const result = isDomain(test.input);
    const status = result === test.expected ? '✅' : '❌';
    console.log(`  ${status} "${test.input}" → ${result}`);
});

// Test 2: URL Construction
console.log('\nTest 2: URL Construction');
function buildUrl(domain) {
    let url = domain;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
    }
    return url;
}

const urlTests = [
    { input: 'google.com', expected: 'https://google.com' },
    { input: 'https://github.com', expected: 'https://github.com' },
    { input: 'http://example.com', expected: 'http://example.com' }
];

urlTests.forEach(test => {
    const result = buildUrl(test.input);
    const status = result === test.expected ? '✅' : '❌';
    console.log(`  ${status} "${test.input}" → "${result}"`);
});

// Test 3: File Existence Check
console.log('\nTest 3: File Existence Check');
const fs = require('fs');
const path = require('path');

const files = [
    'index.html',
    'styles.css',
    'script.js',
    'README.md'
];

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    const exists = fs.existsSync(filePath);
    const status = exists ? '✅' : '❌';
    console.log(`  ${status} ${file}`);
});

// Test 4: HTML Validation
console.log('\nTest 4: HTML Structure Check');
const indexPath = path.join(__dirname, 'index.html');
const htmlContent = fs.readFileSync(indexPath, 'utf8');

const checks = [
    { name: 'DOCTYPE declaration', pattern: /<!DOCTYPE html>/i },
    { name: 'Search form element', pattern: /id="searchForm"/ },
    { name: 'Search input element', pattern: /id="searchInput"/ },
    { name: 'Results container', pattern: /id="resultsContainer"/ },
    { name: 'Theme toggle button', pattern: /id="themeToggle"/ },
    { name: 'CSS link', pattern: /href="styles.css"/ },
    { name: 'Script link', pattern: /src="script.js"/ }
];

checks.forEach(check => {
    const found = check.pattern.test(htmlContent);
    const status = found ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
});

// Test 5: CSS Validation
console.log('\nTest 5: CSS Custom Properties Check');
const cssPath = path.join(__dirname, 'styles.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');

const cssChecks = [
    { name: 'Primary color variable', pattern: /--primary:/ },
    { name: 'Background variable', pattern: /--bg:/ },
    { name: 'Text color variable', pattern: /--text:/ },
    { name: 'Dark mode class', pattern: /\.dark-mode/ },
    { name: 'Theme toggle styling', pattern: /\.theme-toggle/ },
    { name: 'Search form styling', pattern: /\.search-form/ }
];

cssChecks.forEach(check => {
    const found = check.pattern.test(cssContent);
    const status = found ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
});

// Test 6: JavaScript Validation
console.log('\nTest 6: JavaScript Functions Check');
const scriptPath = path.join(__dirname, 'script.js');
const scriptContent = fs.readFileSync(scriptPath, 'utf8');

const jsChecks = [
    { name: 'isDomain function', pattern: /function isDomain/ },
    { name: 'navigateToDomain function', pattern: /function navigateToDomain/ },
    { name: 'fetchSearchResults function', pattern: /function fetchSearchResults/ },
    { name: 'displayResults function', pattern: /function displayResults/ },
    { name: 'Theme toggle event listener', pattern: /themeToggle\.addEventListener/ },
    { name: 'Search form submission', pattern: /searchForm\.addEventListener/ },
    { name: 'Back button functionality', pattern: /backButton\.addEventListener/ }
];

jsChecks.forEach(check => {
    const found = check.pattern.test(scriptContent);
    const status = found ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
});

// Test 7: README Check
console.log('\nTest 7: README Content Check');
const readmePath = path.join(__dirname, 'README.md');
const readmeContent = fs.readFileSync(readmePath, 'utf8');

const readmeChecks = [
    { name: 'Project title', pattern: /EchoSearch/ },
    { name: 'Features section', pattern: /## Features/ },
    { name: 'Quick Start section', pattern: /## Quick Start/ },
    { name: 'GitHub repository link', pattern: /github\.com\/Nklbmdq\/echosearch/ },
    { name: 'Live demo link', pattern: /nklbmdq\.github\.io\/echosearch/ }
];

readmeChecks.forEach(check => {
    const found = check.pattern.test(readmeContent);
    const status = found ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
});

// Summary
console.log('\n' + '='.repeat(50));
console.log('✨ Testing Complete!');
console.log('='.repeat(50));
console.log('\n📝 Next Steps:');
console.log('1. Install Git: https://git-scm.com/download/win');
console.log('2. Run: npm install -g http-server');
console.log('3. Run: http-server');
console.log('4. Open: http://localhost:8080');
console.log('\nOr simply open index.html in your browser!\n');
