//Exemplo async/await - 6 linhasCaderno pag.85

async function buscarCep(cep) {
  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const dados = await resposta.json();
    console.log(`Cidade: ${dados.localidade}, Estado: ${dados.uf}.`);
  } catch (err) {
    console.log(`Ocorreu um erro: ${err}`);
  }
}

buscarCep("36207000");

//Exemplo Object  - 5 linhasCaderno pag.73

let amigo = {
  nome: 'José', sexo: 'M', peso: 85.4,
  engordar(p = 0) {
    console.log('Engordou'); this.peso += p;
  }
};
amigo.engordar(2);
console.log(`${amigo.nome} pesa ${amigo.peso}kg.`);



//Exemplo  - 6 linhasCaderno pag.
/* 
1. O que é lógica de programação na prática?

É a capacidade de pegar um problema ou tarefa maior e organizá-la em passos claros e ordenados, de modo que o resultado saia do jeito esperado.
2. Entrada → Processamento → Saída

Qualquer tarefa pode ser pensada como um fluxo em três etapas:

    Entrada: o que chega para a tarefa começar (dados informados, escolhas feitas, informações disponíveis).

    Processamento: o trabalho feito em cima dessa entrada (regras, cálculos, verificações, organização das informações).

    Saída: o resultado final produzido e entregue (uma resposta, uma tela atualizada, uma confirmação ou um aviso).

3. Condições e Fluxo de Decisão

    Condição: é uma pergunta de "sim ou não" (verdadeiro ou falso) sobre uma situação. Exemplo: "A compra atingiu o valor mínimo para frete grátis?" ou "A senha está correta?".

    Fluxo de decisão: é a escolha do caminho que o processo vai seguir com base na resposta dessa condição:

        Se for verdadeiro: segue por um caminho (ex.: aplica o frete grátis ou libera o acesso).

        Se for falso: segue por outro caminho (ex.: mantém o frete normal ou pede para tentar novamente).

4. Repetições

Quando a mesma ação ou verificação precisa acontecer várias vezes para uma lista de itens ou até que algo mude, em vez de repetir o passo manualmente para cada item, aplica-se uma repetição (fazer a mesma regra para cada item da lista, um por vez).
5. Como usar isso ao começar algo do zero?

    Divida em tarefas pequenas: em vez de encarar o projeto inteiro de uma vez, liste o que ele precisa fazer em partes simples.

    Defina Entrada, Processamento e Saída de uma tarefa por vez.

    Marque onde há decisões ("se acontecer isso, faz aquilo") e onde há repetições ("repete isso para cada item").

    Resolva uma parte de cada vez, validando antes de passar para a próxima. */