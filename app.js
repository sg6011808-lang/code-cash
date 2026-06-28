const nome = prompt('qual é seu nome?');

alert(`olá ${nome}! Bem vindo ao Code Cash!`)

let saldo = 0;

function manipuladora () {
    const operacao = Number (prompt(`Selecione uma operação:
        
        1.Consultar
        2.Depositar
        3.Sacar
        4.Sair

        `));

        if (operacao === 1) {
            alert(`Seu saldo é R$ ${saldo},00.`);
            return manipuladora();
        }

        if (operacao === 2) {
           const valor = Number (prompt ('qual o valor do depósito?'));
           saldo = saldo = valor;
           alert(`Seu saldo atual é R$ ${saldo},00.`);
           return manipuladora();
        }
           if (operacao === 3) {
           const valor = Number(prompt( 'qual o valor do saque?'));

           if (valor > saldo) {
            alert ('Saldo Insuficiente.');
            return manipuladora();
           }
           saldo = saldo - valor;
           alert(`Seu saldo atual é R$ ${saldo},00.`);
           return manipuladora();
           }

           if (operacao === 4) {
            alert(`Até logo, ${nome}! 😁`)
            return
           }

           alert ('Operação inválida.');
           manipuladora();
        
}

manipuladora();