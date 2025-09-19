// função base (principal)
function calcular() {
    // pegar os valores digitados pelo user
    let custo = parseFloat(document.getElementById('custo').value);
    let preco = parseFloat(document.getElementById('preco').value);

    // validando os valores
    if (isNaN(custo) || isNaN(preco) || custo <= 0 || preco <= 0){
        document.getElementById('resultado').innerHTML = 'Digite um valor válido!';
        return;
    }

    // calculando o lucro
    let lucro = preco - custo;

    // calcular markup
    let markup = preco / custo;

    // calcular margem de lucro em %
    let margem = (lucro/preco) * 100;

    let cor;
    if (margem < 20) {
        cor = 'red';
    } else if (margem >= 20 && margem <= 40) {
        cor = 'orange';
    } else {
        cor = 'green';
    }

    // resultado final e formatado
    document.getElementById('resultado').innerHTML = `
        Lucro: R$ ${lucro.toFixed(2)} <br>
        Markup: ${markup.toFixed(2)}x <br>
        Margem de Lucro: ${margem.toFixed(2)}%
    `;
    document.getElementById('resultado').style.color = cor;
}