// ==================== Data ==================== */
const promotions = [
    {
        id: 1,
        title: '¡Descuento del 30%!',
        description: 'En todas las hamburguesas',
        discount: '-30%',
        gradient: 'linear-gradient(135deg, hsl(0, 100%, 50%), hsl(25, 95%, 53%))',
    },
    {
        id: 2,
        title: '2x1 en Pizzas',
        description: 'Compra 1 y lleva 2',
        discount: '2x1',
        gradient: 'linear-gradient(135deg, hsl(25, 95%, 53%), hsl(38, 92%, 50%))',
    },
    {
        id: 3,
        title: 'Combo Familiar',
        description: 'Ahorra hasta $50 en combos',
        discount: '-$50',
        gradient: 'linear-gradient(135deg, hsl(120, 73%, 47%), hsl(160, 85%, 45%))',
    },
];

const products = [
    {
        id: '1',
        name: 'Hamburguesa Clásica',
        description: 'Deliciosa hamburguesa con carne, queso, lechuga y tomate',
        price: 8.99,
        image: '../src/Hamburgesa.jpg',
        rating: 4.5,
    },
    {
        id: '2',
        name: 'Pizza Pepperoni',
        description: 'Pizza tradicional con queso derretido y pepperoni crujiente',
        price: 12.99,
        image: '../src/Pizza.jpg',
        rating: 4.8,
    },
    {
        id: '3',
        name: 'Papas Fritas Crujientes',
        description: 'Papas fritas doradas y crujientes con sal al gusto',
        price: 4.99,
        image: '../src/Papas.jpg',
        rating: 4.3,
    },
    {
        id: '4',
        name: 'Tacos Mexicanos',
        description: 'Tres tacos de pollo asado con salsa fresca y cilantro',
        price: 9.99,
        image: '../src/Tacos.jpg',
        rating: 4.7,
    },
    {
        id: '5',
        name: 'Hot Dog Especial',
        description: 'Hot dog con queso, bacon y mostaza gourmet',
        price: 7.99,
        image: '../src/Hotdog.jpg',
        rating: 4.4,
    },
    {
        id: '6',
        name: 'Bebida Refrescante',
        description: 'Refresco frío con hielo y limón para acompañar tu comida',
        price: 2.99,
        image: '../src/Bebida.jpg',
        rating: 4.2,
    },
];

// ==================== State ==================== */
let currentSlide = 0;
let carouselInterval;

// ==================== Carousel Functions ==================== */
function initCarousel() {
    renderCarouselSlides();
    renderCarouselDots();
    startAutoCarousel();

    // Event listeners
    document.getElementById('carouselPrev').addEventListener('click', goToPreviousSlide);
    document.getElementById('carouselNext').addEventListener('click', goToNextSlide);
}

function renderCarouselSlides() {
    const slidesContainer = document.getElementById('carouselSlides');
    slidesContainer.innerHTML = '';

    promotions.forEach((promo, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slide.style.background = promo.gradient;

        slide.innerHTML = `
            <div class="slide-content">
                <div class="slide-discount">${promo.discount}</div>
                <h3 class="slide-title">${promo.title}</h3>
                <p class="slide-description">${promo.description}</p>
            </div>
        `;

        slidesContainer.appendChild(slide);
    });
}

function renderCarouselDots() {
    const dotsContainer = document.getElementById('carouselDots');
    dotsContainer.innerHTML = '';

    promotions.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dot.setAttribute('aria-label', `Ir a la promoción ${index + 1}`);
        dotsContainer.appendChild(dot);
    });
}

function updateCarousel() {
    // Update slides
    const slides = document.querySelectorAll('.carousel-slide');
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });

    // Update dots
    const dots = document.querySelectorAll('.carousel-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function goToNextSlide() {
    currentSlide = (currentSlide + 1) % promotions.length;
    updateCarousel();
    resetAutoCarousel();
}

function goToPreviousSlide() {
    currentSlide = (currentSlide - 1 + promotions.length) % promotions.length;
    updateCarousel();
    resetAutoCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoCarousel();
}

function startAutoCarousel() {
    carouselInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % promotions.length;
        updateCarousel();
    }, 4000);
}

function resetAutoCarousel() {
    clearInterval(carouselInterval);
    startAutoCarousel();
}

// ==================== Products Functions ==================== */
function initProducts() {
    renderProducts();
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const starsHTML = Array.from({ length: 5 })
            .map((_, i) => (i < Math.floor(product.rating) ? '★' : '☆'))
            .join('');

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="favorite-btn" aria-label="Agregar a favoritos">
                    <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
            </div>
            <div class="product-content">
                <div class="product-header">
                    <h3 class="product-name">${product.name}</h3>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">${starsHTML}</div>
                    <span class="rating-value">(${product.rating})</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">$${product.price}</span>
                    <button class="add-to-cart-btn" aria-label="Agregar al carrito">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;

        // Add event listeners
        const favoriteBtn = card.querySelector('.favorite-btn');
        favoriteBtn.addEventListener('click', () => toggleFavorite(favoriteBtn));

        const addToCartBtn = card.querySelector('.add-to-cart-btn');
        addToCartBtn.addEventListener('click', () => addToCart(product));

        productsGrid.appendChild(card);
    });
}

function toggleFavorite(btn) {
    btn.style.backgroundColor = btn.style.backgroundColor === 'hsl(25, 95%, 53%)' ? 'white' : 'hsl(25, 95%, 53%)';
    btn.style.color = btn.style.color === 'white' ? 'hsl(0, 0%, 15%)' : 'white';
}

function addToCart(product) {
    console.log('Producto agregado al carrito:', product.name);
    // Aquí puedes agregar lógica para actualizar el carrito
}

// ==================== Header Functions ==================== */
function initHeader() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = mobileNav.querySelectorAll('.nav-link');
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mobileNav.classList.remove('active');
            });
        });
    }
}

// ==================== Initialize ==================== */
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initProducts();
    initHeader();
});
