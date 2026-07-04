document.addEventListener("DOMContentLoaded", function () {
  const loginButton = document.getElementById("loginButton");
  const loginWelcome = document.querySelector(".login_welcome");
  const OwnerButton = document.getElementById("OwnerButton");
  const forOwner = document.querySelector(".for_owner");
  const PurchaseBtn = document.getElementById("online_sell_button");
  const PurchaseContent = document.querySelector(".purchase_online");
  const faqBMWContent = document.querySelector('.faq_BMW');
  const faqBmwButton = document.getElementById('faq_bmw_btn');


  loginButton.addEventListener("click", function () {
    // Close other tabs before opening the login tab
    forOwner.style.display = "none";
    PurchaseContent.style.display = "none";
    faqBMWContent.style.display = "none";

    // Toggle the display of the login_welcome div
    loginWelcome.style.display =
      loginWelcome.style.display === "none" ? "block" : "none";
  });

  OwnerButton.addEventListener("click", function () {
    // Close other tabs before opening the owner tab
    loginWelcome.style.display = "none";
    PurchaseContent.style.display = "none";
    faqBMWContent.style.display = "none";
    
    forOwner.style.display =
      forOwner.style.display === "none" ? "block" : "none";
  });

  PurchaseBtn.addEventListener("click", function () {
    // Close other tabs before opening the purchase tab
    loginWelcome.style.display = "none";
    forOwner.style.display = "none";
    faqBMWContent.style.display = "none";

    PurchaseContent.style.display =
      PurchaseContent.style.display === "none" ? "block" : "none";
  });
       faqBmwButton.addEventListener('click', function(){
       loginWelcome.style.display = "none";
        forOwner.style.display = "none"; 
        PurchaseContent.style.display = "none";
       
       faqBMWContent.style.display =
           faqBMWContent.style.display === 'none' ? 'block' : 'none';
   });

});
