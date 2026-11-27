const button = document.querySelector("#btn");
const list = document.querySelector('#list')

button.addEventListener('click', () => {
    const li = document.createElement('li')
    li.textContent = "$$$$$$$$$"
    list.append(li)
})

if ("5" === 5) {
    console.log("equal")
} else {
    console.log('not equal')
}

