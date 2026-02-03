// Main JavaScript for SportsInfo.com

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHeader();
    initSports();
    initSearch();
    initMobileMenu();
    initModals();
    initForms();
    initAnimations();
    
    // Set active menu item based on current page
    setActiveMenuItem();
});

// Initialize header components
function initHeader() {
    // Populate sports dropdown
    const sportsDropdown = document.getElementById('sportsDropdown');
    if (sportsDropdown) {
        // Clear any existing content
        sportsDropdown.innerHTML = '';
        
        // Add "All Sports" option at the top
        const allSportsLink = document.createElement('a');
        allSportsLink.href = 'all-sports.html';
        allSportsLink.innerHTML = '<i class="fas fa-list"></i> All Sports';
        sportsDropdown.appendChild(allSportsLink);
        
        // Add separator
        const separator = document.createElement('div');
        separator.style.height = '1px';
        separator.style.background = 'rgba(255,255,255,0.1)';
        separator.style.margin = '5px 0';
        sportsDropdown.appendChild(separator);
        
        // Add individual sports
        sportsData.forEach(sport => {
            const link = document.createElement('a');
            link.href = `${sport.id}.html`;
            link.innerHTML = `<i class="fas fa-${sport.icon}"></i> ${sport.name}`;
            sportsDropdown.appendChild(link);
        });
        
        // Add "View All" at the bottom
        const viewAllSeparator = document.createElement('div');
        viewAllSeparator.style.height = '1px';
        viewAllSeparator.style.background = 'rgba(255,255,255,0.1)';
        viewAllSeparator.style.margin = '5px 0';
        sportsDropdown.appendChild(viewAllSeparator);
        
        const viewAllLink = document.createElement('a');
        viewAllLink.href = 'all-sports.html';
        viewAllLink.innerHTML = '<i class="fas fa-arrow-right"></i> View All Sports';
        viewAllLink.style.fontWeight = 'bold';
        viewAllLink.style.color = 'var(--secondary)';
        sportsDropdown.appendChild(viewAllLink);
    }
    
    // Fix dropdown positioning for mobile
    fixDropdownPositioning();
}

// Fix dropdown positioning
function fixDropdownPositioning() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const dropdownContent = dropdown.querySelector('.dropdown-content');
        
        if (dropdownContent) {
            // Check if dropdown goes off screen on the right
            dropdown.addEventListener('mouseenter', function() {
                if (window.innerWidth > 992) {
                    const rect = dropdownContent.getBoundingClientRect();
                    const windowWidth = window.innerWidth;
                    
                    // If dropdown goes off screen on right, position it to the left
                    if (rect.right > windowWidth) {
                        dropdownContent.style.left = 'auto';
                        dropdownContent.style.right = '0';
                    } else {
                        dropdownContent.style.left = '0';
                        dropdownContent.style.right = 'auto';
                    }
                }
            });
            
            // Mobile touch handling
            if (window.innerWidth <= 992) {
                const dropdownLink = dropdown.querySelector('a');
                
                dropdownLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                    
                    // Close other open dropdowns
                    dropdowns.forEach(otherDropdown => {
                        if (otherDropdown !== dropdown && otherDropdown.classList.contains('active')) {
                            otherDropdown.classList.remove('active');
                        }
                    });
                });
            }
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown') && window.innerWidth > 992) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
}

// Initialize sports grid on home page (only first 6)
function initSports() {
    const featuredSportsGrid = document.getElementById('featuredSportsGrid');
    if (featuredSportsGrid) {
        // Clear any existing content first
        featuredSportsGrid.innerHTML = '';
        
        const firstSixSports = sportsData.slice(0, 6);
        firstSixSports.forEach((sport, index) => {
            const sportCard = document.createElement('div');
            sportCard.className = 'card sport-card';
            sportCard.style.setProperty('--i', index);
            sportCard.innerHTML = `
                <div class="sport-card-img">
                    <img src="${sport.image}" alt="${sport.name}" loading="lazy">
                </div>
                <div class="sport-card-content">
                    <h3>${sport.name}</h3>
                    <p>${sport.description}</p>
                    <p><strong>Players:</strong> ${sport.players}</p>
                    <p><strong>Team Game:</strong> ${sport.teamGame ? 'Yes' : 'No'}</p>
                    <a href="${sport.id}.html" class="btn">Learn More</a>
                </div>
            `;
            featuredSportsGrid.appendChild(sportCard);
        });
    }
    
    // Initialize player cards on sport pages
    if (document.querySelector('.players-grid')) {
        const sportId = window.location.pathname.split('/').pop().replace('.html', '');
        const sport = sportsData.find(s => s.id === sportId);
        
        if (sport && sport.playersList) {
            const playersGrid = document.querySelector('.players-grid');
            sport.playersList.forEach((player, index) => {
                const playerCard = document.createElement('div');
                playerCard.className = 'card player-card';
                playerCard.style.setProperty('--i', index);
                playerCard.innerHTML = `
                    <div class="player-img">
                        <img src="${player.image}" alt="${player.name}" loading="lazy">
                    </div>
                    <h3>${player.name}</h3>
                    <p>${player.country}</p>
                    <p><em>${player.achievements.split(',')[0]}</em></p>
                `;
                
                playerCard.addEventListener('click', function() {
                    showPlayerModal(player);
                });
                
                playersGrid.appendChild(playerCard);
            });
        }
    }
}

// Initialize search functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const autocompleteResults = document.getElementById('autocompleteResults');
    
    if (!searchInput) return;
    
    // Search when button is clicked
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    // Search when Enter is pressed
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Show autocomplete suggestions
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        if (query.length < 2) {
            autocompleteResults.style.display = 'none';
            return;
        }
        
        // Filter sports data
        const results = [];
        
        // Search in sports
        sportsData.forEach(sport => {
            if (sport.name.toLowerCase().includes(query) || 
                sport.description.toLowerCase().includes(query) ||
                (sport.keywords && sport.keywords.some(kw => kw.toLowerCase().includes(query)))) {
                results.push({
                    type: 'sport',
                    name: sport.name,
                    link: `${sport.id}.html`,
                    icon: `fa-${sport.icon}`
                });
            }
        });
        
        // Search in players
        sportsData.forEach(sport => {
            if (sport.playersList) {
                sport.playersList.forEach(player => {
                    if (player.name.toLowerCase().includes(query) || 
                        player.country.toLowerCase().includes(query)) {
                        results.push({
                            type: 'player',
                            name: player.name,
                            link: `${sport.id}.html#players`,
                            icon: 'fa-user',
                            sport: sport.name
                        });
                    }
                });
            }
        });
        
        // Display results
        if (results.length > 0) {
            autocompleteResults.innerHTML = '';
            results.slice(0, 8).forEach(result => {
                const resultElement = document.createElement('div');
                resultElement.className = 'autocomplete-result';
                resultElement.innerHTML = `
                    <i class="fas ${result.icon}"></i>
                    <div>
                        <strong>${result.name}</strong>
                        ${result.sport ? `<small>(${result.sport})</small>` : ''}
                    </div>
                `;
                
                resultElement.addEventListener('click', function() {
                    window.location.href = result.link;
                });
                
                autocompleteResults.appendChild(resultElement);
            });
            
            autocompleteResults.style.display = 'block';
        } else {
            autocompleteResults.style.display = 'none';
        }
    });
    
    // Hide autocomplete when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-container')) {
            autocompleteResults.style.display = 'none';
        }
    });
    
    function performSearch() {
        const query = searchInput.value.trim();
        if (query) {
            // In a real application, this would redirect to search results page
            // For now, we'll just show an alert and clear the input
            alert(`Searching for: "${query}"\n\nIn a complete implementation, this would show search results.`);
            searchInput.value = '';
            autocompleteResults.style.display = 'none';
        }
    }
}

// Initialize mobile menu
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mainMenu = document.getElementById('mainMenu');
    
    if (!mobileMenuBtn || !mainMenu) return;
    
    mobileMenuBtn.addEventListener('click', function() {
        mainMenu.classList.toggle('active');
        this.innerHTML = mainMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
        
        // Toggle dropdowns when mobile menu is active
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('click', function(e) {
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    this.classList.toggle('active');
                }
            });
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('nav') && !event.target.closest('.mobile-menu-btn')) {
            mainMenu.classList.remove('active');
            if (mobileMenuBtn) {
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 992) {
                mainMenu.classList.remove('active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });
}

// Initialize modals
function initModals() {
    const playerModal = document.getElementById('playerModal');
    const closeModal = document.getElementById('closeModal');
    const modalContent = document.getElementById('modalContent');
    
    // Close modal when clicking the X
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            playerModal.style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === playerModal) {
            playerModal.style.display = 'none';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && playerModal.style.display === 'flex') {
            playerModal.style.display = 'none';
        }
    });
}

// Show player modal
function showPlayerModal(player) {
    const modalContent = document.getElementById('modalContent');
    const playerModal = document.getElementById('playerModal');
    
    modalContent.innerHTML = `
        <div class="modal-player-info">
            <div class="modal-player-img">
                <img src="${player.image}" alt="${player.name}">
            </div>
            <div class="modal-player-details">
                <h2>${player.name}</h2>
                <p><strong>Country:</strong> ${player.country}</p>
                <p><strong>Sport:</strong> ${player.sport}</p>
                <p><strong>Major Achievements:</strong> ${player.achievements}</p>
                <p>${player.description}</p>
            </div>
        </div>
        <div class="player-stats">
            <h3>Career Statistics</h3>
            <table>
                <tr>
                    <th>Category</th>
                    <th>Statistic</th>
                </tr>
                <tr>
                    <td>Career Span</td>
                    <td>${player.careerSpan || '2005-Present'}</td>
                </tr>
                <tr>
                    <td>Major Titles</td>
                    <td>${player.majorTitles || 'Multiple'}</td>
                </tr>
                <tr>
                    <td>World Ranking</td>
                    <td>${player.worldRanking || 'Top 10'}</td>
                </tr>
                <tr>
                    <td>Notable Records</td>
                    <td>${player.records || 'Multiple world records'}</td>
                </tr>
            </table>
        </div>
    `;
    
    playerModal.style.display = 'flex';
}

// Initialize forms
function initForms() {
    // Guestbook form
    const guestbookForm = document.getElementById('guestbookForm');
    if (guestbookForm) {
        // Set today's date as default
        const today = new Date().toISOString().split('T')[0];
        const visitDateInput = document.getElementById('visitDate');
        if (visitDateInput) {
            visitDateInput.value = today;
            visitDateInput.max = today; // Can't select future dates
        }
        
        guestbookForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const visitDate = document.getElementById('visitDate').value;
            const address = document.getElementById('address').value;
            const comments = document.getElementById('comments').value;
            const recommend = document.querySelector('input[name="recommend"]:checked');
            const rating = document.querySelector('input[name="rating"]:checked');
            
            // Validate
            if (!name || !email || !comments || !recommend || !rating) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // In a real implementation, this would be sent to a server
            // For now, we'll just show a success message
            alert('Thank you for signing our guestbook! Your feedback has been recorded.');
            guestbookForm.reset();
            if (visitDateInput) {
                visitDateInput.value = today;
            }
        });
    }
    
    // Ticket form
    const ticketForm = document.getElementById('ticketForm');
    if (ticketForm) {
        // Populate sport select
        const sportSelect = document.getElementById('sport');
        if (sportSelect) {
            sportsData.forEach(sport => {
                const option = document.createElement('option');
                option.value = sport.id;
                option.textContent = sport.name;
                sportSelect.appendChild(option);
            });
            
            // Update matches when sport changes
            sportSelect.addEventListener('change', function() {
                const matchSelect = document.getElementById('match');
                if (matchSelect) {
                    matchSelect.innerHTML = '<option value="">Select a Match/Event</option>';
                    
                    const sportId = this.value;
                    if (sportId) {
                        const sport = sportsData.find(s => s.id === sportId);
                        if (sport) {
                            // Add some sample matches
                            const matches = [
                                `${sport.name} Championship Final`,
                                `${sport.name} League Semifinal`,
                                `International ${sport.name} Cup`,
                                `${sport.name} Masters Tournament`,
                                `${sport.name} World Series`
                            ];
                            
                            matches.forEach(match => {
                                const option = document.createElement('option');
                                option.value = match;
                                option.textContent = match;
                                matchSelect.appendChild(option);
                            });
                        }
                    }
                }
            });
        }
        
        ticketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('ticketName').value;
            const email = document.getElementById('ticketEmail').value;
            const sport = document.getElementById('sport').value;
            const match = document.getElementById('match').value;
            const tickets = document.getElementById('tickets').value;
            const date = document.getElementById('matchDate').value;
            
            // Validate
            if (!name || !email || !sport || !match || !tickets || !date) {
                alert('Please fill in all required fields.');
                return;
            }
            
            if (parseInt(tickets) < 1 || parseInt(tickets) > 10) {
                alert('Please select between 1 and 10 tickets.');
                return;
            }
            
            // In a real implementation, this would be sent to a server
            // For now, we'll just show a success message
            alert(`Ticket booking request received!\n\nName: ${name}\nSport: ${sport}\nMatch: ${match}\nTickets: ${tickets}\nDate: ${date}\n\nA confirmation email has been sent to ${email}`);
            ticketForm.reset();
        });
    }
}

// Initialize animations
function initAnimations() {
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.98)';
        } else {
            header.style.padding = '20px 0';
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        }
    });

    // Animate Timeline Items on Scroll
        const timelineItems = document.querySelectorAll('.timeline-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(50px)';
            item.style.transition = 'all 0.6s ease';
            observer.observe(item);
        });
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.info-section, .sport-card, .news-card, .stat-card, .testimonial-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.animationPlayState = 'running';
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    // Initial check
    animateOnScroll();
}

// Set active menu item based on current page
function setActiveMenuItem() {
    const currentPage = window.location.pathname.split('/').pop();
    const menuLinks = document.querySelectorAll('nav a');
    
    menuLinks.forEach(link => {
        link.classList.remove('active');
        const linkPage = link.getAttribute('href');
        
        if (currentPage === linkPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
        
        // Handle sport pages
        if (currentPage && currentPage !== 'index.html' && 
            linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Highlight parent dropdown for sport pages
    if (currentPage && currentPage !== 'index.html' && 
        currentPage !== 'news.html' && 
        currentPage !== 'ticket.html' && 
        currentPage !== 'guestbook.html' && 
        currentPage !== 'about.html' && 
        currentPage !== 'contact.html' &&
        currentPage !== 'all-sports.html') {
        
        const sportsLink = document.querySelector('nav a[href="#"]');
        if (sportsLink) {
            sportsLink.classList.add('active');
        }
    }
}

// News filtering on news page
function filterNews(category) {
    const newsCards = document.querySelectorAll('.news-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-category') === category) {
            btn.classList.add('active');
        }
    });
    
    // Filter news cards
    newsCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s';
        } else {
            card.style.display = 'none';
        }
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});