import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function recorrido(a) {
    for (let i = 1; i <= 10; i++) {
        console.log(`${a} x ${i} = ${a * i}`);
    }
}

rl.question('ingresa un numero de la tabla de multiplicar por ejemplo la tabla del 2: ', (tbNumber) => {
    let number = Number(tbNumber);
    recorrido(number);
    rl.close();
});