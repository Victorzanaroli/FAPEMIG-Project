/**
 * ============================================================================
 * SCRIPT GERADOR AUTOMÁTICO DO FORMULÁRIO PÓS-TESTE (T1) — GOOGLE FORMS
 * Projeto: Trilhando o Caminho do Código (UFCI-MG & FAPEMIG - 2026)
 * ============================================================================
 *
 * COMO USAR (LEVA MENOS DE 1 MINUTO):
 * 1. Acesse https://script.google.com/ e clique em "+ Novo projeto".
 * 2. Apague qualquer código que estiver lá e COLE TODO ESTE ARQUIVO.
 * 3. Clique no ícone de Disquete (Salvar) e depois clique em "Executar" (Run)
 *    na função `criarFormularioPosTesteT1`.
 * 4. Autorize a permissão na sua conta Google (Avançado -> Ir para projeto).
 * 5. No rodapé ("Registro de execução"), vão aparecer dois links:
 *    - Link de EDIÇÃO do Formulário T1 (abra ele e adicione o banner
 *      `Artigo/banner-forms-t1-ufci-fapemig.png` clicando no ícone de paleta 🎨 no topo!)
 *    - Link PÚBLICO para enviar para os alunos responderem!
 */

function criarFormularioPosTesteT1() {
  var form = FormApp.create('Questionário Diagnóstico Final (Pós-Teste T1) - Trilhando o Caminho do Código (UFCI-MG & FAPEMIG 2026)');

  form.setDescription(
    'Parabéns por chegar à reta final do projeto Trilhando o Caminho do Código (UFCI-MG & FAPEMIG)!\n\n' +
    'Este questionário final (Pós-Teste T1) nos ajuda a medir o quanto você evoluiu nas aulas de Python e a avaliar as ferramentas que utilizamos (Plataforma Trilhando Classroom, Arena de Desafios Python e Chatbot Tutor Gemini).\n\n' +
    '⚠️ Instruções importantes:\n' +
    '• Responda individualmente e sem consultar colegas ou abas externas.\n' +
    '• Leia cada código com calma. Boa sorte!'
  );

  form.setConfirmationMessage(
    '🎉 Respostas registradas com sucesso! Muito obrigado por participar da pesquisa do projeto Trilhando o Caminho do Código (UFCI-MG & FAPEMIG)!'
  );
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);

  // ==========================================================================
  // SEÇÃO 1 — APRESENTAÇÃO, CONSENTIMENTO E IDENTIFICAÇÃO (PAREAMENTO T0 -> T1)
  // ==========================================================================

  var itemTermo = form.addMultipleChoiceItem();
  itemTermo.setTitle('Termo de Assentimento (Etapa Final - Pós-Teste T1)')
    .setHelpText(
      'Você está participando da etapa final da pesquisa vinculada ao projeto Trilhando o Caminho do Código (UFCI-MG & FAPEMIG). ' +
      'O objetivo deste questionário é avaliar a evolução do seu raciocínio lógico, sua confiança com programação e sua experiência com a plataforma digital e o tutor de Inteligência Artificial.\n\n' +
      'Seus direitos permanecem garantidos:\n' +
      '• Sua participação é voluntária e suas respostas são confidenciais.\n' +
      '• Seu nome ou código será utilizado exclusivamente pela equipe de pesquisa para cruzar sua evolução entre o início (T0) e o final (T1) do curso, sem divulgação individual em nenhum artigo ou publicação.'
    )
    .setChoiceValues(['Sim, concordo em participar.'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Nome Completo')
    .setHelpText('Digite seu nome e sobrenome completos (o mesmo que você usa na lista de chamada e na plataforma Trilhando Classroom) para garantirmos sua certificação e o pareamento da pesquisa.')
    .setRequired(true);

  form.addTextItem()
    .setTitle('Código de Identificação (se você lembrar o código usado no 1º dia)')
    .setHelpText('Ex: ALUNO-2026-01 (Caso não lembre o número exato, pode deixar em branco ou digitar seu Nome Completo novamente — faremos o cruzamento pelo seu nome!).')
    .setRequired(false);

  form.addMultipleChoiceItem()
    .setTitle('Ano Escolar')
    .setChoiceValues([
      '7º Ano',
      '8º Ano',
      '9º Ano',
      'Ensino Médio'
    ])
    .setRequired(true);

  // ==========================================================================
  // SEÇÃO 2 — SUA JORNADA E PARTICIPAÇÃO NO PROJETO
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 2 — SUA JORNADA NO PROJETO')
    .setHelpText('Conte-nos brevemente como foi sua participação nas oficinas e o uso das ferramentas.');

  form.addMultipleChoiceItem()
    .setTitle('De quantas aulas presenciais do projeto você participou ao longo da trilha?')
    .setChoiceValues([
      'De todas as aulas realizadas até agora (100% de presença)',
      'Da maioria das aulas (faltei apenas 1 vez)',
      'De cerca de metade das aulas',
      'De poucas aulas'
    ])
    .setRequired(true);

  form.addCheckboxItem()
    .setTitle('Quais ambientes e ferramentas você utilizou durante as aulas e tarefas de casa?')
    .setHelpText('Pode marcar mais de uma opção')
    .setChoiceValues([
      'Computador do laboratório (VS Code / Antigravity / Navegador)',
      'Plataforma Web Trilhando Classroom (Slides interativos, Quizzes e Tarefas)',
      'Arena de Desafios Python (Juiz automático e Ranking de XP no site)',
      'Chatbot Tutor Gemini integrado à plataforma / Gemini Web',
      'Celular (Pydroid 3 ou acesso mobile à plataforma)'
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Hoje, após participar das aulas, qual frase melhor descreve o que você pensa sobre "aprender a programar"?')
    .setChoiceValues([
      'Ainda acho muito difícil e voltado apenas para quem é muito bom em matemática ou "gênio" dos computadores.',
      'É desafiador, mas percebi na prática que qualquer pessoa pode aprender se tiver paciência e praticar passo a passo.',
      'É como aprender um novo idioma: com boas ferramentas e apoio da IA, consigo entender a lógica e criar programas reais.',
      'Passei a gostar bastante da área e quero continuar explorando e criando novos projetos no futuro.'
    ])
    .setRequired(true);

  // ==========================================================================
  // SEÇÃO 3 — AUTOEFICÁCIA COM TECNOLOGIA E PROGRAMAÇÃO (CPSES — IDÊNTICA AO T0)
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 3 — AUTOEFICÁCIA COM TECNOLOGIA (PÓS-TESTE)')
    .setHelpText('Indique o quanto você concorda ou discorda de cada afirmação HOJE, após ter participado das aulas.');

  var gridCpses = form.addGridItem();
  gridCpses.setTitle('Classifique as afirmações de acordo com como você se sente hoje:')
    .setRows([
      'Sinto-me confiante de que posso aprender a escrever programas de computador para resolver problemas reais.',
      'Quando encontro um erro em uma tarefa lógica, consigo analisar o processo passo a passo até encontrar a falha.',
      'Acredito que sou capaz de criar aplicativos visuais ou páginas funcionais a partir do zero.',
      'Consigo utilizar ferramentas tecnológicas por conta própria, mesmo quando a instrução inicial é complexa.',
      'Acho difícil entender como computadores tomam decisões lógicas através de códigos.',
      'Consigo aprender a integrar diferentes partes de um sistema para formar um projeto completo.'
    ])
    .setColumns([
      '1 - Discordo totalmente',
      '2 - Discordo',
      '3 - Neutro',
      '4 - Concordo',
      '5 - Concordo totalmente'
    ])
    .setRequired(true);

  // ==========================================================================
  // SEÇÃO 4 — LETRAMENTO EM INTELIGÊNCIA ARTIFICIAL & ENGENHARIA DE PROMPT
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 4 — LETRAMENTO EM INTELIGÊNCIA ARTIFICIAL E ENGENHARIA DE PROMPT')
    .setHelpText('Queremos saber sua visão atual sobre como funcionam e como devemos usar as ferramentas de IA.');

  // Item 1 (Idêntico ao T0 para medir evolução direta de acerto conceitual!)
  form.addMultipleChoiceItem()
    .setTitle('1. Na sua visão, o que melhor descreve uma Inteligência Artificial Generativa (como o Gemini ou ChatGPT)?')
    .setChoiceValues([
      'Um "oráculo" que busca as respostas prontas e corretas em um banco de dados secreto na internet.',
      'Um sistema matemático que prevê qual é a próxima palavra/código mais provável com base em padrões de textos que ele "leu" durante seu treinamento.',
      'Um programa onde pessoas reais estão do outro lado da tela digitando as respostas rapidamente.',
      'Não sei responder.'
    ])
    .setRequired(true);

  // Item 2 (Idêntico ao T0)
  form.addMultipleChoiceItem()
    .setTitle('2. Uma IA como o ChatGPT ou Gemini sempre entrega respostas corretas e códigos funcionais sem erros?')
    .setChoiceValues([
      'Verdadeiro',
      'Falso',
      'Não sei'
    ])
    .setRequired(true);

  // Item 3 (Idêntico ao T0)
  form.addMultipleChoiceItem()
    .setTitle('3. Indique seu nível de concordância com a frase: "Sei como formular perguntas detalhadas e instruções contextuais (prompts) para obter ajuda de uma IA na resolução de problemas."')
    .setChoiceValues([
      '1 - Discordo totalmente',
      '2 - Discordo',
      '3 - Neutro',
      '4 - Concordo',
      '5 - Concordo totalmente'
    ])
    .setRequired(true);

  // Item 4 (Validação prática de Engenharia de Prompt ensinada no curso: Contexto + Regras + Formato)
  form.addMultipleChoiceItem()
    .setTitle('4. Ao pedir ajuda a uma IA para criar ou corrigir um programa em Python, qual dos prompts abaixo aplica a estrutura ideal ensinada no curso (Contexto + Regras + Formato)?')
    .setChoiceValues([
      '"Faz um aplicativo bonito aí pra mim sem dar erro."',
      '"Atue como um tutor de Python para iniciantes (Contexto). Explique por que meu laço while travou usando apenas exemplos simples de terminal, sem bibliotecas externas (Regras), e mostre a explicação comentada linha por linha (Formato)."',
      '"Crie um sistema completo igual ao Instagram com banco de dados mundial em 1 segundo."',
      '"Conserta isso aí." (sem colar o código nem a mensagem de erro).'
    ])
    .setRequired(true);

  // ==========================================================================
  // SEÇÃO 5 (PENÚLTIMA) — DESAFIOS PRÁTICOS DE CÓDIGO PYTHON (10 QUESTÕES DAS AULAS)
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 5 — DESAFIOS PRÁTICOS DE PYTHON (O QUE VIMOS NAS AULAS!)')
    .setHelpText('Analise os trechos de código Python abaixo e descubra qual é a saída na tela, o que o código faz ou como corrigir o erro!');

  // Q1 — Variáveis, atualização de valor e f-string (Aula 01 / Aula 02)
  // Gabarito: 3ª opção ("Total: 30")
  form.addMultipleChoiceItem()
    .setTitle('01. Variáveis e f-string: Qual é a saída do código?')
    .setHelpText(
      'Analise o código Python abaixo:\n\n' +
      'pontos = 10\n' +
      'bonus = 5\n' +
      'pontos = pontos + bonus\n' +
      'print(f"Total: {pontos * 2}")\n\n' +
      'O que será mostrado na tela ao executar esse programa?'
    )
    .setChoiceValues([
      'Total: {pontos * 2}',
      'Total: 15',
      'Total: 30',
      'Total: 20'
    ])
    .setRequired(true);

  // Q2 — Encontre o Erro: input() e conversão int() (Aula 02)
  // Gabarito: 2ª opção
  form.addMultipleChoiceItem()
    .setTitle('02. Encontre o Erro: input() e Tipos de Dados')
    .setHelpText(
      'Um aluno escreveu o código abaixo para somar 5 à idade digitada, mas o Python acusou um erro (TypeError) quando ele digitou 14:\n\n' +
      'idade = input("Digite sua idade: ")\n' +
      'nova_idade = idade + 5\n' +
      'print(nova_idade)\n\n' +
      'Por que esse erro aconteceu e como corrigi-lo?'
    )
    .setChoiceValues([
      'Porque faltou colocar aspas no número 5 na segunda linha.',
      'Porque o input() sempre lê o valor como texto (str); é preciso converter com int(input("Digite sua idade: ")) para poder somar.',
      'Porque o comando print() não aceita mostrar variáveis numéricas.',
      'Porque em Python não é permitido usar o sinal + para somar números.'
    ])
    .setRequired(true);

  // Q3 — Saída de código: Condicionais if / elif / else (Aula 02)
  // Gabarito: 2ª opção ("Recuperação")
  form.addMultipleChoiceItem()
    .setTitle('03. Tomada de Decisão (if / elif / else): Qual é a saída?')
    .setHelpText(
      'Observe o código abaixo:\n\n' +
      'nota = 65\n\n' +
      'if nota >= 70:\n' +
      '    print("Aprovado")\n' +
      'elif nota >= 40:\n' +
      '    print("Recuperação")\n' +
      'else:\n' +
      '    print("Reprovado")\n\n' +
      'Qual palavra será exibida no terminal quando esse código rodar?'
    )
    .setChoiceValues([
      'Aprovado',
      'Recuperação',
      'Reprovado',
      'Aprovado e Recuperação ao mesmo tempo'
    ])
    .setRequired(true);

  // Q4 — Operadores Lógicos (and) no Python (Aula 02)
  // Gabarito: 2ª opção ("Baú Trancado!")
  form.addMultipleChoiceItem()
    .setTitle('04. Operadores Lógicos em Python (and / True / False)')
    .setHelpText(
      'Veja o código que verifica se um jogador pode abrir um baú especial no jogo:\n\n' +
      'nivel = 12\n' +
      'tem_chave = False\n\n' +
      'if nivel >= 10 and tem_chave == True:\n' +
      '    print("Baú Aberto!")\n' +
      'else:\n' +
      '    print("Baú Trancado!")\n\n' +
      'Qual será a saída desse código e por quê?'
    )
    .setChoiceValues([
      'Baú Aberto!, porque o nível 12 já é maior que 10.',
      'Baú Trancado!, porque o operador "and" exige que as DUAS condições sejam verdadeiras, mas tem_chave é False.',
      'Erro de sintaxe, pois não existem as palavras True e False em Python.',
      'Nada será exibido na tela.'
    ])
    .setRequired(true);

  // Q5 — O que este código faz? Tratamento de erros com try / except (Aula 03)
  // Gabarito: 3ª opção
  form.addMultipleChoiceItem()
    .setTitle('05. O que acontece neste código com try / except?')
    .setHelpText(
      'Observe a proteção usada neste trecho de código:\n\n' +
      'try:\n' +
      '    quantidade = int(input("Quantos itens deseja? "))\n' +
      '    print(f"Pedido de {quantidade} itens confirmado!")\n' +
      'except ValueError:\n' +
      '    print("Ops! Digite apenas números inteiros!")\n\n' +
      'O que acontece se o usuário digitar a palavra "três" (com letras) em vez do número 3?'
    )
    .setChoiceValues([
      'O programa trava com erro vermelho e fecha imediatamente.',
      'O Python traduz automaticamente a palavra "três" para o número 3 e confirma o pedido.',
      'O bloco except ValueError impede o programa de travar e mostra: "Ops! Digite apenas números inteiros!".',
      'O programa ignora tudo e mostra "Pedido de 0 itens confirmado!".'
    ])
    .setRequired(true);

  // Q6 — Laço de repetição for com range() (Aula 03)
  // range(1, 4) -> 1, 2, 3 (3 repetições * 2 = 6). Gabarito: 2ª opção ("6")
  form.addMultipleChoiceItem()
    .setTitle('06. Laços de Repetição (for e range): Qual é a saída?')
    .setHelpText(
      'Analise o código de contagem de moedas abaixo:\n\n' +
      'moedas = 0\n' +
      'for fase in range(1, 4):\n' +
      '    moedas = moedas + 2\n' +
      'print(moedas)\n\n' +
      'Lembrando que range(1, 4) percorre os números 1, 2 e 3 (3 repetições), qual número será impresso no final?'
    )
    .setChoiceValues([
      '4',
      '6',
      '8',
      '10'
    ])
    .setRequired(true);

  // Q7 — Listas em Python: append(), índice [0] e len() (Aula 03)
  // Gabarito: 3ª opção ("Poção 3")
  form.addMultipleChoiceItem()
    .setTitle('07. Listas em Python: append(), Índice [0] e len()')
    .setHelpText(
      'Veja as operações feitas na lista "mochila" abaixo:\n\n' +
      'mochila = ["Poção", "Escudo"]\n' +
      'mochila.append("Espada")\n' +
      'print(mochila[0], len(mochila))\n\n' +
      'Qual será a saída exibida pelo print()?'
    )
    .setChoiceValues([
      'Espada 3',
      'Poção 2',
      'Poção 3',
      'Escudo 3'
    ])
    .setRequired(true);

  // Q8 — Dicionários em Python: chave e valor (Aula 04)
  // Gabarito: 2ª opção ("Luna está no nível 6")
  form.addMultipleChoiceItem()
    .setTitle('08. Dicionários em Python ({chave: valor}): Qual é a saída?')
    .setHelpText(
      'Analise o código que manipula um dicionário de personagem:\n\n' +
      'heroi = {\n' +
      '    "nome": "Luna",\n' +
      '    "nivel": 5\n' +
      '}\n' +
      'heroi["nivel"] = 6\n' +
      'print(f"{heroi[\'nome\']} está no nível {heroi[\'nivel\']}")\n\n' +
      'O que será mostrado na tela ao rodar esse código?'
    )
    .setChoiceValues([
      'Luna está no nível 5',
      'Luna está no nível 6',
      'nome está no nível nivel',
      'Vai dar erro, pois dicionários não permitem alterar valores.'
    ])
    .setRequired(true);

  // Q9 — Funções com def, parâmetros e return (Aula 04)
  // (3 * 10) + (2 * 20) = 30 + 40 = 70. Gabarito: 3ª opção ("70")
  form.addMultipleChoiceItem()
    .setTitle('09. Funções em Python (def e return): Qual valor será impresso?')
    .setHelpText(
      'Observe a função definida abaixo e a chamada feita na última linha:\n\n' +
      'def calcular_xp(desafios, tarefas):\n' +
      '    total = (desafios * 10) + (tarefas * 20)\n' +
      '    return total\n\n' +
      'resultado = calcular_xp(3, 2)\n' +
      'print(resultado)\n\n' +
      'Qual número será exibido no terminal?'
    )
    .setChoiceValues([
      '30',
      '50',
      '70',
      '150'
    ])
    .setRequired(true);

  // Q10 — Encontre o Erro no Flet: atualização de tela no clique do botão (Aula 05)
  // Gabarito: 2ª opção ("page.update()")
  form.addMultipleChoiceItem()
    .setTitle('10. Encontre o que falta no Aplicativo Visual com Flet')
    .setHelpText(
      'Um aluno criou uma função para ser executada quando o usuário clica no botão (on_click) de um aplicativo Flet, mas o texto na janela NÃO muda visualmente após o clique:\n\n' +
      'def salvar_click(e):\n' +
      '    aviso.value = "Cadastro realizado com sucesso!"\n' +
      '    # O texto na tela não atualizou! Que comando faltou colocar aqui?\n\n' +
      'Qual comando obrigatório do Flet faltou chamar no final dessa função para atualizar a janela?'
    )
    .setChoiceValues([
      'input()',
      'page.update()',
      'import flet',
      'print.screen()'
    ])
    .setRequired(true);

  // ==========================================================================
  // SEÇÃO 6 (ÚLTIMA) — AVALIAÇÃO DA PLATAFORMA DIGITAL E DO CHATBOT TUTOR IA
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 6 — AVALIAÇÃO DA PLATAFORMA DIGITAL E DO CHATBOT TUTOR DE IA')
    .setHelpText('Para finalizar, avalie as ferramentas digitais criadas especialmente para as nossas aulas!');

  var gridPlataforma = form.addGridItem();
  gridPlataforma.setTitle('Avalie sua experiência com a Plataforma Trilhando Classroom e o Chatbot Tutor:')
    .setRows([
      'A plataforma digital Trilhando Classroom (slides interativos, quizzes de revisão e envio de tarefas) tornou as aulas mais dinâmicas e fáceis de acompanhar.',
      'A Arena de Desafios Python (com correção automática de casos de teste, ganho de XP e Ranking da turma) me motivou a praticar mais programação.',
      'O Chatbot Tutor Gemini integrado à plataforma me ajudou a raciocinar sobre os erros do código com dicas lógicas, em vez de apenas entregar respostas prontas.',
      'A metodologia das aulas (programar junto com os professores, analisar códigos prontos, usar IA como copiloto e criar apps com Flet) facilitou meu aprendizado.',
      'Eu recomendaria a plataforma Trilhando Classroom para outros estudantes da minha idade que queiram aprender Python do zero.'
    ])
    .setColumns([
      '1 - Discordo totalmente',
      '2 - Discordo',
      '3 - Neutro',
      '4 - Concordo',
      '5 - Concordo totalmente'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Deixe um comentário final: O que você mais gostou de aprender no projeto ou usar na plataforma (Slides, Arena de Desafios, Chatbot IA, Flet)?')
    .setHelpText('Seu depoimento é muito importante para melhorarmos a plataforma para as próximas turmas!')
    .setRequired(false);

  Logger.log('====================================================');
  Logger.log('✅ FORMULÁRIO T1 CRIADO COM SUCESSO!');
  Logger.log('🔗 Link de EDIÇÃO (Adicione o banner UFCI-MG + FAPEMIG aqui): ' + form.getEditUrl());
  Logger.log('📲 Link PÚBLICO (Para enviar aos alunos / gerar QR Code): ' + form.getPublishedUrl());
  Logger.log('====================================================');
}
