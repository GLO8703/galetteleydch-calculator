const display = document.getElementById("display"); //on recupere  le display 

function insert(input){ //on concatene pour faire la construction d'expression
    display.value += input;
}

function toggleSign(){
    display.value = - display.value;
}

function clearDisplay(){
    display.value = "";
}

function Del(){
    display.value = display.value.slice(0,-1);
}

function calculate(){
    try{
        display.value = eval(display.value)
    }
    catch(error){
        display.value = "error";
        setTimeout(cleardisplay,1500);
    }

    function sqrt(){
        let value = parseFloat (display.value); //parsefloat garantit qu'on manipuleun nombre et non du texte

        if(value < 0 ){
            display.value = "erreur";
        } else{
            display.value = Math.sqrt(value)
        }
    }
}