const container = document.getElementById("container")
const input = document.createElement("input")
container.appendChild(input)

const button = document.createElement("button")
button.innerText = "Add Item"

const clearBtn = document.createElement("button")
clearBtn.innerText = "Clear All"

const ul = document.createElement("ul")

container.appendChild(button)
const counter = document.createElement("p")
counter.innerText = "Total Items: 0"



container.appendChild(clearBtn)
container.appendChild(ul)
container.appendChild(counter)

button.addEventListener("click", function () {

    if(input.value === ''){
        alert('Item cannot be empty')
        return
    }

    const li = document.createElement("li")
    li.innerText = input.value

    ul.appendChild(li)
    input.value = ''

    updateCounter()
})

ul.addEventListener("click", function (event) {
    if (event.target.tagName === "LI") {
        event.target.remove()
        updateCounter()
    }
})

ul.addEventListener("dblclick", function (event) {
    if (event.target.tagName === "LI") {
        event.target.classList.toggle("completed")
    }
})

clearBtn.addEventListener("click", function () {
    ul.innerHTML = ""
    updateCounter()
})

function updateCounter() {
    counter.innerText = "Total Items: " + ul.children.length
}