const markers = document.querySelectorAll('.marker');
const tooltip = document.getElementById('tooltip');

markers.forEach(marker => {
  let offsetTop = 0;
  let offsetLeft = 0;

  switch (marker.id) {
    case 'rivendel':
      offsetTop = -50;
      offsetLeft = -10;
      break;
    case 'hobbiton':
      offsetTop = -40;
      offsetLeft = 0;
      break;
    case 'mordor':
      offsetTop = -60;
      offsetLeft = -40;
      break;
  }

  marker.addEventListener('mouseenter', () => {
    tooltip.textContent = marker.getAttribute('data-info');
    tooltip.style.opacity = 1;
  });

  marker.addEventListener('mousemove', (e) => {
    const containerRect = marker.parentElement.getBoundingClientRect();
    let top = e.clientY - containerRect.top + offsetTop;
    let left = e.clientX - containerRect.left + offsetLeft;

    if (top < 0) top = 0;
    if (left < 0) left = 0;
    if (top + tooltip.offsetHeight > containerRect.height) {
      top = containerRect.height - tooltip.offsetHeight;
    }
    if (left + tooltip.offsetWidth > containerRect.width) {
      left = containerRect.width - tooltip.offsetWidth;
    }
    
    tooltip.style.top = top + 'px';
    tooltip.style.left = left + 'px';
  });

  marker.addEventListener('mouseleave', () => {
    tooltip.style.opacity = 0;
  });
});

const audio = document.getElementById('musica');
const playBtn = document.getElementById('play-music');

audio.volume = 0.3; 

playBtn.textContent = "Gotta Go Fast!⚡";

playBtn.addEventListener('click', () => {
  audio.play().catch(() => {
    console.log("Autoplay bloqueado, espera interacción del usuario");
  });
  playBtn.style.display = 'none';
});

