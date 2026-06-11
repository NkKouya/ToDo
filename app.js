const input = document.getElementById("input");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");

addBtn.addEventListener("click", function(){
    const text = input.value;

    if (text === "") return;

    const li = document.createElement("li");
    li.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "削除";
    deleteBtn.addEventListener("click", function(){
        list.removeChild(li);
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);

    input.value = "";
});