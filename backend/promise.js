//promosies 3 states: pending, fulfilled, rejected
//pending: jab promise create hota hai tabhi wo pending state me hota hai, iska matlab hai ki promise abhi complete nahi hua hai aur na hi reject hua hai.
//fulfilled: jab promise successfully complete ho jata hai tabhi wo fulfilled state me chala jata hai, iska matlab hai ki promise ka result available hai aur hum usko use kar sakte hai.
//rejected: jab promise complete nahi hota hai aur koi error aata hai tabhi wo rejected state me chala jata hai, iska matlab hai ki promise ka result available nahi hai aur hum usko use nahi kar sakte hai, balki hume error handle karna hota hai.
//.then() -> fulfilled state me execute hota hai, .catch() -> rejected state me execute hota hai, .finally() -> chahe promise fulfilled ho ya rejected ho, ye block hamesha execute hota hai, isme hum cleanup code likh sakte hai jo hamesha run hona chahiye chahe promise ka result kuch bhi ho.
//promise solved the problem of callback hell, jisme hum nested callbacks ka use karte hai, jisse code readability aur maintainability me problem hoti hai, promises ke use se hum asynchronous code ko likh sakte hai jo readable aur maintainable hota hai.

//Functions return Promises

function getBook() {
  return new Promise((resolve,reject) => {
    setTimeout(() => {
      resolve("Math Book");
    }, 2000);
  });
}

function getAuthor(book) {
  return new Promise((resolve,reject) => {
    setTimeout(() => {
      resolve("Author of " + book + " is John Doe");
    }, 2000);
  });
}

function getPublisher(author) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Publisher of " + author + " is ABC Publishing");
    }, 2000);
  });
}

// Step 2: Promise chaining (NO callback hell)

getBook()
  .then((book) => {
    console.log(book);
    return getAuthor(book);
  })
  .then((author) => {
    console.log(author);
    return getPublisher(author);
  })
  .then((publisher) => {
    console.log(publisher);
  })
  .catch((error) => {
    console.log("Error:", error);
  }).finally(() => {
    console.log("All operations completed");
  });