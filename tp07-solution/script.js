console.log("Le script est chargé !");

let button = document.querySelector('#add-btn')
let list = document.querySelector('#task-list')

button.addEventListener('click', function() {
    let text = document.getElementById('task-input').value.trim();
    if (text !== '') {
        let li = document.createElement('li')
        li.textContent = text
        list.append(li);

    } else {
        alert('Text vide !!')
        return;
    }
})
