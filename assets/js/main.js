// App Review Hub - Shared JavaScript
// Version: 1.0.0

// ===== Lightbox for screenshots =====
function initLightbox() {
  // Create lightbox element if it doesn't exist
  if (!document.querySelector('.lightbox')) {
    var lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<span class="close" onclick="closeLightbox()">&times;</span><img id="lightbox-img" src="" alt="">';
    document.body.appendChild(lightbox);

    lightbox.addEventListener('click', function(e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Attach click handlers to screenshots
  document.querySelectorAll('.screenshot-item img').forEach(function(img) {
    img.addEventListener('click', function() {
      openLightbox(this.src, this.alt);
    });
  });
}

function openLightbox(src, alt) {
  var lightbox = document.querySelector('.lightbox');
  var img = document.getElementById('lightbox-img');
  img.src = src;
  img.alt = alt || '';
  lightbox.classList.add('active');
}

function closeLightbox() {
  var lightbox = document.querySelector('.lightbox');
  lightbox.classList.remove('active');
}

// ===== Back to top button =====
function initBackToTop() {
  var btn = document.querySelector('.back-to-top');
  if (!btn) {
    btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerHTML = '&uarr;';
    btn.onclick = function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.body.appendChild(btn);
  }

  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
}

// ===== Score bar animation =====
function animateScoreBars() {
  document.querySelectorAll('.score-bar-fill').forEach(function(bar) {
    var width = bar.getAttribute('data-width');
    if (width) {
      setTimeout(function() {
        bar.style.width = width + '%';
      }, 200);
    }
  });
}

// ===== Initialize on DOM ready =====
document.addEventListener('DOMContentLoaded', function() {
  initLightbox();
  initBackToTop();
  animateScoreBars();
});
