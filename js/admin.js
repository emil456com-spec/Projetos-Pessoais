// Protótipo de interface administrativa. Não é autenticação segura para produção.
const loginForm = document.querySelector('#login-form');
loginForm?.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#login-message').textContent =
    'A tela está pronta como protótipo. A autenticação real será implementada no backend.';
});
const photoForm = document.querySelector('#photo-form');
const list = document.querySelector('#photo-list');
function getPhotos(){ return JSON.parse(localStorage.getItem('kawan-demo-photos') || '[]'); }
function renderPhotos(){
  if(!list) return;
  const photos=getPhotos();
  list.innerHTML='';
  if(!photos.length){list.textContent='Nenhuma fotografia adicionada ainda.';return;}
  photos.forEach((photo,index)=>{
    const row=document.createElement('div');row.className='photo-row';
    const label=document.createElement('span');label.textContent=`${photo.title} — ${photo.category}`;
    const remove=document.createElement('button');remove.textContent='Excluir';
    remove.addEventListener('click',()=>{const current=getPhotos();current.splice(index,1);localStorage.setItem('kawan-demo-photos',JSON.stringify(current));renderPhotos();});
    row.append(label,remove);list.append(row);
  });
}
photoForm?.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(photoForm);const photos=getPhotos();
  photos.push({title:data.get('title'),category:data.get('category'),url:data.get('url')});
  localStorage.setItem('kawan-demo-photos',JSON.stringify(photos));photoForm.reset();renderPhotos();
});
document.querySelector('#logout')?.addEventListener('click',()=>location.href='login.html');
renderPhotos();
