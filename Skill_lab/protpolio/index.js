let textdiv  = document.getElementById('changetext')
let inputs = ["Devoloper!" , 'Programming!', "Photographer!"]
var i=0;
console.log(textdiv.innerText)
setInterval(() => {
    textdiv.innerHTML = inputs[i];
    console.log(inputs[i]);
    if(i==inputs.length-1){
        i =0
    }
    else
    i++
console.log(i);

}, 5000);