// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate hamburger menu
        const spans = navToggle.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Premades Filtering System with Auto-Detection
const premadeSearch = document.getElementById('premadeSearch');
const premadesList = document.getElementById('premadesList');

if (premadeSearch && premadesList) {
    const premadeCards = premadesList.querySelectorAll('.premade-card-full');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Auto-sync category badges with data-category
    premadeCards.forEach(card => {
        const categoryAttr = card.getAttribute('data-category');
        const categoryBadge = card.querySelector('.category-badge');
        
        if (categoryAttr && categoryBadge) {
            // Auto-capitalize category name for display
            const categoryMap = {
                'bedwars': 'BedWars',
                'skywars': 'SkyWars',
                'duels': 'Duels',
                'other': 'Other Minigames'
            };
            
            categoryBadge.textContent = categoryMap[categoryAttr] || categoryAttr;
        }
        
        // Auto-sync price badge text with data-price
        const priceAttr = card.getAttribute('data-price');
        const priceBadge = card.querySelector('.price-badge');
        
        if (priceAttr && priceBadge) {
            priceBadge.textContent = priceAttr.charAt(0).toUpperCase() + priceAttr.slice(1);
            priceBadge.classList.add(priceAttr); // Add 'free' or 'premium' class
        }
    });
    
    // Search functionality with enhanced matching
    premadeSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        premadeCards.forEach(card => {
            const title = card.querySelector('.premade-title').textContent.toLowerCase();
            const description = card.querySelector('.premade-description').textContent.toLowerCase();
            const category = card.getAttribute('data-category').toLowerCase();
            const features = Array.from(card.querySelectorAll('.feature-item'))
                .map(f => f.textContent.toLowerCase()).join(' ');
            
            // Search in title, description, category, and features
            if (title.includes(searchTerm) || 
                description.includes(searchTerm) || 
                category.includes(searchTerm) ||
                features.includes(searchTerm)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            premadeCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const price = card.getAttribute('data-price');
                
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                } else if (filterValue === 'free' || filterValue === 'premium') {
                    if (price === filterValue) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                } else {
                    if (category === filterValue) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
            
            // Clear search when filtering
            if (premadeSearch) {
                premadeSearch.value = '';
            }
        });
    });
    
    // Show count of visible items
    const updateCount = () => {
        const visibleCards = premadesList.querySelectorAll('.premade-card-full:not(.hidden)');
        console.log(`Showing ${visibleCards.length} premade(s)`);
    };
    
    // Update count on search and filter
    premadeSearch.addEventListener('input', updateCount);
    filterButtons.forEach(btn => btn.addEventListener('click', updateCount));
}

// Plugins Filtering System with Auto-Detection
const pluginSearch = document.getElementById('pluginSearch');
const pluginsList = document.getElementById('pluginsList');

if (pluginSearch && pluginsList) {
    const pluginCards = pluginsList.querySelectorAll('.premade-card-full');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Auto-sync category badges with data-category
    pluginCards.forEach(card => {
        const categoryAttr = card.getAttribute('data-category');
        const categoryBadge = card.querySelector('.category-badge');
        
        if (categoryAttr && categoryBadge) {
            // Auto-capitalize category name for display
            const categoryMap = {
                'hypixel': 'Hypixel Style',
                'minigames': 'Minigames',
                'utilities': 'Utilities',
                'free-resources': 'Free Resources'
            };
            
            categoryBadge.textContent = categoryMap[categoryAttr] || categoryAttr;
        }
    });
    
    // Search functionality with enhanced matching
    pluginSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        pluginCards.forEach(card => {
            const title = card.querySelector('.premade-title').textContent.toLowerCase();
            const description = card.querySelector('.premade-description').textContent.toLowerCase();
            const category = card.getAttribute('data-category').toLowerCase();
            const features = Array.from(card.querySelectorAll('.feature-item'))
                .map(f => f.textContent.toLowerCase()).join(' ');
            
            // Search in title, description, category, and features
            if (title.includes(searchTerm) || 
                description.includes(searchTerm) || 
                category.includes(searchTerm) ||
                features.includes(searchTerm)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            pluginCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                } else {
                    if (category === filterValue) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
            
            // Clear search when filtering
            if (pluginSearch) {
                pluginSearch.value = '';
            }
        });
    });
    
    // Show count of visible items
    const updateCount = () => {
        const visibleCards = pluginsList.querySelectorAll('.premade-card-full:not(.hidden)');
        console.log(`Showing ${visibleCards.length} plugin(s)`);
    };
    
    // Update count on search and filter
    pluginSearch.addEventListener('input', updateCount);
    filterButtons.forEach(btn => btn.addEventListener('click', updateCount));
}

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

console.log('%cNEXUS SETUPS', 'color: #dc143c; font-size: 24px; font-weight: bold;');
console.log('%cPremium Minecraft Premades', 'color: #b0b0b0; font-size: 14px;');
console.log('%cJoin our Discord: https://discord.gg/5w3zHjW7kY', 'color: #5865F2; font-size: 12px;');