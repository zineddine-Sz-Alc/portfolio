const videos = {
  'detailpark-1': { id: '6xTUQ5PCmjY', label: 'Up Detail 1',      short: true  },
  'detailpark-2': { id: 'amWD5IUEUxo', label: 'Up Detail 2',      short: true  },
  'detailpark-3': { id: 'IynyGYeSuP8', label: 'Entrevista',        short: true  },
  'detailpark-4': { id: '_bTbCjsbeK4', label: 'Tesla Y Review',    short: true  },
  'frances-1':    { id: 'jRkEvThZkwE', label: 'Reel',              short: true  },
  'frances-2':    { id: 'syhumll-DGQ', label: 'Reel Top 10',       short: true  },
  'kubik-1':      { id: 'NwCs-WWDZm8', label: 'La IA y el Trabajo',short: true  },
  'kubik-2':      { id: '44p9pvPDiyU', label: 'Error al usar IA',  short: true  },
  'motion-1':     { id: 'TDetZ7o7wmk', label: 'Skeells',           short: false },
  'motion-2':     { id: 'wXPx7SU-4_Y', label: 'Studio Riviera',    short: true  },
  'motion-3':     { id: 'vDD2bJqtrE4', label: 'Hugo Services',     short: false },
  'long-1':       { id: 'deFH19AVyXk', label: 'STUDIO MAD',        short: false },
};

const modal = document.getElementById('modal');
const modalVideo = document.getElementById('modal-video');
const modalClose = document.getElementById('modal-close');

function getEmbedUrl(video) {
  return `https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`;
}

function openModal(videoId) {
  const video = videos[videoId];
  if (!video) return;

  const url = getEmbedUrl(video);
  modalVideo.innerHTML = `<iframe src="${url}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
  modal.classList.add('active');
  modal.dataset.short = video.short ? 'true' : 'false';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  modalVideo.innerHTML = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.id));
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Fade-in on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.video-card, .project-intro').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
