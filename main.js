// Kawan Fotografias — interações do portfólio
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

// Filtros da galeria
const filterButtons = document.querySelectorAll('.filter-button');
const galleryItems = [...document.querySelectorAll('.gallery-item')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  galleryItems.forEach(item => item.hidden = filter !== 'todos' && item.dataset.category !== filter);
}));

// Lightbox com navegação por botões e teclado
const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox?.querySelector('img');
const photoButtons = [...document.querySelectorAll('.photo-button')];
let currentPhoto = 0;
function showPhoto(index) {
  currentPhoto = (index + photoButtons.length) % photoButtons.length;
  const button = photoButtons[currentPhoto];
  lightboxImage.src = button.dataset.full;
  lightboxImage.alt = button.querySelector('img').alt;
}
photoButtons.forEach((button, index) => button.addEventListener('click', () => {
  showPhoto(index);
  lightbox.showModal();
}));
lightbox?.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox?.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(currentPhoto - 1));
lightbox?.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(currentPhoto + 1));
lightbox?.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', event => {
  if (!lightbox?.open) return;
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
});

// Formulário: abre WhatsApp com mensagem preenchida. Troque o número no link abaixo.
document.querySelector('#contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    `Olá, Kawan! Meu nome é ${data.get('nome')}.`,
    `E-mail: ${data.get('email')}.`,
    `Tipo de trabalho: ${data.get('tipo')}.`,
    `Data: ${data.get('data') || 'A definir'}.`,
    `Cidade: ${data.get('cidade') || 'Não informada'}.`,
    `Mensagem: ${data.get('mensagem') || 'Gostaria de mais informações.'}`
  ].join('\n');
  const phone = '5511999999999'; // CONFIRA e substitua pelo WhatsApp real do Kawan antes de publicar.
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
document.querySelector('#year').textContent = new Date().getFullYear();
