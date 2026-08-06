export const FASES = [
  {
    id: 'F-01',
    faixa: '0 a 2 anos',
    oQueEsperar:
      'Nessa fase, o vínculo de apego é a base de tudo: a criança ainda não tem recursos internos para se acalmar sozinha, e depende inteiramente do adulto para regular suas emoções — é a chamada corregulação. Por volta dos 8 meses, a noção de permanência do objeto se desenvolve, e junto com ela costuma vir a ansiedade de separação, que tende a se intensificar entre 1 e 2 anos.\n\nPróximo dos 2 anos, começam os primeiros "nãos" e uma vontade própria mais forte — sinal de que a identidade está se formando, não de birra ou teimosia gratuita.',
    dicas: [
      'Responda com previsibilidade ao choro — isso constrói a base da segurança emocional, não "mal-acostuma"',
      'Nomeie o que a criança sente e vive, mesmo antes dela falar ("você caiu, assustou, né?")',
      'Não espere autocontrole nessa fase: a calma vem de fora pra dentro, do adulto pra criança',
      'Sustente rotinas de sono e alimentação previsíveis',
      'Recebam o "não" e a teimosia como sinais saudáveis de identidade em formação',
    ],
  },
  {
    id: 'F-02',
    faixa: '2 a 4 anos',
    oQueEsperar:
      'Conhecida como a fase dos "terríveis dois anos", esse período traz birras frequentes, egocentrismo natural (a criança ainda não consegue ver o mundo por outra perspectiva) e emoções grandes expressas de forma física, porque o vocabulário emocional ainda está em construção.\n\nÉ também quando aparece o pensamento mágico, o interesse por brincadeiras de faz de conta simples, e os primeiros testes de limite — parte importante e esperada do desenvolvimento, não um defeito de criação.',
    dicas: [
      'Ofereça escolhas limitadas em vez de perguntas abertas ("azul ou vermelho?" em vez de "o que você quer vestir?")',
      'Mantenha limites firmes e consistentes, mesmo durante birras',
      'Antecipe transições com aviso prévio ("em 5 minutos vamos guardar os brinquedos")',
      'Não espere que ela divida brinquedos naturalmente ainda — é uma habilidade em construção',
      'Valide os sentimentos sem precisar ceder a todo pedido',
    ],
  },
  {
    id: 'F-03',
    faixa: '4 a 6 anos',
    oQueEsperar:
      'A imaginação se expande bastante nessa fase, e o faz de conta vira uma das principais formas da criança processar o que vive e sente. Os primeiros jogos com regras simples aparecem, junto com um vocabulário emocional mais rico e os primeiros sinais de empatia genuína pelos outros.\n\nÉ comum também surgirem medos ligados à imaginação mais fértil — monstros, escuro, sons desconhecidos — e as primeiras amizades mais próximas começam a ganhar importância.',
    dicas: [
      'Incentive brincadeiras de faz de conta — são ferramenta de processamento emocional, não só diversão',
      'Comece a ensinar nomes mais específicos para as emoções, além de "bem" e "mal"',
      'Introduza jogos com regras simples para praticar esperar a vez e lidar com perder',
      'Explique o mundo com respostas simples e verdadeiras, sem exagerar nem minimizar',
      'Celebre pequenos atos de empatia que aparecerem no dia a dia',
    ],
  },
  {
    id: 'F-04',
    faixa: '6 a 9 anos',
    oQueEsperar:
      'O raciocínio fica mais lógico e concreto, e a criança passa a se comparar mais com os colegas — a autoestima começa a se apoiar bastante em competência percebida (na escola, nos esportes, nas amizades). As amizades ganham peso real, e a noção de justiça e regras passa a importar muito.\n\nTambém é a fase em que sentimentos como vergonha e culpa ficam mais presentes, e "porque eu disse" convence cada vez menos — a criança quer entender o porquê das coisas.',
    dicas: [
      'Valorize o esforço e a persistência, não só notas ou resultados',
      'Ajude a lidar com comparações sociais sem minimizar o que ela sente',
      'Dê espaço para resolver pequenos conflitos com amigos antes de intervir',
      'Explique regras e consequências — "porque eu disse" convence cada vez menos nessa fase',
      'Fique atento a sinais de bullying ou exclusão, que costumam começar por aqui',
    ],
  },
  {
    id: 'F-05',
    faixa: '9 a 12 anos',
    oQueEsperar:
      'A pré-adolescência traz uma necessidade crescente de privacidade e autonomia, e a opinião dos amigos passa a pesar tanto quanto — ou mais — que a dos pais em algumas decisões. Para muitas crianças, as primeiras mudanças da puberdade já começam a aparecer nesse período.\n\nO pensamento abstrato se desenvolve, a identidade própria começa a ser explorada com mais intenção, e a vida digital (celular, redes sociais, jogos online) costuma entrar em cena — trazendo tanto oportunidades quanto novos riscos para acompanhar.',
    dicas: [
      'Respeite a necessidade crescente de privacidade sem desaparecer do radar',
      'Converse sobre as mudanças do corpo antes que elas aconteçam, não depois',
      'Estabeleçam juntos regras claras sobre uso de telas e redes sociais',
      'Continue oferecendo presença, mesmo que ela pareça querer menos',
      'Trate erros como parte do aprendizado, não como falhas de caráter',
    ],
  },
]

export function getFaseParaIdade(idade) {
  if (idade <= 2) return FASES[0]
  if (idade <= 4) return FASES[1]
  if (idade <= 6) return FASES[2]
  if (idade <= 9) return FASES[3]
  return FASES[4]
}
