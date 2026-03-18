let cart = [];

function addToCart(name, price){
    cart.push({name, price});
    updateCart();
}

function updateCart(){
    let list = document.getElementById('cartItems');
    let total = document.getElementById('cartTotal');

    list.innerHTML = '';
    let sum = 0;

    cart.forEach(item=>{
        let li = document.createElement('li');
        li.textContent = item.name + ' - ₴' + item.price;
        list.appendChild(li);
        sum += item.price;
    });

    total.textContent = 'Разом: ₴' + sum;
}

/* анімація */
const elements = document.querySelectorAll('.fade-in');

function showOnScroll(){
    const trigger = window.innerHeight * 0.85;

    elements.forEach(el=>{
        if(el.getBoundingClientRect().top < trigger){
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);