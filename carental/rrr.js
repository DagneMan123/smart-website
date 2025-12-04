// Variables
var greeting = 'Welcome'; // Corrected spelling
var customName = 'dagne';
var messageBoard = 'Ebakotn Yemigezutn eka tizaz lknet yaregagtu';

// Concatenate strings
var welcomeMessage = greeting.concat(" ", customName, " ", messageBoard); // Corrected variable name and concatenation

// Update the greeting
var elGreeting = document.getElementById('greeting');
elGreeting.textContent = welcomeMessage;

// Item details
var items = 'Enjera';
var count = 5;
var priceperItem = 6; // Added 'var' for consistency
var totalprice = count * priceperItem;

// Update item details in the DOM
var elItems = document.getElementById('items');
elItems.textContent = items;

var elCount = document.getElementById('count');
elCount.textContent = count;

var elPrice = document.getElementById('price');
elPrice.textContent = "$" + priceperItem;

var elTotal = document.getElementById('total');
elTotal.textContent = "$" + totalprice;

// Payment function
function makePayment() { // Corrected function name to camelCase
  var txt;
  var confirmBox = confirm('Are you sure you want to make the payment?'); // Corrected confirm message
  if (confirmBox === true) {
    txt = 'Payment completed! Thank you.'; // Corrected success message
  } else {
    txt = 'Payment canceled!'; // Corrected cancel message
  }
  document.getElementById('output').textContent = txt; // Update the output message
}