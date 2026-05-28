let notas = [6, 8, 7, 9, 10];  // cria um array com 5 notas

let soma = 0; // Variável para guardar a soma das notas

for (let nota of notas) {  // Percorrendo o array e somando todas as notas
  soma += nota;
}

let media = soma / notas.length; // Calculando a média das notas

let acimaDe7 = 0; // Contador para saber quantas notas são maiores que 7

for (let nota of notas) { // Novo loop para contar quantas notas são maiores que 7
  if (nota > 7) {
    acimaDe7++;
  }
} // Mostrando os resultados

console.log("Média das notas: " + media);
console.log("Notas acima de 7: " + acimaDe7);