function jogar(jogadaJogador) {
  // 1. As opções possíveis
  const opcoes = ['pedra', 'papel', 'tesoura'];

  // 2. O computador sorteia uma opção (índice 0, 1 ou 2)
  const jogadaComputador = opcoes[Math.floor(Math.random() * 3)];

  // 3. Vamos decidir quem ganhou
  let mensagem;

  if (jogadaJogador === jogadaComputador) {
    mensagem = 'Empate!';
  } else if (
    (jogadaJogador === 'pedra'   && jogadaComputador === 'tesoura') ||
    (jogadaJogador === 'papel'   && jogadaComputador === 'pedra')   ||
    (jogadaJogador === 'tesoura' && jogadaComputador === 'papel')
  ) {
    mensagem = 'Você ganhou! 🎉';
    placarJogador = placarJogador + 1;
  } else {
    mensagem = 'O computador ganhou! 🤖';
    placarComputador = placarComputador + 1;
  }

  // 4. Mostrar o resultado e atualizar o placar na tela
  resultado.textContent = 'Você: ' + jogadaJogador + ' x ' + jogadaComputador + ' :Computador — ' + mensagem;
  pontosJogador.textContent = placarJogador;
  pontosComputador.textContent = placarComputador;
}

document.querySelector('#btn-pedra').addEventListener('click', () => jogar('pedra'));
document.querySelector('#btn-papel').addEventListener('click', () => jogar('papel'));
document.querySelector('#btn-tesoura').addEventListener('click', () => jogar('tesoura'));

document.querySelector('#reiniciar').addEventListener('click', () => {
  placarJogador = 0;
  placarComputador = 0;
  pontosJogador.textContent = 0;
  pontosComputador.textContent = 0;
  resultado.textContent = 'Placar zerado! Escolha sua jogada!';
});