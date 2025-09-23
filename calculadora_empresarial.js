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

    // definir classe de cor para a margem
    let classeMargem;
    if (margem < 20) {
        classeMargem = 'ruim';
    } else if (margem >= 20 && margem <= 40) {
        classeMargem = 'media';
    } else {
        classeMargem = 'boa';
    }

    // Montar os cards de resultado
  document.getElementById("resultado").innerHTML = `
    <div class="card lucro">💰 Lucro: R$${lucro.toFixed(2)}</div>
    <div class="card markup">📈 Markup: ${markup.toFixed(2)}x</div>
    <div class="card margem ${classeMargem}">📊 Margem de Lucro Real: ${margem.toFixed(2)}%</div>
  `;
}
