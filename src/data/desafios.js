export const DESAFIOS = [
  {
    id: 'D-01',
    titulo: 'Um elogio específico por dia',
    descricao:
      'Durante essa semana, todo dia, diga para a criança um elogio específico sobre algo que ela fez — "gostei de como você tentou de novo" em vez de "você é inteligente". Elogiar o esforço, e não só o resultado, ajuda a construir confiança de verdade.',
  },
  {
    id: 'D-02',
    titulo: 'Sem telas na primeira hora do dia',
    descricao:
      'Experimente uma semana sem telas (celular, tablet, TV) na primeira hora depois de acordar, para todo mundo em casa, e observe como muda o clima da manhã.',
  },
  {
    id: 'D-03',
    titulo: 'Caderno de perguntas',
    descricao:
      'Escolha uma pergunta diferente por dia para fazer na hora do jantar (ex: "qual foi a parte mais engraçada do seu dia?") e deixe a criança também perguntar para você.',
  },
  {
    id: 'D-04',
    titulo: '10 minutos só seus',
    descricao:
      'Separe 10 minutos por dia só entre você e a criança, sem celular por perto, deixando ela escolher a brincadeira ou a conversa.',
  },
  {
    id: 'D-05',
    titulo: 'Semana do "eu percebi"',
    descricao:
      'Em vez de elogiar só o resultado, use frases como "eu percebi que você tentou de novo mesmo com dificuldade" para valorizar o esforço e o processo.',
  },
  {
    id: 'D-06',
    titulo: 'Nomeando sentimentos',
    descricao:
      'Essa semana, ajude a criança a nomear como se sente em pelo menos um momento do dia, oferecendo palavras (bravo, frustrado, animado, cansado) além de só "bem" ou "mal".',
  },
  {
    id: 'D-07',
    titulo: 'Um passeio sem pressa',
    descricao:
      'Façam um passeio curto — praça, quarteirão, quintal — sem hora pra voltar e sem celular, só observando o que aparece no caminho.',
  },
  {
    id: 'D-08',
    titulo: 'Semana das pequenas escolhas',
    descricao:
      'Ofereça à criança duas opções simples para escolher por dia (qual roupa, qual fruta), fortalecendo a sensação de autonomia dentro de limites seguros.',
  },
  {
    id: 'D-09',
    titulo: 'Diário de gratidão em dupla',
    descricao:
      'Antes de dormir, cada um conta uma coisa boa que aconteceu no dia — vocês dois, sem pular ninguém.',
  },
  {
    id: 'D-10',
    titulo: 'Ajudando de verdade',
    descricao:
      'Convide a criança para ajudar numa tarefa real de casa, por mais simples que seja, e agradeça como se fosse ajuda de verdade — porque é.',
  },
  {
    id: 'D-11',
    titulo: 'Semana do abraço de chegada',
    descricao:
      'Pratique um abraço de pelo menos alguns segundos toda vez que se reencontrarem no dia (escola, trabalho, etc.), sem pressa pra soltar.',
  },
  {
    id: 'D-12',
    titulo: 'Contação de histórias ao contrário',
    descricao:
      'Nessa semana, peça para a criança inventar e contar uma história para você, em vez do de sempre.',
  },
]

function getWeekOfYear(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
  const dayNum = d.getUTCDay() || 7
  d.setUTCDate(d.getUTCDate() + 4 - dayNum)
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1))
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7)
}

export function getDesafioDaSemana(date = new Date()) {
  const semana = getWeekOfYear(date)
  const index = (semana - 1) % DESAFIOS.length
  return { ...DESAFIOS[index], semana }
}
