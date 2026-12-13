document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formFrequencia');
  const checkAll = document.getElementById('checkAll');
  const listaParticipantes = document.getElementById('listaParticipantes');
  const btnAdicionar = document.getElementById('btnAdicionar');
  const inputMatricula = document.getElementById('buscaMatricula');
  const btnCancelar = document.getElementById('btnCancelar');
  const btnSair = document.getElementById('btnSair');

  // 1. Alterar a cor da etiqueta (Status) dinamicamente ao selecionar
  function configurarEventosStatus(selectElement) {
    selectElement.addEventListener('change', (e) => {
      e.target.classList.remove('presente', 'justificada', 'ausente');
      e.target.classList.add(e.target.value);
    });
  }

  document.querySelectorAll('.status-badge').forEach(configurarEventosStatus);

  // 2. Selecionar ou desmarcar todos os checkboxes da tabela
  checkAll.addEventListener('change', (e) => {
    const checkboxes = document.querySelectorAll('.row-check');
    checkboxes.forEach(cb => cb.checked = e.target.checked);
  });

  // 3. Adicionar novo participante pela matrícula
  btnAdicionar.addEventListener('click', () => {
    const matricula = inputMatricula.value.trim();

    if (!matricula) {
      alert('Por favor, digite o número da matrícula.');
      inputMatricula.focus();
      return;
    }

    // Simulação de busca de aluno
    const novaLinha = document.createElement('tr');
    novaLinha.innerHTML = `
      <td><input type="checkbox" class="custom-check row-check" checked></td>
      <td>Novo Participante (${matricula})</td>
      <td>${matricula}</td>
      <td>Eng. de Software</td>
      <td>
        <select class="status-badge presente">
          <option value="presente" selected>Presente</option>
          <option value="justificada">Justificada</option>
          <option value="ausente">Ausente</option>
        </select>
      </td>
    `;

    listaParticipantes.appendChild(novaLinha);
    configurarEventosStatus(novaLinha.querySelector('.status-badge'));
    inputMatricula.value = '';
  });

  // 4. Registrar Frequência (Envio do formulário)
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const registros = [];
    const linhas = listaParticipantes.querySelectorAll('tr');

    linhas.forEach(linha => {
      const selecionado = linha.querySelector('.row-check').checked;
      const nome = linha.cells[1].textContent;
      const matricula = linha.cells[2].textContent;
      const status = linha.querySelector('.status-badge').value;

      registros.push({ selecionado, nome, matricula, status });
    });

    const dadosEnvio = {
      programa: document.getElementById('programa').value,
      data: document.getElementById('dataAtividade').value,
      turma: document.getElementById('turmaTurno').value,
      observacoes: document.getElementById('observacoes').value,
      participantes: registros
    };

    console.log('Frequência registrada:', dadosEnvio);
    alert('Frequência registrada com sucesso!');
  });

  // 5. Botão Cancelar
  btnCancelar.addEventListener('click', () => {
    if (confirm('Deseja cancelar o registro de frequência?')) {
      form.reset();
    }
  });

  // 6. Botão Sair
  btnSair.addEventListener('click', (e) => {
    e.preventDefault();
    if (confirm('Deseja sair do sistema SIGES?')) {
      alert('Sessão encerrada.');
    }
  });
});
