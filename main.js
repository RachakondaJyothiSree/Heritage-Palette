document.addEventListener('DOMContentLoaded',()=>{

    const sr = ScrollReveal({
        distance:'60px',
        duration:2500,
        delay:400,
        reset:true
    })
    sr.reveal('.text',{delay:200,origin:'top'});
    sr.reveal('.form-container form',{delay:800,origin:'left'});
    sr.reveal('.heading',{delay:800,origin:'top'});
    sr.reveal('.service-container .box',{delay:600,origin:'top'});
    sr.reveal('.products-container .box',{delay:600,origin:'top'});
    sr.reveal('.about-container .about-text',{delay:800,origin:'top'});
    sr.reveal('.reviews-container ',{delay:800,origin:'top'});
    sr.reveal('.newsletter .box',{delay:400,origin:'bottom'});
});
document.addEventListener("DOMContentLoaded", function () {
    const cart = JSON.parse(localStorage.getItem("cartItems")) || [];
  
    let totalAmount = 0;
    cart.forEach(item => {
      totalAmount += item.price * item.quantity;
    });
  
    document.getElementById("total-items").textContent = cart.length;
    document.getElementById("total-amount").textContent = totalAmount;
  
    document.getElementById("checkout-form").addEventListener("submit", function (e) {
      e.preventDefault();
  
      const name = document.getElementById("name").value;
      const address = document.getElementById("address").value;
      const city = document.getElementById("city").value;
      const pincode = document.getElementById("pincode").value;
      const phone = document.getElementById("phone").value;
  
      if (name && address && city && pincode && phone) {
        // Show order confirmation
        document.getElementById("confirmation").style.display = "block";
        // Clear cart and form
        localStorage.removeItem("cartItems");
        document.getElementById("checkout-form").reset();
        document.getElementById("cart-count").textContent = "0";
      }
    });
  });