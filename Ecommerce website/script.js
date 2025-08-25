$(document).ready(function () {
  const products = [
      { id: 1, name: "Purple Women kurta set ", price: "$10", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKZJ86FYukrbRxS2XivyzbTWCNcuGfm-C4Ow&s" },
      { id: 2, name: "High Waist blue Baggy Jeans", price: "$11", image: "https://static.wixstatic.com/media/464bd7_380c8f84c7dd4d9fa237caffe44fc55d~mv2.jpg/v1/fill/w_480,h_480,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/464bd7_380c8f84c7dd4d9fa237caffe44fc55d~mv2.jpg" },
      { id: 3, name: "Marron short Top", price: "$12.99", image: "https://imgshopimages.lbb.in/catalog/product/t/o/top101_1.jpg" },
      { id: 4, name: "Yellow Gadwal Silk Saree with Pink Blouse", price: "$25.99", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqq4tKObjEEImmERQ8wzZZRS8NuA0HMHw-OA&s" },
      { id: 5, name: "Blue Geogette long casual Frock", price: "$15.11", image: "https://images.meesho.com/images/products/371039474/dmlun_512.webp?width=512" }
  ];

  products.forEach(product => {
    $('#product-list').append(`
      <div class="product">
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>Only ${product.price}!</p>
        <button class="add-to-cart" data-id="${product.id}">Add to Cart 🎁</button>
      </div>
    `);
  });

  $('.add-to-cart').click(function () {
    const productId = $(this).data('id');
    alert('🎉 Product ID ' + productId + ' added to your cart!');
  });

  $('#logout').click(function () {
    alert('👋 See you next time!');
  });
});
