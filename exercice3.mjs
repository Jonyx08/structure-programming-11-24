import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// * Mostrar una secuencia de números del 10 al 100 aumentando de 10 en 10

function aumentandoI(){
    for (let i = 10; i <= 100; i = i + 10) {
        let numero = i
        const num = String(numero)
        console.log(num);
    }
}

rl.question('presiona enter para poder ver los numeros del 10 al 100 de 10 en 10 ', ()=>{
    aumentandoI()
    rl.close()
});

