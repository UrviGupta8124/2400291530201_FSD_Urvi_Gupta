// sha256 most secure hashing algorithm.

const crypto = require('crypto');

const password = "mysecretpassword";
const hash = crypto.createHash('sha256').update(password).digest('hex');
console.log("Hashed password: ", hash);
console.log("Original password: ", password);

//createHash("sha256") - create hash engine. creates a hash object using the SHA-256 algorithm.
// update(password) - put data into engine. we can call update multiple times to add more data to the hash.
// digest("hex") - get the final hash value in hexadecimal format. this is the output of the hashing process. it is a fixed-length string that represents the hashed value of the input data.

//Generatesc cryptographically storng random variable.
const token = crypto.randomBytes(16).toString('hex');
console.log("Reset link:", token); //forget password link, email verification.

///Modern, secure password hashing
crypto.scrypt("password", "salt", 64, (err, derivedKey) => {
    if(!err) {
        console.log("Derived key: ", derivedKey.toString('hex'));
    }
});

//Modern, secure passord hashing
//salting- pass+salt
//salting of extra no of bits. pass ke sath hi aur no of bits add kaeri taki pass aur badi hojaye, secure ho jaye aur then uski hashing kari
//normal pass + fixed no of bits ka salt- this combined pass is then hashed.
//salting is slow.
//pass ke original value me aur bits append kar raha hai for more security.
//hashing is one way. cannot retrieve original pass from hash value.
