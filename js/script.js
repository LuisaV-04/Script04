function alteraFundo(){
    const fundo = document.body;
    fundo.style.backgroundColor = fundo.style.backgroundColor === "black" ? "blue" : "black";
}

let valor = 0;
let valor2 = 0;
document.addEventListener("keydown", (e)=>{
    console.log(e.key);

    const quad = document.getElementById("quad");
    

    if(e.key === "ArrowRight"){
        valor += 10;
        quad.style.left = valor +"px";
    }

    if(e.key === "ArrowLeft"){
        valor -= 10;
        quad.style.left = valor +"px";
    }

    if(e.key === "ArrowUp"){
        valor2 -= 10;
        quad.style.top = valor2 +"px";
    }
    
    if(e.key === "ArrowDown"){
        valor2 += 10;
        quad.style.top = valor2 +"px";
    }

    alteraFundo();

});

//Exercício 01
const btn = document.getElementById("btn");
btn.addEventListener("click", ()=>{
    const corFundo = document.body;
    corFundo.style.backgroundColor = corFundo.style.backgroundColor === "black" ? "blue" : "black";
});

//Exercício 02
const btnSoma = document.getElementById("somaValores");

btnSoma.addEventListener("click",() =>{
    const valor1 = parseInt(document.getElementById("valor1").value);
    const valor2 = parseInt(document.getElementById("valor2").value);

    let soma = (valor1 + valor2);

    alert("O resultado da soma é: " + soma);
});