import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// *Mostrar solo números impares entre 1 y 50

function showOddNumbers() {
    for (let i = 1; i <= 50; i++) {
        if(i%2 ==! 0){
            console.log(`${i}`);
        }
    }
    console.log('todos estos numero son impares');
    
}

rl.question('presiona enter para poder ver todos los numero impares desde el 1 hasta el 50 ', ()=>{
    showOddNumbers()
    rl.close()
});