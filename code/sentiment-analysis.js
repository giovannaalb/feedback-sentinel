const textoOriginal = $json.body.text;

const text = textoOriginal
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

// lista de palavras negativas
const palavrasNegativas = [
  'ruim',
  'pessimo',
  'horrivel',
  'odiei',
  'odeio',
  'lento',
  'demora',
  'demorado',
  'problema',
  'problemas',
  'falha',
  'falhou',
  'erro',
  'errado',
  'bug',
  'quebrado',
  'travou',
  'trava',
  'insatisfeito',
  'insatisfatorio',
  'atraso',
  'atrasado',
  'decepcionante',
  'decepcao',
  'nao funciona',
  'nunca mais',
  'mal atendimento'
];

const ehNegativo = palavrasNegativas.some(palavra =>
  text.includes(palavra)
);
const dataFormatada = new Date().toLocaleString('pt-BR', {
  timeZone: 'America/Sao_Paulo'
});

// retorno final
return {
  json: {
    sentiment: ehNegativo ? 'Negativo' : 'Positivo',
    ehNegativo,
    data: dataFormatada,
    text: textoOriginal
  }
};
