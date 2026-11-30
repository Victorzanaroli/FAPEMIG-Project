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
    'Este questionário final (Pós-Teste T1) nos ajuda a medir o quanto você evoluiu desde o primeiro dia de aula e a avaliar as ferramentas que utilizamos (Plataforma Trilhando Classroom, Arena de Desafios Python e Chatbot Tutor Gemini).\n\n' +
    '⚠️ Instruções importantes:\n' +
    '• Responda individualmente e sem consultar colegas ou abas externas.\n' +
    '• Leia cada desafio com calma. Boa sorte!'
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
      'Computador do laboratório (VS Code / Navegador)',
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
  // SEÇÃO 3 — DESAFIOS DE LÓGICA, PENSAMENTO COMPUTACIONAL E PYTHON (ESPELHADO COM O T0)
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 3 — DESAFIOS DE LÓGICA E RACIOCÍNIO (PÓS-TESTE)')
    .setHelpText('Leia cada desafio com calma e escolha a resposta correta. Estas 10 questões avaliam sua evolução nas mesmas habilidades lógicas do primeiro dia!');

  // Q1 (Pareada com Q1 do T0: Reconhecimento de Padrões e Sequências - ciclo de 3 fases, 13 transições)
  // Estado inicial: Verde. Transição 1: Verde->Amarelo; T2: Amarelo->Azul; T3: Azul->Verde (ciclo de 3).
  // 13 = 4*3 + 1 -> igual à Transição 1 -> Escudo Amarelo (2ª opção).
  form.addMultipleChoiceItem()
    .setTitle('01. Reconhecimento de Padrões e Sequências')
    .setHelpText(
      'Um painel de LED de um jogo em Python alterna suas cores seguindo este ciclo:\n\n' +
      '• Fase 1: Raio Verde → Escudo Amarelo\n' +
      '• Fase 2: Escudo Amarelo → Estrela Azul\n' +
      '• Fase 3: Estrela Azul → Raio Verde\n' +
      '• Fase 4: repete a Fase 1\n\n' +
      'Iniciando na Fase 1 (com o Raio Verde aceso antes da 1ª transição), após 13 transições completas, qual símbolo estará ativo no painel?'
    )
    .setChoiceValues([
      'Raio Verde',
      'Escudo Amarelo',
      'Estrela Azul',
      'Nenhum símbolo'
    ])
    .setRequired(true);

  // Q2 (Pareada com Q2 do T0: Decomposição de Problemas e Isolamento de Falha)
  // Gabarito: 2ª opção (Converter ou validar a entrada da etapa 2 com int() e try/except).
  form.addMultipleChoiceItem()
    .setTitle('02. Decomposição de Problemas')
    .setHelpText(
      'Para registrar uma doação no aplicativo da Feira de Soluções, o programa executa 4 etapas independentes:\n\n' +
      '1) Verificar se o nome do doador não está vazio.\n' +
      '2) Converter a quantidade digitada para número inteiro (int) e validar se é maior que zero.\n' +
      '3) Salvar os dados em um dicionário dentro da lista de registros.\n' +
      '4) Exibir uma mensagem de confirmação na tela do aplicativo.\n\n' +
      'O programa apresenta um erro (ValueError) exatamente na etapa 2 quando o usuário digita a palavra "dez" em vez do número 10. Qual ação corrige essa falha sem prejudicar as demais etapas?'
    )
    .setChoiceValues([
      'Apagar a lista de dicionários criada na etapa 3.',
      'Tratar a entrada da etapa 2 com try/except (ou solicitar apenas dígitos numéricos como "10").',
      'Desativar a verificação de nome vazio na etapa 1.',
      'Remover a mensagem de confirmação da etapa 4.'
    ])
    .setRequired(true);

  // Q3 (Pareada com Q3 do T0: Rastreamento de Fluxo e Variáveis - algoritmo de swap numérico)
  // A=10, B=4 -> A=14 -> B=14-4=10 -> A=14-10=4. Final: A=4 e B=10 (3ª opção).
  form.addMultipleChoiceItem()
    .setTitle('03. Rastreamento de Fluxo e Variáveis')
    .setHelpText(
      'Considere o seguinte trecho de código executado linha por linha na ordem:\n\n' +
      '1) A = 10\n' +
      '2) B = 4\n' +
      '3) A = A + B\n' +
      '4) B = A - B\n' +
      '5) A = A - B\n\n' +
      'Ao final da execução da linha 5, quais serão os valores guardados nas variáveis A e B, respectivamente?'
    )
    .setChoiceValues([
      'A = 10 e B = 4',
      'A = 14 e B = 10',
      'A = 4 e B = 10',
      'A = 14 e B = 4'
    ])
    .setRequired(true);

  // Q4 (Pareada com Q4 do T0: Algoritmos e Laços de Repetição Simples - malha cartesiana 4 repetições de 90°)
  // Gabarito: Na posição (0,0), voltado para o Leste (3ª opção).
  form.addMultipleChoiceItem()
    .setTitle('04. Algoritmos e Laços de Repetição Simples')
    .setHelpText(
      'Um drone de entregas parte da base na coordenada (0,0), apontando para o Leste, e executa o seguinte laço de repetição:\n\n' +
      'REPITA 4 vezes (for passo in range(4)):\n' +
      '• Avance 3 metros para frente\n' +
      '• Gire 90° para a esquerda (sentido anti-horário)\n\n' +
      'Em qual posição e direção o drone estará ao terminar as 4 repetições?'
    )
    .setChoiceValues([
      'Na posição (12,0), apontando para o Leste.',
      'Na posição (3,3), apontando para o Norte.',
      'Na posição (0,0), apontando para o Leste.',
      'Na posição (0,12), apontando para o Oeste.'
    ])
    .setRequired(true);

  // Q5 (Pareada com Q5 do T0: Laços Aninhados e Contadores)
  // 4 fases * 2 missões * 3 moedas = 24 moedas (3ª opção).
  form.addMultipleChoiceItem()
    .setTitle('05. Laços Aninhados e Contadores')
    .setHelpText(
      'Analise a seguinte rotina de pontuação de um jogo em Python:\n\n' +
      'Moedas = 0\n' +
      'PARA cada fase de 1 a 4:\n' +
      '• PARA cada missão de 1 a 2:\n' +
      '   ◦ Moedas = Moedas + 3\n\n' +
      'Qual será o valor final da variável Moedas ao término dos laços?'
    )
    .setChoiceValues([
      '12 moedas',
      '18 moedas',
      '24 moedas',
      '32 moedas'
    ])
    .setRequired(true);

  // Q6 (Pareada com Q6 do T0: Estruturas Condicionais Simples com OU)
  // SE cargo == "Professor" OU cracha_autorizado == Verdadeiro -> Liberar; SENÃO -> Aguardar.
  // Aluno (não é professor) com crachá Falso -> Aguardar na Recepção (2ª opção).
  form.addMultipleChoiceItem()
    .setTitle('06. Estruturas Condicionais Simples')
    .setHelpText(
      'A catraca inteligente de um laboratório segue esta regra condicional:\n\n' +
      'SE perfil == "Monitor" OU reserva_ativa == Verdadeiro:\n' +
      '• Liberar Entrada Direta\n' +
      'SENÃO:\n' +
      '• Solicitar Cadastro na Recepção\n\n' +
      'Um visitante chega ao laboratório com perfil = "Visitante" e reserva_ativa = Falso. Qual será a decisão do sistema?'
    )
    .setChoiceValues([
      'Liberar Entrada Direta, pois todo visitante tem prioridade.',
      'Solicitar Cadastro na Recepção, pois não é Monitor e não possui reserva ativa.',
      'Travar o sistema por erro de leitura das variáveis.',
      'Liberar Entrada Direta, pois pelo menos uma das variáveis foi preenchida.'
    ])
    .setRequired(true);

  // Q7 (Pareada com Q7 do T0: Condicionais Compostas e Operadores Booleanos E / NÃO)
  // (Bateria > 20%) E (Sinal_GPS == Forte) E NÃO (Modo_Economia)
  // Leituras: Bateria = 65% | Sinal_GPS = Forte | Modo_Economia = Sim.
  // Como Modo_Economia é Sim, "NÃO (Modo_Economia)" é Falso -> Não ativa (2ª opção).
  form.addMultipleChoiceItem()
    .setTitle('07. Condicionais Compostas e Operadores Booleanos')
    .setHelpText(
      'Um aplicativo mobile só inicia a sincronização automática em nuvem quando TODAS as condições abaixo são verdadeiras:\n\n' +
      '(Bateria > 20%) E (Conexao_WiFi == Ativa) E NÃO (Modo_Economia)\n\n' +
      'Estado atual do celular: Bateria = 75% | Conexao_WiFi = Ativa | Modo_Economia = Ativado (Sim).\n\n' +
      'O aplicativo iniciará a sincronização?'
    )
    .setChoiceValues([
      'Sim, pois a bateria está alta (75%) e o Wi-Fi está ativo.',
      'Não, pois a condição "NÃO (Modo_Economia)" é falsa quando o modo economia está ativado.',
      'Sim, pois duas das três condições foram atendidas com sucesso.',
      'Não, pois a bateria precisaria estar em 100%.'
    ])
    .setRequired(true);

  // Q8 (Pareada com Q8 do T0: Árvores de Decisão e Estruturas Aninhadas if / elif / else)
  // XP >= 100 -> "Ouro"; SENÃO SE XP >= 50 -> "Prata"; SENÃO -> "Bronze".
  // Valores: 120, 50 e 30 -> Ouro, Prata, Bronze (1ª opção).
  form.addMultipleChoiceItem()
    .setTitle('08. Árvores de Decisão e Estruturas Encadeadas (if / elif / else)')
    .setHelpText(
      'O algoritmo do Ranking da plataforma classifica a patente dos estudantes conforme o XP acumulado:\n\n' +
      'SE XP ≥ 100: "Patente Ouro"\n' +
      'SENÃO SE XP ≥ 50: "Patente Prata"\n' +
      'SENÃO: "Patente Bronze"\n\n' +
      'Três estudantes possuem 120 XP, 50 XP e 35 XP, respectivamente. Quais serão as patentes exibidas para eles, na mesma ordem?'
    )
    .setChoiceValues([
      'Patente Ouro, Patente Prata, Patente Bronze',
      'Patente Ouro, Patente Ouro, Patente Prata',
      'Patente Ouro, Patente Prata, Patente Prata',
      'Patente Prata, Patente Prata, Patente Bronze'
    ])
    .setRequired(true);

  // Q9 (Pareada com Q9 do T0: Modularidade e Encapsulamento com def)
  // Gabarito: 2ª opção (Chamar a função Criar_Card_Produto 6 vezes passando os dados).
  form.addMultipleChoiceItem()
    .setTitle('09. Modularidade e Reuso de Funções (def)')
    .setHelpText(
      'Em um aplicativo Flet, a função Criar_Card(titulo, icone) monta um cartão visual estilizado na tela.\n\n' +
      'Para exibir uma tela de menu com 6 cartões de mesmo estilo visual, qual abordagem aplica corretamente o conceito de modularização?'
    )
    .setChoiceValues([
      'Reescrever todas as 15 linhas de código visual manualmente 6 vezes seguidas dentro do programa principal.',
      'Chamar (invocar) a função Criar_Card 6 vezes (ou dentro de um laço for), passando apenas o título e o ícone de cada cartão.',
      'Criar seis funções diferentes chamadas Criar_Card1, Criar_Card2 até Criar_Card6 com o mesmo código copiado.',
      'Exibir apenas 1 cartão na tela e apagar os outros 5 do aplicativo.'
    ])
    .setRequired(true);

  // Q10 (Pareada com Q10 do T0: Parametrização e Funções com retorno matemático)
  // Calcular_XP(Desafios, Tarefas) = (Desafios * 3) + (Tarefas * 5)
  // Para Desafios = 10 e Tarefas = 4 -> (10*3) + (4*5) = 30 + 20 = 50 (3ª opção, igual à estrutura do T0!).
  form.addMultipleChoiceItem()
    .setTitle('10. Parametrização e Retorno de Funções (def / return)')
    .setHelpText(
      'Considere a função Python definida pela regra:\n\n' +
      'Calcular_Pontuacao(Desafios, Tarefas) = (Desafios × 3) + (Tarefas × 5)\n\n' +
      'Qual será o valor retornado ao chamarmos Calcular_Pontuacao(10, 4)?'
    )
    .setChoiceValues([
      '38',
      '42',
      '50',
      '70'
    ])
    .setRequired(true);

  // ==========================================================================
  // SEÇÃO 4 — AUTOEFICÁCIA COM TECNOLOGIA E PROGRAMAÇÃO (CPSES — IDÊNTICA AO T0)
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 4 — AUTOEFICÁCIA COM TECNOLOGIA (PÓS-TESTE)')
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
  // SEÇÃO 5 — LETRAMENTO EM INTELIGÊNCIA ARTIFICIAL & ENGENHARIA DE PROMPT
  // ==========================================================================
  form.addPageBreakItem()
    .setTitle('SEÇÃO 5 — LETRAMENTO EM INTELIGÊNCIA ARTIFICIAL E ENGENHARIA DE PROMPT')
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
  // SEÇÃO 6 — AVALIAÇÃO DA PLATAFORMA DIGITAL (TRILHANDO CLASSROOM) E CHATBOT TUTOR IA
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
