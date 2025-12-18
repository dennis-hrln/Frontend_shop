const grid = document.getElementById('product-grid');

if(grid){
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'product-image';
    const img = document.createElement('img');
    // Thumbnail: prefer explicit product.thumbnail, else product.images, else first image of first color, else fallback
    // determine home thumbnail: explicit thumbnail > first color thumbnail if available > first image > fallback
    let thumbnail = product.thumbnail;
    if(!thumbnail && product.thumbnailByColor){
      // default to first declared color in options or first key
      const firstColor = (product.options && product.options.colors && product.options.colors[0]) || Object.keys(product.thumbnailByColor)[0];
      thumbnail = product.thumbnailByColor[firstColor] || Object.values(product.thumbnailByColor)[0];
    }
    if(!thumbnail && product.images && product.images[0]) thumbnail = product.images[0];
    thumbnail = thumbnail || (window.FALLBACK_PICTURE || 'assets/images/products/fallback_picture.png');
    img.src = thumbnail;
    // expose per-color thumbnails and chosen thumbnail for debugging / dynamic updates
    img.dataset.thumbnailByColor = JSON.stringify(product.thumbnailByColor || {});
    img.dataset.thumbnail = thumbnail;
    img.alt = product.name;
    // performance and robustness
    img.loading = 'lazy';
    img.decoding = 'async';
    // if the image 404s or fails, fallback to the placeholder and indicate visually
    img.onerror = () => { img.src = (window.FALLBACK_PICTURE || 'assets/images/products/fallback_picture.png'); img.classList.add('thumb-broken'); };
    imgWrap.appendChild(img);

    const title = document.createElement('div');
    title.className = 'product-title';
    title.textContent = product.name;

    const desc = document.createElement('div');
    desc.className = 'product-desc';
    desc.textContent = product.description || '';

    const meta = document.createElement('div');
    meta.className = 'product-meta';
    const price = document.createElement('div');
    price.className = 'price';
    price.textContent = product.price + ' €';

    const controls = document.createElement('div');
    const add = document.createElement('button');
    add.className = 'btn btn-primary';
    // If product has options, prompt user to select them on product page
    if(product.options){
      add.textContent = 'Select options';
      add.addEventListener('click', (e) => { e.stopPropagation(); location.href = `product.html?id=${product.id}`; });
    } else {
      add.textContent = 'Add to cart';
      add.addEventListener('click', (e) => { e.stopPropagation(); addToCart(product); });
    }

    const view = document.createElement('a');
    view.className = 'btn btn-outline';
    view.href = `product.html?id=${product.id}`;
    view.textContent = 'View';
    // ensure navigation works even if default link behavior is blocked
    view.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); location.href = `product.html?id=${product.id}`; });

    controls.appendChild(add);
    controls.appendChild(view);

    meta.appendChild(price);
    meta.appendChild(controls);

    card.appendChild(imgWrap);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(meta);

    // make the whole card clickable and accessible
    card.setAttribute('tabindex', '0');
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => { location.href = `product.html?id=${product.id}`; });
    card.addEventListener('keydown', (e) => { if(e.key === 'Enter') location.href = `product.html?id=${product.id}`; });

    grid.appendChild(card);
  });
}

