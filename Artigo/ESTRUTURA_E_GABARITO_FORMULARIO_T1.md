# 📋 Formulário Pós-Teste (T1) — Estrutura Atualizada (Questões de Código Python) e Gabarito

**Título do Formulário:** `Questionário Diagnóstico Final (Pós-Teste T1) - Trilhando o Caminho do Código (UFCI-MG & FAPEMIG 2026)`  
**Banner Oficial (1600x400):** [banner-forms-t1-ufci-fapemig.png](file:///c:/Users/victo/OneDrive/Documentos/PROJETO%20FAPEMING/Artigo/banner-forms-t1-ufci-fapemig.png)  
**Script Automático para Google Forms:** [gerar_formulario_t1_google_apps_script.js](file:///c:/Users/victo/OneDrive/Documentos/PROJETO%20FAPEMING/Artigo/gerar_formulario_t1_google_apps_script.js)

---

## 🗂️ Ordem Oficial das 6 Seções do Formulário T1

1. **SEÇÃO 1 — Apresentação, Consentimento e Identificação** (Nome Completo, Código opcional e Ano Escolar).
2. **SEÇÃO 2 — Sua Jornada no Projeto** (Frequência, ferramentas usadas e percepção sobre aprender a programar).
3. **SEÇÃO 3 — Autoeficácia com Tecnologia (CPSES — Pós-Teste)** (Grade Likert 1–5 com as mesmas 6 afirmações do T0).
4. **SEÇÃO 4 — Letramento em Inteligência Artificial e Engenharia de Prompt** (As 3 questões do T0 + 1 questão prática de Contexto + Regras + Formato).
5. **SEÇÃO 5 (Penúltima Seção) — Desafios Práticos de Python (10 Questões de Código das Aulas 01 a 05)** (Qual a saída do código, o que ele faz e encontrar/corrigir erros reais em Python e Flet!).
6. **SEÇÃO 6 (Última Seção) — Avaliação da Plataforma Digital (*Trilhando Classroom*) e do Chatbot Tutor de IA** (Grade Likert 1–5 + depoimento aberto final).

---

## 🔑 Gabarito Oficial da Seção 5 (10 Questões Práticas de Código Python)

| Questão | Matéria da Aula Avaliada | Tipo de Desafio | Gabarito Oficial |
| :--- | :--- | :--- | :--- |
| **Q01** | Variáveis, soma e `f-string` (Aulas 01 e 02) | Qual é a saída de `pontos = 10 + 5` e `print(f"Total: {pontos * 2}")`? | **Opção C:** `Total: 30` |
| **Q02** | `input()` e conversão `int()` (Aula 02) | Encontrar o erro (`TypeError`) ao somar `idade + 5` sem converter o `input()` | **Opção B:** `Porque o input() sempre lê o valor como texto (str); é preciso converter com int(input("Digite sua idade: ")) para poder somar.` |
| **Q03** | Condicionais `if / elif / else` (Aula 02) | Qual é a saída para `nota = 65` (`>= 70` Aprovado, `>= 40` Recuperação)? | **Opção B:** `Recuperação` |
| **Q04** | Operadores lógicos `and`, `True` e `False` (Aula 02) | Qual é a saída e o motivo para `nivel = 12` e `tem_chave = False`? | **Opção B:** `Baú Trancado!, porque o operador "and" exige que as DUAS condições sejam verdadeiras, mas tem_chave é False.` |
| **Q05** | Tratamento de erros `try / except ValueError` (Aula 03) | O que o código faz quando o usuário digita `"três"` em vez de `3`? | **Opção C:** `O bloco except ValueError impede o programa de travar e mostra: "Ops! Digite apenas números inteiros!".` |
| **Q06** | Laços de repetição `for` com `range(1, 4)` (Aula 03) | Qual é a saída do acumulador `moedas` somando `+2` em 3 repetições? | **Opção B:** `6` |
| **Q07** | Listas: `.append()`, índice `[0]` e `len()` (Aula 03) | Qual é a saída de `print(mochila[0], len(mochila))` após adicionar `"Espada"`? | **Opção C:** `Poção 3` |
| **Q08** | Dicionários `{chave: valor}` e alteração de chave (Aula 04) | Qual é a saída após atualizar `heroi["nivel"] = 6`? | **Opção B:** `Luna está no nível 6` |
| **Q09** | Modularização com `def`, parâmetros e `return` (Aula 04) | Qual valor retorna `calcular_xp(3, 2)` onde `(3 * 10) + (2 * 20)`? | **Opção C:** `70` |
| **Q10** | Interfaces Visuais com `Flet` e eventos `on_click` (Aula 05) | Encontrar qual comando faltou chamar na função do botão para atualizar a janela | **Opção B:** `page.update()` |

---

## 🔑 Gabarito da Seção 4 (Letramento em IA e Engenharia de Prompt)

- **Pergunta 1 (O que descreve uma IA Generativa):**  
  ✅ **Opção B:** *"Um sistema matemático que prevê qual é a próxima palavra/código mais provável com base em padrões de textos que ele 'leu' durante seu treinamento."*
- **Pergunta 2 (Uma IA sempre entrega respostas corretas e códigos sem erros?):**  
  ✅ **Opção B:** *"Falso"*
- **Pergunta 3 (Escala Likert 1–5 de autoconfiança em Engenharia de Prompt):**  
  📈 Medida comparativa direta com a Pergunta 3 da Seção 5 do T0 ($\Delta\text{Prompt}$).
- **Pergunta 4 (Aplicação prática de Contexto + Regras + Formato):**  
  ✅ **Opção B:** *"Atue como um tutor de Python para iniciantes (Contexto). Explique por que meu laço while travou usando apenas exemplos simples de terminal, sem bibliotecas externas (Regras), e mostre a explicação comentada linha por linha (Formato)."*
