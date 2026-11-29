/**
 * Carousel Component
 * Handles auto-rotating content with manual navigation and dot indicators
 */

export class Carousel {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      autoplay: true,
      interval: 5000,
      pauseOnHover: true,
      loop: true,
      ...options
    };
    
    this.items = Array.from(element.querySelectorAll('.carousel-item'));
    this.prevBtn = element.querySelector('.carousel-prev');
    this.nextBtn = element.querySelector('.carousel-next');
    this.dotsContainer = element.querySelector('.carousel-dots');
    
    this.currentIndex = 0;
    this.autoplayTimer = null;
    
    if (this.items.length > 0) {
      this.init();
    }
  }
  
  init() {
    this.createDots();
    this.attachEventListeners();
    this.updateCarousel();
    if (this.options.autoplay) {
      this.startAutoplay();
    }
  }
  
  createDots() {
    if (!this.dotsContainer) return;
    
    this.dots = this.items.map((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `carousel-dot ${idx === 0 ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `Go to item ${idx + 1}`);
      dot.addEventListener('click', () => this.goToSlide(idx));
      this.dotsContainer.appendChild(dot);
      return dot;
    });
  }
  
  attachEventListeners() {
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }
    
    if (this.options.pauseOnHover) {
      this.element.addEventListener('mouseenter', () => this.stopAutoplay());
      this.element.addEventListener('mouseleave', () => this.startAutoplay());
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (this.element.querySelector(':focus-within')) {
        if (e.key === 'ArrowLeft') this.prev();
        if (e.key === 'ArrowRight') this.next();
      }
    });
  }
  
  goToSlide(index) {
    this.currentIndex = index;
    this.updateCarousel();
    this.stopAutoplay();
    if (this.options.autoplay) {
      this.startAutoplay();
    }
  }
  
  next() {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.updateCarousel();
  }
  
  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.updateCarousel();
  }
  
  updateCarousel() {
    // Crossfade: show the current item, hide the rest
    this.items.forEach((item, idx) => {
      item.classList.toggle('is-active', idx === this.currentIndex);
    });

    // Update active dot
    if (this.dots) {
      this.dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === this.currentIndex);
      });
    }
  }
  
  startAutoplay() {
    if (this.autoplayTimer) return;
    this.autoplayTimer = setInterval(() => this.next(), this.options.interval);
  }
  
  stopAutoplay() {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }
  
  destroy() {
    this.stopAutoplay();
    if (this.prevBtn) this.prevBtn.removeEventListener('click', () => this.prev());
    if (this.nextBtn) this.nextBtn.removeEventListener('click', () => this.next());
  }
}

let activeCarousels = [];

/**
 * Initialize all carousels on page. Re-rendering (e.g. on language toggle)
 * replaces the DOM these instances point to, so any previous instances are
 * torn down first — otherwise their autoplay timers keep running forever.
 */
export function initCarousels() {
  activeCarousels.forEach((c) => c.destroy());

  const carousels = document.querySelectorAll('.carousel');
  activeCarousels = Array.from(carousels).map(el => {
    const autoplay = el.getAttribute('data-autoplay') !== 'false';
    const interval = parseInt(el.getAttribute('data-interval')) || 5000;
    const pauseOnHover = el.getAttribute('data-pause-on-hover') !== 'false';

    return new Carousel(el, { autoplay, interval, pauseOnHover });
  });
}
