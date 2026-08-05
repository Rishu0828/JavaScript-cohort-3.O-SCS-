/*
// delay 3s ke bad chalao


setTimeout(function() {
    // alert("3 seconds have passed!");
    console.log("3 seconds have passed! using setTimeout");
}, 3000);



// har 1s ke bad chalao
setInterval(function() {
    console.log("1 second has passed! using setInterval");
}, 1000);

*/

// setInterval(function () {
//   console.log("This message is displayed every 1 second.");
// }, 1000);

// setTimeout(function () {
//   clearInterval();
//   console.log("Interval stopped after 5 seconds.");
// }, 5000);

// PROMISE (asynchronous programming ke liye use hota hai jo future me complete hoga ya fail hoga )

// let p1  = new Promise(function(resolve, reject) {
//     let a = 1 + 1;
//     if (a == 2) {
//         resolve("Success!"); // promise fulfilled
//     } else {
//         reject("Failed!"); // promise rejected
//     }
// });

// p1.then(function(message) {
//     console.log("This is in the then: " + message);
// }).catch(function(message) {
//     console.log("This is in the catch: " + message);
// });

// let a1 = new Promise(function (resolve, reject) {
//   console.log("Promise is being executed...");
//  let result = true; // change this to false to see the reject case
//   setTimeout(function () {
//     if (result) {
//       console.log("Promise resolved successfully!");
//       resolve()
//     } else {
//       console.log("Promise rejected!");
//       reject();
//     }
//   }, 2000);
// });

// a1.then(function () {
//   console.log("This is in the then: Promise fulfilled.");
// }).catch(function () {  console.log("This is in the catch: Promise rejected.");
// }).finally(function () {
//   console.log("This is in the finally: Promise has been settled (either fulfilled or rejected).");
// });

/********************************************** */

// let myOrder = new Promise(function (resolve, reject) {
//   console.log("Placing order...");

//   let orderPlaced = true; // change this to false to see the reject case

//   setTimeout(function () {
//     if (orderPlaced) {
//       console.log("Order placed successfully!");
//       resolve("Order details: 1 pizza, 2 burgers");
//     } else {
//       console.log("Failed to place order.");
//       reject("Error: Unable to place order.");
//     }
//   }, 3000);
// });

// myOrder.then(function (orderDetails) {
//   console.log("Order fulfilled Make a Payment for your order: " + orderDetails);

//   return new Promise(function (resolve, reject) {
//     let paymentSuccessful = true; // change this to false to see the reject case
//     setTimeout(function () {
//       if (paymentSuccessful) {
//         console.log("Payment processed successfully!");
//         resolve();
//       } else {
//         console.log("Payment failed.");
//         reject("Error: Payment processing failed.");
//       }
//     }, 5000);
//   })
//     .then(function () {
//       console.log("Payment successful! Your order is Diliverd.");
//     })
//     .catch(function (error) {
//       console.log("Order rejected: " + error);
//     })
//     .finally(function () {
//       console.log("Order process completed (either fulfilled or rejected).");
//     });
// });

/******************************************** */

// let response = fetch("https://jsonplaceholder.typicode.com/posts");

// response
//   .then(function (res) {
//     console.log("DATA AA GAYA API SE");
//     return res.json();
//   })
//   .then(function (data) {
//     console.log("Data received from API:", data);
//   })
//   .catch(function (error) {
//     console.log("Error fetching data from API:", error);
//   });

async function fetchData() {
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");

    let data = await response.json();

    data.forEach(function (name) {
      console.log(name.title);
    });
  } catch (error) {
    console.log(error + " fetching  me problem hai ");
  }
}

fetchData();
