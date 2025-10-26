document.addEventListener('DOMContentLoaded', function() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const currentPageEl = document.querySelector('.current-page');
    const totalPagesEl = document.querySelector('.total-pages');
    
    let currentSlide = 0;
    let slidesPerView = 1;
    
    function updateSlidesPerView() {
        if (window.innerWidth >= 1024) {
            slidesPerView = 3;
        } else if (window.innerWidth >= 768) {
            slidesPerView = 2;
        } else {
            slidesPerView = 1;
        }
        
        updateTotalPages();
        updateSlider();
    }
    
    function updateTotalPages() {
        const totalPages = Math.ceil(slides.length / slidesPerView);
        totalPagesEl.textContent = totalPages;
    }
    
    function updateSlider() {
        slides.forEach(slide => {
            slide.style.display = 'none';
        });
        
        for (let i = 0; i < slidesPerView; i++) {
            const slideIndex = (currentSlide + i) % slides.length;
            slides[slideIndex].style.display = 'block';
            
            if (i === 0) {
                slides[slideIndex].classList.add('active');
            } else {
                slides[slideIndex].classList.remove('active');
            }
        }
        
        updateCurrentPage();
    }
    
    function updateCurrentPage() {
        const currentPage = Math.floor(currentSlide / slidesPerView) + 1;
        currentPageEl.textContent = currentPage;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + slidesPerView) % slides.length;
        updateSlider();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - slidesPerView + slides.length) % slides.length;
        updateSlider();
    }
    
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    window.addEventListener('resize', updateSlidesPerView);
    
    updateSlidesPerView();
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });
    
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    slider.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        
        if (touchEndX < touchStartX - swipeThreshold) {
            nextSlide();
        } else if (touchEndX > touchStartX + swipeThreshold) {
            prevSlide();
        }
    }
});