

let btn = document.querySelector('#hello')


btn.addEventListener('click', function() {

    let e = document.createElement('p')
    e.innerText = "Hello World"
    // <p>Hello World</p>
    
    let output = document.querySelector('#output')
    output.append(e)

})

