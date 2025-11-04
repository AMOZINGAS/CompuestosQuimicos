
function reaccion(compuestos) {
    
    //pila sera nuestra cadena final sin reacciones
    const pila = [];

    //recorremos cada compuesto como c
    for (const c of compuestos) {

        //compara si la pila esta vacia y depsues si el compuesto
        //es iguala al anterior
        if (pila.length > 0 && pila[pila.length - 1] === c) {
            
            //si es asi los eliminamos
            pila.pop();

        } else {

            // si la pila esta vacia, agrega el elemento o si
            //no se encontro otro par igual
            pila.push(c);
        }
    }

    // unimos como string la cadena y la regresamos
    return pila.join('');
    
}


console.log(reaccion("zxxzoz"));
console.log(reaccion("abcdd"));
console.log(reaccion("zzz"));
console.log(reaccion("a"));