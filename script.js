const form = document.getElementById('form-funcionario');
const funcionarios = document.getElementById('funcionarios');

let listaFuncionarios = [];

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const sobrenome = document.getElementById('sobrenome').value;
    const email = document.getElementById('email').value;
    const cargo = document.getElementById('cargo').value;
    const salario = document.getElementById('salario').value;

    const funcionario = {
        nome,
        sobrenome,
        email,
        cargo,
        salario
    };

    listaFuncionarios.push(funcionario);
    atualizarLista();

    form.reset();
});

function atualizarLista() {
    funcionarios.innerHTML = '';

    listaFuncionarios.forEach((funcionario, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${funcionario.nome} ${funcionario.sobrenome}</span>
            <span> - ${funcionario.cargo}</span>
            <span> - R$ ${funcionario.salario}</span>
        `;
        funcionarios.appendChild(li);
    });
}