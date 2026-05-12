/* Este arquivo possui somente a finalidade de contribuir para a compreensão de lógica de programação
aplicada a Javascript, não integrando a totalidade do projeto */

var perfil; //Declaração de variável
perfil = "docente"; //Atribuição de valor a variavel

//Inicialização da viavel (declara e atribui de uma vez só)
var email = "pamela.cpsilva@sp.senac.br";

var cracha = "1049682";
var cargaHoraria = 40;
var dias = 5;
var resultado;
var funcionárioAtivo = true;


//A informação exige alocação na memória; então, a partir de um tipo da informação, pode-se indicar se ela exigirá menos
// ou mais capacidade de alocação
// Tipo da variáveis: 
// string -> armazena uma cadeia de caracteres
// number -> armazena números com finalidade de operacoes aritmeticas
// boolean -> armazena valor true ou false

console.log("Dados dos Funcionários\n");
console.log("Perfil do funcionário: " + perfil);
console.log("O tipo da variável perfil é: " + typeof(perfil));

function calcularCargaHorariaDiaria(cargaHoraria, dias) {
    resultado = cargaHoraria/dias;
    return resultado;
}

calcularCargaHorariaDiaria(cargaHoraria, dias);
console.log("A carga horária por dia é o resultado de " + cargaHoraria + "horas dividido " +
    "por " + dias + " dias = " + resultado + " horas");




// ATIVIDADE

console.clear();

var nome = "Seu nome";
var email = "seu@email.com";
var data = "2026-04-15T10:30";

var medicamento = "Dipirona";
var dosagem = 500;
var dosesDia = 3;

console.log(nome, typeof(nome));
console.log(email, typeof(email));
console.log(data, typeof(data));
console.log(dosagem, typeof(dosagem));
console.log(dosesDia, typeof(dosesDia));

var resultado;
function calcularDosagem(dosagem, dosesDia) {
    resultado = dosagem * dosesDia;
    return resultado;
}

calcularDosagem(dosagem, dosesDia);

console.log("=== RESULTADO ===");
console.log("Usuário: " + nome);
console.log("Medicamento: " + medicamento);
console.log("Data: " + data);
console.log("Total por dia: " + resultado + " mg");


console.log(
    `
    Nome do medicamento: ${nomeMedicamento}\in
    Dosagem: ${dosagem}
    `
)
