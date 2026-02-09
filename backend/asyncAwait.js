// async function showBookDetails(){
//     const book = await getBook(); //await keyword is used to wait for the promise returned by getBook() to resolve before proceeding to the next line of code.
//     console.log(book); //jab book ready ho jaye tabhi ye line execute hogi

//     const author = await getAuthor(book); //jab author ready ho jaye tabhi ye line execute hogi
//     console.log(author);

//     const publisher = await getPublisher(author); //jab publisher ready ho jaye tabhi ye line execute hogi
//     console.log(publisher);
// }

// showBookDetails();


//async await code

function getBook() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Math Book");
    }, 2000);
  });
}

function getAuthor(book) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Author of " + book + " is John Doe");
    }, 2000);
  });
}

function getPublisher(author) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Publisher of " + author + " is XYZ Publishing");
    }, 2000);
  });
}

async function showBookDetails() {
  const book = await getBook();
  console.log(book);

  const author = await getAuthor(book);
  console.log(author);

  const publisher = await getPublisher(author);
  console.log(publisher);
}

showBookDetails();