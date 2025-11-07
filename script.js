let button = document.getElementById("click")
let count = 0;


function btnPressed(){
    count++;
    document.getElementById("clicks").innerText = count;
     document.querySelector("button").innerHTML = "CLICKED!";
};



function DinnerSplitTotal () {
    const total = Number(document.getElementById("total").value);
    const tip = Number(document.getElementById("tip").value);
    const people = Number(document.getElementById("people").value);

    const output = document.getElementById("output");

    if (people <= 0) {
      output.innerText = "—";
      return;
    }

    if (isNaN(total) || isNaN(tip) || isNaN(people)) {
      output.innerText = "0.00";
      return;
    }

    const tipcount = (total + tip) / people;
    output.innerText = tipcount.toFixed(2);
  }

  document.getElementById("total").addEventListener("input", DinnerSplitTotal);
  document.getElementById("tip").addEventListener("input", DinnerSplitTotal);
  document.getElementById("people").addEventListener("input", DinnerSplitTotal);



  function quoteBtnPressed() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = quotes[randomIndex];
    document.getElementById('quoteoutput').textContent = quote
 }

 document.getElementById('purple-button').addEventListener('click', quoteBtnPressed);

  const quotes = [
    "I'm not arguing; I'm just explaining why I'm right.",
    "The problem with kleptomaniacs is that they always take things literally.", 
    "I have often regretted my speech, never my silence.",
    "The greatest threat towards the future is indifference.",
    "If I were two-faced, would I be wearing this one? - Abraham Lincoln (1809-1865)",
    "The greatest enemy of knowledge is not ignorance, it is the illusion of knowledge. - Stephen Hawking (1942-)",
    "Imitation is the sincerest form of television. - Fred Allen (1894-1956)"
  ];


  let productArray = [];

  function addProduct(event) {
    if (event) event.preventDefault();

    const inputField = document.getElementById("product");
    const input = inputField.value.trim();
    const listoutput = document.getElementById("listoutput");

    if (input === "") {
      alert("Please input an item");
      return false;
    }

    const newProduct = { productName: input };
    productArray.push(newProduct);
    inputField.value = "";

    renderList();
  }

  function renderList() {
    const listoutput = document.getElementById("listoutput");
    listoutput.innerHTML = "";

    productArray.forEach((item, index) => {
      const newDiv = document.createElement("div");
      newDiv.classList.add("product-item");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.completed;

      checkbox.addEventListener("change", function () {
        productArray[index].completed = checkbox.checked;
        renderList();
      });

    const text = document.createElement("span");
      text.textContent = item.productName;
      if (item.completed) {
        text.classList.add("completed");
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");

      deleteBtn.addEventListener("click", function () {
        productArray.splice(index, 1); 
        renderList();
      });
      
        newDiv.appendChild(checkbox);
        newDiv.appendChild(text);
        newDiv.appendChild(deleteBtn);
        listoutput.appendChild(newDiv);
    });
  }



function clockUpdate() {
  const current = new Date();
  const hours = String(current.getHours()).padStart(2, '0');
  const mins = String(current.getMinutes()).padStart(2, '0'); 
  const seconds = String(current.getSeconds()).padStart(2, '0');

  const timeString = `${hours}:${mins}:${seconds}`;
  document.getElementById('clock').textContent = timeString;
} 

setInterval(clockUpdate, 1000);
clockUpdate();