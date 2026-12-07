const count = document.querySelector('#count');
const toast = document.querySelector('#toast');
let cart = [], timer;
function notice(text){toast.textContent=text;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2400)}

document.querySelectorAll('.add').forEach(button=>button.addEventListener('click',()=>{
const product=button.closest('.product');
const name=product.querySelector('h3').textContent;
const price=Number(product.querySelector('.info b').textContent.replace(/\D/g,''));
cart.push({name,price});
count.textContent=cart.length;
notice('¡Producto agregado al carrito!');
}));

document.querySelectorAll('.fav').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('selected');button.textContent=button.classList.contains('selected')?'♥':'♡';button.setAttribute('aria-pressed',button.classList.contains('selected'));notice(button.classList.contains('selected')?'Agregado a favoritos.':'Quitado de favoritos.')}));
const search=document.querySelector('#search'), filter=document.querySelector('#filter'), cards=[...document.querySelectorAll('.product')], empty=document.querySelector('#empty');
function filterCards(){let shown=0;cards.forEach(card=>{const match=card.dataset.name.includes(search.value.trim().toLocaleLowerCase('es'))&&(filter.value==='Todas'||filter.value===card.dataset.cat);card.hidden=!match;if(match)shown++});empty.hidden=shown>0}
document.querySelector('#search-form').addEventListener('submit',e=>{e.preventDefault();filterCards();document.querySelector('#catalogo').scrollIntoView({behavior:'smooth'})});
search.addEventListener('input',filterCards);filter.addEventListener('change',filterCards);
document.querySelectorAll('.category').forEach(a=>a.addEventListener('click',()=>{filter.value=a.dataset.cat;filterCards()}));
document.querySelector('#cart').addEventListener('click',()=>notice(cart?`Tienes ${cart} artículo(s) en el carrito de demostración.`:'Tu carrito está vacío.'));
document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('#feedback').textContent='¡Gracias! Este formulario es una demostración y no envía datos.';e.target.reset()});
