// HERO SLIDER
let slides=["image1.jpg","image2.jpg","image3.jpg","image4.jpg"];
let hero=document.querySelector(".hero-section");
let slideIndex=0;
setInterval(()=>{
    hero.style.backgroundImage=`url('${slides[slideIndex]}')`;
    slideIndex=(slideIndex+1)%slides.length;
},5000);

// SEARCH & CATEGORY FILTER & SORT
const searchInput=document.getElementById('search-input');
const categoryFilter=document.getElementById('category-filter');
const sortSelect=document.getElementById('sort-products');
const products=[...document.querySelectorAll('.box')];

function filterAndSort(){
    let query=searchInput.value.toLowerCase();
    let category=categoryFilter.value;
    let sortType=sortSelect.value;
    products.forEach(p=>{
        let name=p.dataset.name.toLowerCase();
        let cat=p.dataset.category;
        if(name.includes(query)&&(category=="all"||category==cat)) p.style.display="block";
        else p.style.display="none";
    });
    // sort
    let container=document.getElementById('product-section');
    let sorted=[...products].filter(p=>p.style.display=="block");
    if(sortType=="name") sorted.sort((a,b)=>a.dataset.name.localeCompare(b.dataset.name));
    if(sortType=="price") sorted.sort((a,b)=>parseFloat(a.dataset.price)-parseFloat(b.dataset.price));
    sorted.forEach(p=>container.appendChild(p));
}

searchInput.addEventListener('input',filterAndSort);
categoryFilter.addEventListener('change',filterAndSort);
sortSelect.addEventListener('change',filterAndSort);

// ACCOUNT DROPDOWN
const account=document.getElementById('account');
const dropdown=document.getElementById('account-dropdown');
dropdown.style.display="none";
account.addEventListener('mouseenter',()=>{dropdown.style.display="block";});
account.addEventListener('mouseleave',()=>{dropdown.style.display="none";});

// CART
let cartData=JSON.parse(localStorage.getItem('cart'))||[];
const cartIcon=document.getElementById('cart');
const cartModal=document.getElementById('cart-modal');
const cartItemsUl=document.getElementById('cart-items');
const cartEmpty=document.getElementById('cart-empty');
const cartTotalSpan=document.getElementById('cart-total');
const closeBtn=document.querySelector('.cart-modal .close-btn');

function updateCart(){
    cartItemsUl.innerHTML="";
    if(cartData.length==0) cartEmpty.style.display="block";
    else cartEmpty.style.display="none";
    let total=0;
    cartData.forEach((item,idx)=>{
        total+=parseFloat(item.price);
        let li=document.createElement('li');
        li.innerHTML=`<span class="cart-item-name">${item.name} ($${item.price})</span>
        <div class="cart-item-btns">
            <button class="buy">Buy</button>
            <button class="remove">Remove</button>
        </div>`;
        li.querySelector('.remove').addEventListener('click',()=>{
            cartData.splice(idx,1);
            updateCart();
            localStorage.setItem('cart',JSON.stringify(cartData));
        });
        li.querySelector('.buy').addEventListener('click',()=>{
            alert(`Thank you for buying ${item.name}!`);
            cartData.splice(idx,1);
            updateCart();
            localStorage.setItem('cart',JSON.stringify(cartData));
        });
        cartItemsUl.appendChild(li);
    });
    cartTotalSpan.textContent=total.toFixed(2);
    document.getElementById('cart-count').textContent=cartData.length;
    localStorage.setItem('cart',JSON.stringify(cartData));
}

const addCartBtns=document.querySelectorAll('.add-cart');
addCartBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
        let box=btn.parentElement;
        cartData.push({name:box.dataset.name,price:box.dataset.price});
        updateCart();
        alert(`${box.dataset.name} added to cart!`);
    });
});

cartIcon.addEventListener('click',()=>{cartModal.style.display="block";});
closeBtn.addEventListener('click',()=>{cartModal.style.display="none";});
window.addEventListener('click',e=>{if(e.target==cartModal) cartModal.style.display="none";});

// WISHLIST
const wishlistBtns=document.querySelectorAll('.add-wishlist');
wishlistBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
        btn.classList.toggle('active');
    });
});

// SEE MORE MODAL
const seeBtns=document.querySelectorAll('.see-more');
const seeModal=document.getElementById('see-modal');
const seeTitle=document.getElementById('see-title');
const seeImage=document.getElementById('see-image');
const seeDesc=document.getElementById('see-desc');
seeBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
        let box=btn.parentElement;
        seeTitle.textContent=box.dataset.name;
        seeImage.src=box.querySelector('.box-img').style.backgroundImage.replace('url("','').replace('")','');
        seeDesc.textContent="This is a demo description for "+box.dataset.name;
        seeModal.style.display="block";
    });
});
seeModal.querySelector('.close-btn').addEventListener('click',()=>{seeModal.style.display="none";});
window.addEventListener('click',e=>{if(e.target==seeModal) seeModal.style.display="none";});

// BACK TO TOP
let backTop=document.createElement('button');
backTop.id="back-top";backTop.textContent="Top";
document.body.appendChild(backTop);
backTop.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});});
window.addEventListener('scroll',()=>{backTop.style.display=(window.scrollY>300)?"block":"none";});

// INITIAL CART LOAD
updateCart();

// Sign In Modal
const signinModal = document.getElementById("signin-modal");
const signinBtn = document.getElementById("account");
const closeModal = document.querySelector(".close-modal");

// Open modal on click
signinBtn.addEventListener("click", () => {
    signinModal.style.display = "block";
});

// Close modal on X click
closeModal.addEventListener("click", () => {
    signinModal.style.display = "none";
});

// Close modal if user clicks outside the modal content
window.addEventListener("click", (e) => {
    if (e.target == signinModal) {
        signinModal.style.display = "none";
    }
});

// Optional: handle form submission
const signinForm = document.getElementById("signin-form");
signinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Sign-In Successful! (Demo only)");
    signinModal.style.display = "none";
});

