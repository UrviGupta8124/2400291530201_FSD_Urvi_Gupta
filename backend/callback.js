//callback, promises, asym-await
//javascript- non blocking, asynchronous language meaning it can handle multiple operations at the same time without waiting for any one operation to complete before starting the next one.
// This is achieved through the use of callbacks, promises, and async-await, which allow developers to write code that can perform tasks concurrently without blocking the main thread of execution.
//callback(): to write time taking function in javascript-> getBook(){}: khuse na kaam karke dusre se kaam karyega
// to search a book in library for ex maths book, it will take 2 min to serach as it is time taking function
//without callback


// function getBook(){
//     setTimeout(()=>{
//         return "Maths Book";
//     },2000);
// }

//immediately book nahi milegi so ans not defined
//isko directlt ye task assign na karke hum callback function pass karte hai kyuki ye time taking function hai aur hum chahte hai ki jab ye function complete ho jaye tabhi hum uska result use karein.
// function getBook(callback){
//     setTimeout(()=>{
//         const book = "Maths Book";
//         callback(book); //callback function ko call karte hai jab book ready ho jaye 
//     },2000);
// }

//calalback is function jo hum dusre function ko as an argument assign karte hai, real world me backend exscute callaback kar raha hoga.

// getBook(function(book) {
//     console.log(book); //jab book ready ho jaye tabhi ye line execute hogi
// });
//isse event handler ko pata hai ki jab book ready ho jaye tabhi usko use karna hai, isse hum asynchronous programming kehte hai, kyuki humne getBook function ko call kiya aur uske baad humne callback function pass kiya, jab getBook function complete ho jaye tabhi callback function execute hoga.













//without callback 

// function getBook() {
//   setTimeout(() => {
//     return "Math Book";
//   }, 2000);
// }

// let book = getBook();
// console.log(book);


//using callback to get the book 

// function getBook(callback) {
//   setTimeout(() => {
//     callback("Math Book");
//   }, 2000);
// }

// getBook(function(book) {
//   console.log(book);
// });


// callback hell example

function getBook(callback) {
  setTimeout(() => {
    callback("Math Book");
  }, 2000);
}  


function getAuthor(book, callback) {
  setTimeout(() => {
    callback("Author of " + book + " is John Doe");
  }, 3000);
}

function getPublisher(author, callback) {
  setTimeout(() => {
    callback("Publisher of " + author + " is ABC Publishing");
  }, 5000);
}



getBook(function(book) {
  console.log(book);
  getAuthor(book, function(author) {       
    console.log(author);
    getPublisher(author, function(publisher) {
      console.log(publisher);
    });
  });
});



