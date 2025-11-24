import readline from 'readline'

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// * Pide al usuario que ingrese 3 nombres separados por espacio. Usa for para mostrarlos uno por uno.
rl.question('Ingresa tres nombres divididos por un espacio, ejemplo: Juan Pedro Alexander ', (nombres) => {
    const array = nombres.split(' ');
    for (let i = 0; i < array.length; i++) {
        console.log(`Nombre ${i + 1}: ${array[i]}`);
    }
    rl.close();
});
