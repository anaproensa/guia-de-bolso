export const OBJETIVOS = [
  'Regulação emocional',
  'Autoestima',
  'Foco e concentração',
  'Ansiedade',
  'Vínculo familiar',
  'Habilidades sociais',
]

// Atividades que já existem dentro das situações do Guia (Crianças e Adultos),
// reaproveitadas aqui com objetivo(s), faixa etária e materiais.
export const ATIVIDADES_DO_GUIA = [
  {
    id: 'AT-01',
    titulo: 'Frasco da calma',
    objetivos: ['Regulação emocional'],
    faixa: '2 a 6 anos',
    materiais: 'Garrafa plástica transparente, água, glitter e cola glitter',
    comoFazer:
      'Encha a garrafa com água, glitter e um fio de cola glitter. Quando a criança estiver agitada, agite o frasco junto com ela e observem o glitter assentar aos poucos — associando o movimento à respiração que também se acalma com calma.',
    origem: 'Birra / crise no chão',
  },
  {
    id: 'AT-02',
    titulo: 'Mapa da coragem',
    objetivos: ['Autoestima'],
    faixa: '3 a 8 anos',
    materiais: 'Cartolina ou papel e adesivos',
    comoFazer:
      'Monte um cartaz com um quadradinho para cada noite. A cada noite que a criança tentar dormir sozinha, ela cola um adesivo, celebrando o progresso de forma visual e concreta.',
    origem: 'Não quer dormir sozinho(a)',
  },
  {
    id: 'AT-03',
    titulo: 'Álbum do irmão mais velho',
    objetivos: ['Vínculo familiar', 'Autoestima'],
    faixa: '2 a 6 anos',
    materiais: 'Caderno, fotos ou canetinhas',
    comoFazer:
      'Monte com a criança um caderno onde ela desenha ou cola fotos contando "como eu ajudo o bebê", reforçando o papel especial dela dentro da família.',
    origem: 'Ciúmes do irmão recém-nascido',
  },
  {
    id: 'AT-04',
    titulo: 'Bilhete no bolso',
    objetivos: ['Ansiedade', 'Vínculo familiar'],
    faixa: '3 a 7 anos',
    materiais: 'Papel e caneta',
    comoFazer:
      'Desenhe ou escreva um pequeno bilhete (um coração, uma frase carinhosa) e guarde no bolso ou na mochila da criança, para ela tocar quando sentir saudade durante o dia.',
    origem: 'Ansiedade antes da escola',
  },
  {
    id: 'AT-05',
    titulo: 'Caixa das mãos gentis',
    objetivos: ['Regulação emocional'],
    faixa: '2 a 5 anos',
    materiais: 'Caixa pequena, bolinhas antiestresse ou massinha',
    comoFazer:
      'Monte uma caixinha com objetos para apertar quando sentir raiva, treinando um destino físico alternativo para a frustração antes que ela vire agressão.',
    origem: 'Bateu ou mordeu um coleguinha',
  },
  {
    id: 'AT-06',
    titulo: 'Spray anti-monstro',
    objetivos: ['Ansiedade'],
    faixa: '4 a 9 anos',
    materiais: 'Borrifador, água e um rótulo feito à mão',
    comoFazer:
      'Encham juntos um borrifador com água e criem um rótulo divertido. Borrifar nos cantos do quarto antes de dormir vira um ritual de proteção simbólica.',
    origem: 'Medo à noite / pesadelos',
  },
  {
    id: 'AT-07',
    titulo: 'Jogo da vez',
    objetivos: ['Regulação emocional'],
    faixa: '3 a 10 anos',
    materiais: 'Um jogo simples de tabuleiro ou baralho',
    comoFazer:
      'Jogue várias rodadas seguidas do mesmo jogo, criando repetição segura para a criança praticar ganhar, perder e esperar a vez na mesma tarde.',
    origem: 'Não sabe perder / baixa tolerância à frustração',
  },
  {
    id: 'AT-08',
    titulo: 'Ensaio de brincadeira',
    objetivos: ['Habilidades sociais', 'Autoestima'],
    faixa: '5 a 11 anos',
    materiais: 'Bonecos ou brinquedos (opcional)',
    comoFazer:
      'Em casa, encene com bonecos ou brinquedos situações de pedir para entrar numa brincadeira, treinando frases e reações antes de viver a situação real.',
    origem: 'Dificuldade para fazer amigos',
  },
  {
    id: 'AT-09',
    titulo: 'Caderno do que eu sei',
    objetivos: ['Ansiedade'],
    faixa: '3 a 8 anos',
    materiais: 'Papel, canetinhas e figuras para recortar (opcional)',
    comoFazer:
      'Desenhe ou cole figuras explicando de forma simples como o fenômeno que assusta funciona, transformando o desconhecido em algo compreensível.',
    origem: 'Medo de fenômenos externos (trovão, chuva...)',
  },
  {
    id: 'AT-10',
    titulo: 'Duas casas, um coração',
    objetivos: ['Vínculo familiar', 'Regulação emocional'],
    faixa: '3 a 12 anos',
    materiais: 'Papel, cola e fotos',
    comoFazer:
      'Monte um pequeno álbum ou desenho mostrando as pessoas que amam a criança em cada casa, reforçando que o afeto não diminuiu com a separação.',
    origem: 'Separação / divórcio dos pais',
  },
  {
    id: 'AT-11',
    titulo: 'Rede de apoio',
    objetivos: ['Habilidades sociais', 'Autoestima'],
    faixa: '6 a 12 anos',
    materiais: 'Papel e canetinhas',
    comoFazer:
      'Desenhe junto com a criança um mapa das pessoas em quem ela confia (familiares, professores, amigos), deixando claro a quem recorrer em momentos difíceis.',
    origem: 'Bullying na escola',
  },
  {
    id: 'AT-12',
    titulo: 'Carta para o pai',
    objetivos: ['Vínculo familiar'],
    faixa: '3 a 12 anos',
    materiais: 'Papel e caneta ou lápis de cor',
    comoFazer:
      'Escreva ou desenhe, com ou sem a intenção de enviar, uma carta contando o que a criança gostaria de fazer ou dizer para o pai, dando forma ao que sente.',
    origem: 'Relação distante com o pai',
  },
  {
    id: 'AT-13',
    titulo: 'Livro da mudança',
    objetivos: ['Ansiedade', 'Regulação emocional'],
    faixa: '3 a 10 anos',
    materiais: 'Caderno, fotos ou desenhos',
    comoFazer:
      'Monte um pequeno caderno com o "antes" e o "depois" da mudança, ajudando a criança a visualizar e se preparar para a transição.',
    origem: 'Mudanças importantes na rotina',
  },
  {
    id: 'AT-14',
    titulo: 'Caixa de memórias',
    objetivos: ['Regulação emocional', 'Vínculo familiar'],
    faixa: 'Adultos',
    materiais: 'Fotos, bilhetes ou objetos, e uma caixa ou álbum',
    comoFazer:
      'Reúna fotos, bilhetes ou objetos que lembrem momentos bons com quem partiu, criando um espaço tangível para revisitar as lembranças quando quiser.',
    origem: 'Alguém enfrentando luto recente',
  },
  {
    id: 'AT-15',
    titulo: 'Cartão de ancoragem',
    objetivos: ['Ansiedade'],
    faixa: 'Adultos',
    materiais: 'Um cartão pequeno e caneta',
    comoFazer:
      'Escreva num cartão pequeno os passos de respiração e grounding (5 coisas que vê, 4 que ouve, 3 que sente). Leve na carteira ou no celular para consultar no início de uma crise.',
    origem: 'Crise de ansiedade / pânico na sua frente',
  },
  {
    id: 'AT-16',
    titulo: 'Inventário de energia',
    objetivos: ['Regulação emocional', 'Foco e concentração'],
    faixa: 'Adultos',
    materiais: 'Papel e caneta',
    comoFazer:
      'Liste as atividades da semana marcando cada uma como "dá energia" ou "tira energia", para visualizar onde ajustar a rotina.',
    origem: 'Esgotamento / burnout no trabalho',
  },
  {
    id: 'AT-17',
    titulo: 'Lista de um por cento',
    objetivos: ['Regulação emocional'],
    faixa: 'Adultos',
    materiais: 'Caderno e caneta',
    comoFazer:
      'Registre diariamente uma coisa pequena e possível de fazer naquele dia, sem cobrança de grandes resultados, só para manter algum movimento.',
    origem: 'Tristeza que se arrasta há semanas',
  },
  {
    id: 'AT-18',
    titulo: 'Carta não enviada',
    objetivos: ['Regulação emocional'],
    faixa: 'Adultos',
    materiais: 'Papel e caneta',
    comoFazer:
      'Escreva uma carta para o ex-parceiro colocando tudo o que sente, sem a intenção de enviá-la, como forma de organizar os pensamentos.',
    origem: 'Término de relacionamento recente',
  },
]

// Atividades novas, criadas direto para o banco (sem situação de origem).
export const ATIVIDADES_NOVAS = [
  {
    id: 'AT-19',
    titulo: 'Caça ao tesouro dos sentidos',
    objetivos: ['Foco e concentração'],
    faixa: '4 a 10 anos',
    materiais: 'Nenhum (ou objetos que já existem em casa)',
    comoFazer:
      'Peça para a criança encontrar, em ordem, algo de cada cor do arco-íris, depois um som, um cheiro e uma textura diferente. Ajuda a treinar atenção sustentada de um jeito lúdico, sem tela.',
  },
  {
    id: 'AT-20',
    titulo: 'Quadro de qualidades',
    objetivos: ['Autoestima'],
    faixa: '5 a 11 anos',
    materiais: 'Papel ou cartolina e canetinhas',
    comoFazer:
      'Monte um quadro com a criança listando coisas que ela faz bem ou gosta em si mesma. Adicione uma qualidade nova por semana e releiam juntos de vez em quando.',
  },
  {
    id: 'AT-21',
    titulo: 'Respiração da pipoca',
    objetivos: ['Ansiedade', 'Regulação emocional'],
    faixa: '3 a 8 anos',
    materiais: 'Nenhum',
    comoFazer:
      'Peça para a criança imaginar que é um grão de pipoca: encolhida e tensa (inspirando fundo) até "estourar" bem devagar, soltando o ar e os braços de uma vez. Repetir 4 ou 5 vezes ajuda a descarregar tensão física.',
  },
  {
    id: 'AT-22',
    titulo: 'Jarra de gratidão em família',
    objetivos: ['Vínculo familiar'],
    faixa: 'Todas as idades',
    materiais: 'Um pote e papeizinhos',
    comoFazer:
      'Deixe o pote num lugar acessível e combine que, ao longo da semana, cada pessoa da casa escreve ou desenha algo bom que aconteceu. No domingo, leiam juntos o que foi guardado.',
  },
  {
    id: 'AT-23',
    titulo: 'Semáforo da calma',
    objetivos: ['Regulação emocional'],
    faixa: '4 a 9 anos',
    materiais: 'Cartolina e tinta ou canetinha',
    comoFazer:
      'Desenhem juntos um semáforo: vermelho ("parar e respirar"), amarelo ("pensar em soluções"), verde ("tentar a melhor opção"). Fixe num lugar visível e use como referência nos momentos de raiva.',
  },
  {
    id: 'AT-24',
    titulo: 'Roda de elogios',
    objetivos: ['Vínculo familiar', 'Autoestima'],
    faixa: 'Todas as idades',
    materiais: 'Nenhum',
    comoFazer:
      'Uma vez por semana, reúna a família por alguns minutos e cada pessoa diz algo que admira em outra pessoa da casa, até todos terem sido elogiados.',
  },
  {
    id: 'AT-25',
    titulo: 'Detetive de conquistas',
    objetivos: ['Foco e concentração', 'Autoestima'],
    faixa: '6 a 12 anos',
    materiais: 'Caderno',
    comoFazer:
      'No fim do dia, a criança anota uma coisa que conseguiu fazer, mesmo pequena (terminar a lição, ter paciência numa fila). Treina tanto o hábito de reparar em si mesma quanto de concluir uma tarefa por dia.',
  },
]

export const ATIVIDADES = [...ATIVIDADES_DO_GUIA, ...ATIVIDADES_NOVAS]
