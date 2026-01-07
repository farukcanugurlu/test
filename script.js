// Fotoğraf verileri - Yerel fotoğraflarınızı images klasörüne koyun
// Fotoğraflarınızı foto1.jpg, foto2.jpg, ... foto9.jpg olarak adlandırın
const photos = [
    {
        src: 'images/foto1.png',
        alt: 'Anı 1'
    },
    {
        src: 'images/foto2.jpeg',
        alt: 'Anı 2'
    },
    {
        src: 'images/foto3.jpeg',
        alt: 'Anı 3'
    },
    {
        src: 'images/foto4.jpeg',
        alt: 'Anı 4'
    },
    {
        src: 'images/foto5.jpeg',
        alt: 'Anı 5'
    },
    {
        src: 'images/foto6.jpeg',
        alt: 'Anı 6'
    },
    {
        src: 'images/foto7.jpeg',
        alt: 'Anı 7'
    },
    {
        src: 'images/foto8.jpeg',
        alt: 'Anı 8'
    },
    {
        src: 'images/foto9.jpeg',
        alt: 'Anı 9'
    },
    {
        src: 'images/foto10.jpg',
        alt: 'Anı 10'
    }
];

let currentPhotoIndex = 0;

// Ana fotoğrafı oluştur (foto1.png)
function createFeaturedPhoto() {
    const featuredContainer = document.getElementById('featured-photo');
    const mainPhoto = photos[0]; // foto1.png
    
    const item = document.createElement('div');
    item.className = 'featured-item';
    item.setAttribute('data-index', 0);
    
    const img = document.createElement('img');
    img.src = mainPhoto.src;
    img.alt = mainPhoto.alt;
    img.loading = 'eager';
    
    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(0));
    
    featuredContainer.appendChild(item);
}

// Galeriyi oluştur (diğer fotoğraflar)
function createGallery() {
    const gallery = document.getElementById('gallery');
    
    // foto1'i atla, diğerlerini ekle (index 1'den başla)
    for (let i = 1; i < photos.length; i++) {
        const photo = photos[i];
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.setAttribute('data-index', i);
        
        const img = document.createElement('img');
        img.src = photo.src;
        img.alt = photo.alt;
        img.loading = 'lazy';
        
        item.appendChild(img);
        item.addEventListener('click', () => openLightbox(i));
        
        gallery.appendChild(item);
    }
}

// Lightbox'ı aç
function openLightbox(index) {
    currentPhotoIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = photos[index].src;
    lightboxImg.alt = photos[index].alt;
    lightbox.classList.add('active');
    
    document.body.style.overflow = 'hidden';
}

// Lightbox'ı kapat
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Önceki fotoğraf
function showPrevPhoto() {
    currentPhotoIndex = (currentPhotoIndex - 1 + photos.length) % photos.length;
    document.getElementById('lightbox-img').src = photos[currentPhotoIndex].src;
}

// Sonraki fotoğraf
function showNextPhoto() {
    currentPhotoIndex = (currentPhotoIndex + 1) % photos.length;
    document.getElementById('lightbox-img').src = photos[currentPhotoIndex].src;
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    createFeaturedPhoto();
    createGallery();
    
    document.getElementById('close').addEventListener('click', closeLightbox);
    document.getElementById('prev').addEventListener('click', showPrevPhoto);
    document.getElementById('next').addEventListener('click', showNextPhoto);
    
    // ESC tuşu ile kapat
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showPrevPhoto();
            } else if (e.key === 'ArrowRight') {
                showNextPhoto();
            }
        }
    });
    
    // Lightbox dışına tıklayınca kapat
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
});

