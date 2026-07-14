function aplicarTaxa(valor, taxa = 0.5) {
    return valor * (1 + taxa);
}
console.log(aplicarTaxa(4, 2))