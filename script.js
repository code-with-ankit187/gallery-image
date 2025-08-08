let currentImageIndex;
const images = document.querySelectorAll('.gallery img');

function filterImages(category) {
    images.forEach(img => {
        img.style.display = (category === 'all' || img.dataset.category === category) ? 'block' : 'none';
    });
}

function openLightbox(element) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    currentImageIndex = Array.from(images).indexOf(element);
    lightboxImg.src = element.src;
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

function changeImage(direction) {
    currentImageIndex = (currentImageIndex + direction + images.length) % images.length;
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.src = images[currentImageIndex].src; 
}
