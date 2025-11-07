
let button = document.getElementById("click") /*Set the varble for the button using let in case I needed to change it later*/
let count = 0;/*Resents the varable count each time the page is refreshed*/

/*Challenge 1 */
function btnPressed(){/*Function name*/
    count++; /* Adds one to the origonal number*/
    document.getElementById("clicks").innerText = count; /*Thkis replaces the number in the html file to display the number of clicks*/
     document.querySelector("button").innerHTML = "CLICKED!";/*Changes the button to show that it has been clicked*/
};


/*Challenge 2 */
function DinnerSplitTotal () {
    const total = Number(document.getElementById("total").value);
    const tip = Number(document.getElementById("tip").value);
    const people = Number(document.getElementById("people").value);/*Created all the varables from the bloxes provied in the html file. */

    const output = document.getElementById("output");/*Created a varable for the output*/


    if (people <= 0) {/*This checkes to make sure that there is at least a number entered for the people*/

      output.innerText = "—";
      return;
    }

    if (isNaN(total) || isNaN(tip) || isNaN(people)) { /*This checks to make sure there is a varable for each and if there is nothing then the output will be 0.*/
      output.innerText = "0.00";
      return;
    }

    const tipcount = (total + tip) / people; /*Takes the total and tip, adds them then divids it by the number of people*/
    output.innerText = tipcount.toFixed(2);
  }

  document.getElementById("total").addEventListener("input", DinnerSplitTotal); 
  document.getElementById("tip").addEventListener("input", DinnerSplitTotal);
  document.getElementById("people").addEventListener("input", DinnerSplitTotal);/*Liseners to update what number has been entered to give real life informatoin back.*/



/* Challenge 3*/
  function quoteBtnPressed() {
    const randomIndex = Math.floor(Math.random() * quotes.length);/*Sets the const for randome quotes by hosing a randome quote from provided quotes.*/
    const quote = quotes[randomIndex]; /*sets the varble to the randomized quote.*/
    document.getElementById('quoteoutput').textContent = quote /*sets the space on the html page to the chosen quote*/
 }

 document.getElementById('purple-button').addEventListener('click', quoteBtnPressed); /*Checks to see if the button was pressed and gives a new quote each time.*/

  const quotes = [
    "I'm not arguing; I'm just explaining why I'm right.",
    "The problem with kleptomaniacs is that they always take things literally.", 
    "I have often regretted my speech, never my silence.",
    "The greatest threat towards the future is indifference.",
    "If I were two-faced, would I be wearing this one? - Abraham Lincoln (1809-1865)",
    "The greatest enemy of knowledge is not ignorance, it is the illusion of knowledge. - Stephen Hawking (1942-)",
    "Imitation is the sincerest form of television. - Fred Allen (1894-1956)"
  ];/*Quotes*/

/*Challenge 4*/
  let productArray = []; /*Sets varable to blank*/

  function addProduct(event) {
    if (event) event.preventDefault(); 

    const inputField = document.getElementById("product");
    const input = inputField.value.trim();
    const listoutput = document.getElementById("listoutput"); /*Sets all the varables taken from the html*/

    if (input === "") { /*Sends an alert if the area is blank.*/
      alert("Please input an item");
      return false;
    }

    const newProduct = { productName: input };
    productArray.push(newProduct);
    inputField.value = ""; /*Definds the product and adds to the list in a new spot*/

    renderList(); /*Keeps the page from reloading each time the button is presse.*/
  }

  function renderList() {
    const listoutput = document.getElementById("listoutput");
    listoutput.innerHTML = "";

    productArray.forEach((item, index) => {
      const newDiv = document.createElement("div");
      newDiv.classList.add("product-item");  /* adds a new box area for each*/

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.completed;/* adds a check box to check of items*/

      checkbox.addEventListener("change", function () {
        productArray[index].completed = checkbox.checked;
        renderList(); /*sends a signal to style sheet to show it has been changed.*/
      });

    const text = document.createElement("span");
      text.textContent = item.productName;
      if (item.completed) {
        text.classList.add("completed"); /* addds a class to how the item has been checked off and adds to its own list*/
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");/* adds a button to delete the item*/

      deleteBtn.addEventListener("click", function () {
        productArray.splice(index, 1); 
        renderList();
      });
      
        newDiv.appendChild(checkbox);
        newDiv.appendChild(text);
        newDiv.appendChild(deleteBtn);
        listoutput.appendChild(newDiv); /* adds all the new divs*/
    });
  }


/* Challenge 5*/
function clockUpdate() {
  const current = new Date(); /* sets a varable to be used later.*/
  const hours = String(current.getHours()).padStart(2, '0');
  const mins = String(current.getMinutes()).padStart(2, '0'); 
  const seconds = String(current.getSeconds()).padStart(2, '0');/*Sets each varable to gather the corrent time to display*/

  const timeString = `${hours}:${mins}:${seconds}`; /*Strings the varbles with the updated time togeather*/
  document.getElementById('clock').textContent = timeString;/*Displays the time on html*/
} 

setInterval(clockUpdate, 1000); /*Updates the time each second*/

clockUpdate(); /*Stops the page from reloding each time it is displayed*/
