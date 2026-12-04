var choice = prompt("Welcome Area Calculator. \nPlease enter your choice: \n1. Circle \n2. Rectangle \n3. Triangle \n4. Parallelogram");

if (choice == "1") {
    var a = prompt('Enter the length');
    var b =  prompt('Enter the breadth');
    var results =Number(a) * Number(b);
    alert("The area is: " + results);
}

if (choice == "2") {
    var h = prompt('Enter the height');
    var b = prompt('Enter the base');
    var results = Number(h) * Number(b);
    alert("The area is: " + results);
}