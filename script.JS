var myform = document.getElementById("myForm");
var myinput = document.getElementById("myinput");
var myitem = document.getElementById("myitem");

myform.addEventListener("sumbmit", function(event){event.preventDefault();
createitem(myinput.value);
})

function createItem(inputItems) {
    var items = `<li>${inputItems} <button onclick="deleteItem(this)">Delete</button></li>`;
    myitem.insertAdjacentHTML("beforeend", items)
    myinput.value = "";
    myinput.focus();
}

function deleteElement(ElementToDelete) {
    ElementToDelete.parentElement.remove();
}