function Palindrome(mystring) {
    //in case if any special characters or spaces are given in input that has to be removed
    var input = mystring.replace(/[^A-Z0-9]/ig, "").toLowerCase();

    //to check palindrome or not the string needs to be reversed so we are reversing it by splitting and joining it 
    var reversed = input.split("").reverse().join("");

    //checking for palindrome 
    if (input === reversedInput) {
        document.write("<div>" +mystring+ " is a Palindrome</div>");
    } else {
        document.write("<div>" +mystring+ " is not a Palindrome</div>");
    }
}

//invoking fuction
Palindrome("madam")