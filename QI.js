const calcular = document.getElementById('calcular');

function QI(){
    const nome = document.getElementById('nome').value;
    const idadeMental = document.getElementById('idadeMental').value;
    const idadeCronologica = document.getElementById('idadeCronologica').value;
    const resultado = document.getElementById('resultado');

    if(nome !==''&& idadeMental !==''&& idadeCronologica !==''){
        
       const valorQI = ((idadeMental / idadeCronologica) * 100).toFixed(1);

       let classificacao = '';
       if(valorQI < 70){
        classificacao = 'Debilidade Mental';
       
        }else if(valorQI < 80){
        classificacao = 'Limítrofe (Debilidade mental fronteiriça).';
    
        }else if(valorQI < 110){
        classificacao = 'Inteligência Normal';
    
        }else if(valorQI < 120){
        classificacao = 'Inteligência Superior';

        }else if(valorQI < 140){
        classificacao = 'Inteligência muito Superior.';
    
        }else {
        classificacao = 'Inteligência Genial (Superdotação).';
        }
        resultado.textContent = `${nome} seu QI é ${valorQI} e você está ${classificacao}`;
    }
    else{
        resultado.textContent = 'Preencha todos os campos';
    }
}
calcular.addEventListener('click', QI);