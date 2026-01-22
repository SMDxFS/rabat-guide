const places = [
    {
        id: 1,
        name: "Kasbah of the Udayas",
        category: "historical",
        icon: "🏰",
        image: "kasbah-udayas.jpg",
        shortDescription: "A historic fortress overlooking the Atlantic Ocean with stunning blue and white streets.",
        fullDescription: "The Kasbah of the Udayas is a picturesque fortress built in the 12th century. It features beautiful Andalusian gardens, traditional blue and white painted streets, and offers breathtaking views of the Atlantic Ocean and Bou Regreg River.",
        location: "Avenue Al Marsa, Rabat",
        bestTime: "Morning or late afternoon",
        entryFee: "Free (gardens may charge small fee)"
    },
    {
        id: 2,
        name: "Hassan Tower",
        category: "historical",
        icon: "🗼",
        image: "hassan-tower.jpg",
        shortDescription: "An incomplete minaret of a grand mosque dating back to the 12th century.",
        fullDescription: "Hassan Tower is the minaret of an incomplete mosque begun in 1195. Standing at 44 meters, it was intended to be the world's largest minaret. The site also includes the beautiful Mausoleum of Mohammed V.",
        location: "Boulevard Mohamed Lyazidi, Rabat",
        bestTime: "Early morning or sunset",
        entryFee: "Free"
    },
    {
        id: 3,
        name: "Chellah",
        category: "historical",
        icon: "🏛️",
        image: "chellah.jpg",
        shortDescription: "Ancient Roman and medieval ruins surrounded by gardens and storks.",
        fullDescription: "Chellah is a medieval fortified necropolis and ancient Roman ruins. This peaceful site is home to beautiful gardens, ancient structures, and numerous stork nests, making it a perfect blend of history and nature.",
        location: "Avenue Yacoub el Mansour, Rabat",
        bestTime: "Afternoon",
        entryFee: "70 MAD"
    },
    {
        id: 4,
        name: "Rabat Medina",
        category: "cultural",
        icon: "🏪",
        image: "rabat-medina.jpg",
        shortDescription: "The traditional old town with bustling souks and authentic Moroccan atmosphere.",
        fullDescription: "The Rabat Medina is less touristy than other Moroccan medinas, offering an authentic experience. Explore narrow streets filled with traditional shops, local crafts, spices, and textiles. Don't miss the Rue des Consuls.",
        location: "Old Town, Rabat",
        bestTime: "Morning to early afternoon",
        entryFee: "Free"
    },
    {
        id: 5,
        name: "Andalusian Gardens",
        category: "nature",
        icon: "🌺",
        image: "andalusian-gardens.jpg",
        shortDescription: "Tranquil gardens within the Kasbah featuring traditional Andalusian design.",
        fullDescription: "Located within the Kasbah of the Udayas, these peaceful gardens showcase traditional Andalusian landscaping with orange trees, flowers, fountains, and shaded pathways. A perfect spot for relaxation.",
        location: "Inside Kasbah of the Udayas",
        bestTime: "Spring and early summer",
        entryFee: "20 MAD"
    },
    {
        id: 6,
        name: "Mohammed VI Museum of Modern Art",
        category: "cultural",
        icon: "🎨",
        image: "mohammed-vi-museum.jpg",
        shortDescription: "Morocco's first museum dedicated to modern and contemporary art.",
        fullDescription: "This museum showcases Moroccan and international modern and contemporary art. The collection includes paintings, sculptures, and installations from the 20th and 21st centuries.",
        location: "Avenue Moulay Hassan, Rabat",
        bestTime: "Any time during opening hours",
        entryFee: "30 MAD"
    },
    {
        id: 7,
        name: "Bouregreg Marina",
        category: "modern",
        icon: "⛵",
        image: "bouregreg-marina.jpg",
        shortDescription: "Modern waterfront development with restaurants, cafes, and boat rides.",
        fullDescription: "A contemporary marina offering stunning views, boat rides on the Bou Regreg River, modern restaurants, and cafes. It's a great place to experience modern Rabat and enjoy the waterfront.",
        location: "Bouregreg Valley, Rabat",
        bestTime: "Evening",
        entryFee: "Free (boat rides extra)"
    },
    {
        id: 8,
        name: "Royal Palace",
        category: "historical",
        icon: "👑",
        image: "royal-palace.jpg",
        shortDescription: "The official residence of the King of Morocco with impressive architecture.",
        fullDescription: "While the interior is closed to the public, the exterior of the Royal Palace (Dar al-Makhzen) is worth visiting. The grand gates, beautiful walls, and surrounding areas showcase impressive Moroccan architecture.",
        location: "Touarga, Rabat",
        bestTime: "Morning",
        entryFee: "Free (exterior only)"
    },
    {
        id: 9,
        name: "Rabat Archaeological Museum",
        category: "cultural",
        icon: "🏺",
        image: "archaeological-museum.jpg",
        shortDescription: "Museum showcasing Morocco's prehistoric and ancient history.",
        fullDescription: "This museum houses one of the most important archaeological collections in Morocco, including prehistoric artifacts, Roman-era sculptures, and ancient bronzes from various sites across the country.",
        location: "Rue Al Brihi, Rabat",
        bestTime: "Morning",
        entryFee: "20 MAD"
    },
    {
        id: 10,
        name: "Exotic Gardens (Jardins d'Essais)",
        category: "nature",
        icon: "🌴",
        image: "exotic-gardens.jpg",
        shortDescription: "Botanical gardens featuring plants from around the world.",
        fullDescription: "These botanical gardens feature a diverse collection of plants from different continents, well-maintained pathways, and peaceful spots for relaxation. Perfect for nature lovers and families.",
        location: "Avenue de la Victoire, Rabat",
        bestTime: "Spring and autumn",
        entryFee: "15 MAD"
    },
    {
        id: 11,
        name: "Rabat Beach",
        category: "nature",
        icon: "🏖️",
        image: "rabat-beach.jpg",
        shortDescription: "Sandy beach along the Atlantic coast, popular for walks and sunsets.",
        fullDescription: "Rabat Beach offers a long stretch of sand along the Atlantic Ocean. While swimming can be rough due to strong currents, it's perfect for sunset walks, surfing, and enjoying the ocean breeze.",
        location: "Atlantic Coast, Rabat",
        bestTime: "Afternoon and sunset",
        entryFee: "Free"
    },
    {
        id: 12,
        name: "Rabat Zoo (Temara)",
        category: "modern",
        icon: "🦁",
        image: "rabat-zoo.jpg",
        shortDescription: "Modern zoo featuring African wildlife in naturalistic habitats.",
        fullDescription: "One of Africa's best modern zoos, featuring animals in environments that closely mimic their natural habitats. Home to lions, elephants, rhinos, and many other species. Great for families.",
        location: "Temara (near Rabat)",
        bestTime: "Morning",
        entryFee: "75 MAD adults, 40 MAD children"
    }
];

// Global variables
let currentFilter = 'all';

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderPlaces(places);
    setupFilterButtons();
    setupModal();
    setupSmoothScroll();
});

// Render places to the grid
function renderPlaces(placesToRender) {
    const placesGrid = document.getElementById('placesGrid');
    placesGrid.innerHTML = '';
    
    if (placesToRender.length === 0) {
        placesGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; color: #666;">No places found in this category.</p>';
        return;
    }
    
    placesToRender.forEach(place => {
        const placeCard = createPlaceCard(place);
        placesGrid.appendChild(placeCard);
    });
}

// Create a place card element
function createPlaceCard(place) {
    const card = document.createElement('div');
    card.className = 'place-card';
    card.setAttribute('data-id', place.id);
    
    // Check if image exists, otherwise use emoji icon
    const imageHTML = place.image ? 
        `<img src="assets/images/${place.image}" alt="${place.name}" onerror="this.parentElement.innerHTML='<div class=\\'place-icon\\'>${place.icon}</div>'">` :
        `<div class="place-icon">${place.icon}</div>`;
    
    card.innerHTML = `
        <div class="place-image">${imageHTML}</div>
        <div class="place-content">
            <h3 class="place-title">${place.name}</h3>
            <span class="place-category">${capitalizeFirst(place.category)}</span>
            <p class="place-description">${place.shortDescription}</p>
            <a href="#" class="read-more">Read more →</a>
        </div>
    `;
    
    // Add click event to open modal
    card.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(place);
    });
    
    return card;
}

// Setup filter buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter category
            const category = this.getAttribute('data-category');
            currentFilter = category;
            
            // Filter places
            if (category === 'all') {
                renderPlaces(places);
            } else {
                const filteredPlaces = places.filter(place => place.category === category);
                renderPlaces(filteredPlaces);
            }
        });
    });
}

// Setup modal functionality
function setupModal() {
    const modal = document.getElementById('placeModal');
    const closeBtn = document.querySelector('.close-btn');
    
    // Close modal when clicking X
    closeBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Open modal with place details
function openModal(place) {
    const modal = document.getElementById('placeModal');
    const modalBody = document.getElementById('modalBody');
    
    // Check if image exists, otherwise use emoji icon
    const imageHTML = place.image ? 
        `<img src="assets/images/${place.image}" alt="${place.name}" onerror="this.parentElement.innerHTML='<div class=\\'modal-icon\\'>${place.icon}</div>'">` :
        `<div class="modal-icon">${place.icon}</div>`;
    
    modalBody.innerHTML = `
        <div class="modal-image">${imageHTML}</div>
        <h2 class="modal-title">${place.name}</h2>
        <span class="modal-category">${capitalizeFirst(place.category)}</span>
        <p class="modal-description">${place.fullDescription}</p>
        <div class="modal-info">
            <h4>Visit Information</h4>
            <p><strong>Location:</strong> ${place.location}</p>
            <p><strong>Best Time to Visit:</strong> ${place.bestTime}</p>
            <p><strong>Entry Fee:</strong> ${place.entryFee}</p>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close modal
function closeModal() {
    const modal = document.getElementById('placeModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Smooth scroll for navigation links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just a # (like read more buttons)
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Helper function to capitalize first letter
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
