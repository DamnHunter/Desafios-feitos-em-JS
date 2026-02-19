function precisodenadine(nume){
    let armazem;
    for(let i = 0; i<2; i++){
        for (let j = 2; j != 0; j--){
            if (nume[i] > nume[j]){
                armazem = nume [i];
                nume[i] = nume[j]
                nume[j] = armazem;
            }
        }
    }
    alert(`${nume}`)
}
