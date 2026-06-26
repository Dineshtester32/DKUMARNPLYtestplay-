//concatenation 

function plus_cancat_value(first_name,second_name) {

// let first_name= "Dinesh"
// let second_name = "Kumar"

//Using + operator

let concat =  first_name + " "+second_name
console.log("Using + operator: " + concat);

//Using concat() method
let concat1 = first_name.concat(" ",second_name)
console.log("Using concat() method: " + concat1);

//Using template literals
let concat2 = `${first_name} ${second_name}`
console.log("Using template literals: " + concat2);


}
plus_cancat_value( "Dinesh", "Kumar" )


/////////////////////////////////////////////////////////////////

/*
Understand how to reverse a string
and check for palindromes in JavaScript by manipulating strings
and using conditional logic.
*/

function reverseString() {

    //Set the string to be reversed

    const S =" Today I will make it happen"; 

    //using split() to split the string into an array of words

   let Word = S.split(" ");
   // store the reversed string in a variable

    let reserse = ''
// using a for loop to iterate through the array of words in reverse order
    for (let i = Word.length - 1; i >= 0; i--) {

        // add the current word to the reversed string variable, followed by a space
        reserse +=  Word[i] + " ";
       
    }       

    // print the reversed string to the console
    console.log("Reversed string:", reserse.trim());
//check is palindrome or not
if (S === reserse) {
    console.log("The string is a palindrome."); 
    } else {
    console.log("The string is not a palindrome.");
} }
reverseString();



//option 2 make the code more simple and easy to understand

let str = "Hello, World!";

//using reverse() and join() methods

// Split is using to split the string into an array of words, reverse() is used to reverse the order of the words in the array, and
//  join() is used to join the reversed array back into a string.

let reversedStr = str.split(" ").reverse().join("");
console.log("Reversed string:", reversedStr);

