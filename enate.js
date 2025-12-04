const mycheckBox = document.getElementById("mycheckBox");
const visaBtn = document.getElementById("visaBtn");
const mastercardBtn = document.getElementById("mastercardBtn"); // Fixed: Removed extra space
const paypalBtn = document.getElementById("paypalBtn");
const mysubmit = document.getElementById("mysubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mysubmit.onclick = function () {
    // Check subscription status
    if (mycheckBox.checked) {
        subResult.textContent = "You are subscribed!";
    } else {
        subResult.textContent = "You are NOT subscribed!";
    }

    // Check selected payment method
    if (visaBtn.checked) {
        paymentResult.textContent = "You are paying with Visa";
    } else if (mastercardBtn.checked) {
        paymentResult.textContent = "You are paying with Mastercard";
    } else if (paypalBtn.checked) {
        paymentResult.textContent = "You are paying with PayPal";
    } else {
        paymentResult.textContent = "You must select a payment type";
    }
};