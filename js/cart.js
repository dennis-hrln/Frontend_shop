let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(product, selectedOptions){
  // Prevent adding products that require options without selected options
  const requiresOptions = !!(product && product.options && (product.options.sizes || product.options.colors));
  if(requiresOptions){
    if(!selectedOptions || !selectedOptions.size || !selectedOptions.color){
      // Helpful feedback — don't add to cart
      const toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = `Please choose size and color for ${product.name} before adding to cart.`;
      document.body.appendChild(toast);
      setTimeout(()=> toast.classList.add('visible'), 10);
      setTimeout(()=> { toast.classList.remove('visible'); setTimeout(()=> toast.remove(), 250); }, 2200);
      return false;
    }
  }

  // choose thumbnail image based on selected color when available
  let chosenImage = (window.FALLBACK_PICTURE || 'assets/images/products/fallback_picture.png');
  if(selectedOptions && selectedOptions.color && product.imagesByColor && product.imagesByColor[selectedOptions.color] && product.imagesByColor[selectedOptions.color].length){
    chosenImage = product.imagesByColor[selectedOptions.color][0];
  } else if(selectedOptions && selectedOptions.color && product.thumbnailByColor && product.thumbnailByColor[selectedOptions.color]){
    chosenImage = product.thumbnailByColor[selectedOptions.color];
  } else if(product.thumbnail){
    chosenImage = product.thumbnail;
  } else if(product.images && product.images.length){
    chosenImage = product.images[0];
  } else if(product.image){
    chosenImage = product.image;
  }

  const item = {
    id: product.id,
    name: product.name,
    price: product.price,
    image: chosenImage,
    options: selectedOptions || null
  };
  cart.push(item);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  // lightweight toast
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = `${product.name}${selectedOptions ? ' (' + Object.values(selectedOptions).join(', ') + ')' : ''} added to cart`;
  document.body.appendChild(toast);
  setTimeout(()=> toast.classList.add('visible'), 10);
  setTimeout(()=> { toast.classList.remove('visible'); setTimeout(()=> toast.remove(), 250); }, 2000);
  return true;
}

function updateCartCount(){
  const el = document.getElementById('cart-count');
  if(el) el.textContent = cart.length;
}

document.addEventListener('DOMContentLoaded', updateCartCount);


