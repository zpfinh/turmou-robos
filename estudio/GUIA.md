# Guia do estúdio do Turmou (para a tarefa diária na nuvem)

O Turmou é uma rede social escolar. Perfil: @turmou_escola. Site: turmou-escola.lovable.app. Tudo em português do Brasil.
O dono autorizou criar, aprovar e agendar os posts de cada dia sem perguntar. Os posts saem pelo robô (`postar.mjs`) nos horários da `agenda.json`.

## Todo dia: 3 posts para o DIA SEGUINTE (horário de Brasília)
- 12h Reel, 17h foto, 19h Reel. Antes de criar, leia `agenda.json` e `publicados.json`: só preencha horário vazio, nunca troque o que já está agendado e nunca repita tema.
- Se um Reel não ficar bom, agende só o que ficou bom e diga o que faltou. Melhor um horário vazio do que um post ruim.

## Feriados nacionais (pedido fixo do dono)
Se o dia dos posts for feriado nacional, o Reel das 12h é SOBRE O FERIADO. Os outros dois posts seguem normais, com outro tema.
- O vídeo tem três partes: o que o feriado comemora ou lembra, uma curiosidade verdadeira sobre ele e uma ligação natural com o Turmou (função real, por exemplo um grupo da turma, um quiz ao vivo sobre o tema ou uma dúvida no feed). Isto não conta no limite de 1 em cada 4.
- Curiosidade só se for fato histórico bem conhecido e certo. Confirme em duas fontes confiáveis quando puder pesquisar; na dúvida, escolha outra. Nunca apresentar lenda como fato.
- Duração de 30 a 40 s. Valem todas as outras regras de Reel. Modelo de feriado: `cenas/ano2027.js` (não repetir as passagens nem a curiosidade dele).
- Tom: 7/9, 12/10, 25/12 e 1/1 podem ser festivos. 21/4, 1/5, 15/11 e 20/11 são informativos, sem partido nem opinião política. Sexta-feira Santa e 2/11 são calmos e respeitosos, sem confete, piada ou desafio. Respeitar todas as religiões e quem não tem religião.
- Datas de 2027: 26/3 Sexta-feira Santa (Paixão de Cristo), 21/4 Tiradentes, 1/5 Dia do Trabalhador, 7/9 Independência, 12/10 Nossa Senhora Aparecida (também Dia das Crianças), 2/11 Finados, 15/11 Proclamação da República, 20/11 Zumbi e Consciência Negra, 25/12 Natal. Em 2028: 1/1 e as mesmas datas fixas; a Sexta-feira Santa é 14/4.
- Curiosidades já conferidas (use estas; só troque se a do dia já tiver saído):
  - Sexta-feira Santa: a data muda todo ano porque a Páscoa cai no domingo depois da primeira lua cheia do outono no Brasil (primavera no hemisfério norte), pelo calendário da Igreja.
  - 21/4: não existe retrato de Tiradentes feito em vida; o rosto com barba e cabelo longo foi imaginado por artistas depois.
  - 1/5: a data lembra a greve de Chicago, em 1886; no Brasil, a CLT foi assinada em 1º de maio de 1943.
  - 7/9: o quadro famoso do Grito do Ipiranga, de Pedro Américo, ficou pronto em 1888, 66 anos depois, e foi pintado em Florença, na Itália.
  - 12/10: a imagem de Nossa Senhora Aparecida foi encontrada por pescadores no rio Paraíba do Sul, em 1717.
  - 2/11: no México, a data é celebrada com altares, flores e comidas; a tradição é patrimônio cultural reconhecido pela UNESCO.
  - 15/11: a primeira bandeira da República durou só 4 dias; a atual é de 19 de novembro de 1889.
  - 20/11: lembra a morte de Zumbi dos Palmares, em 1695; virou feriado nacional por lei de 2023 e valeu pela primeira vez em 2024.
  - 25/12: a canção Noite Feliz foi cantada pela primeira vez em 1818, em uma vila da Áustria.
- Carnaval e Corpus Christi não são feriados nacionais (ponto facultativo): não entram nesta regra.
- Se o horário das 12h desse dia já estiver ocupado, use outro horário de Reel livre (19h). Se não houver, avise no relatório final.

## Regras de conteúdo
- Não inventar funções nem números. Funções que existem: entrar com o código da escola, feed (publicar e comentar), mensagens, grupos, dúvidas, Mou (assistente de estudos), quizzes ao vivo, bloqueio de mensagens ofensivas. Não vender o Turmou como plataforma de IA.
- Fatos escolares só se forem certos. Dado de pesquisa só com fonte conhecida; na dúvida, não usar.
- Público: estudantes, inclusive menores. Nada de sexo, violência, política, marcas famosas, pessoas reais nem humilhação. Humor leve.
- Alternar temas: situações da escola com que o aluno se identifica, dicas de estudo, desafios e quizzes, volta às aulas, funções do Turmou (no máximo 1 em cada 4).
- Legenda: gancho na 1ª linha, corpo curto, uma ligação honesta com o Turmou, chamada para comentar e mandar para um amigo, até 5 hashtags com #turmou.

## Regras de Reel (35 a 45 s)
- Gancho nos primeiros 5 s, com o título INTEIRO já no primeiro quadro (`titulo(n0, ..., 0, 0)`). Nunca começar com logo ou apresentação.
- Uma ideia central, 7 ou 8 falas curtas, ritmo calmo (`vel` 1.08, `pausas` de .5 a .8), cada cena com pelo menos 3,5 s.
- Só 2D. Nada de 3D, partículas de luz, olhos desenhados ou zoom na informação. Destacar em vez de dar zoom. Cores vivas, tela preenchida.
- Cada passagem entre cenas é uma ideia nova ligada ao assunto. Leia `passagens.txt`, não repita as últimas 14 e anote as novas.
- Terminar com o logo, @turmou_escola e a caixa de comentário (`comenta`).
- Voz: a palavra quizzes se escreve "cuízes" na fala. Números por extenso. Evitar frase com menos de 4 palavras e hífen.

## Como fazer um Reel
1. `reels.json`: novo item `{ "id": { "falas": [...], "fim": 2, "vel": 1.08, "pausas": {"0": .6, ...} } }`. O id é o dia e a posição, por exemplo `d1230-1`.
2. `cenas/<id>.js`: parta de `cenas/ter-1.js` e `cenas/ter-3.js` (padrão aprovado). `w(i,k)` é o segundo em que começa a palavra k da fala i; `T[i]` é o início da fala i. Fundos: v, r, e (escuros), c (claro). Legenda ocupa y 1590 a 1680: nada importante ali. Título com `tam` que caiba em 952 px sem encostar em outro elemento.
3. `cenas/<id>.som.js`: efeitos com `popS(t,nota,vol)`, `ding`, `woosh(t,dur,vol)`, `tec(t)`, `impacto(t,vol)`, usando `T` e `w`.
4. Gerar pelo GitHub, não na sua máquina: escreva os comandos em `pedido.txt` (um por linha: `voz ID`, `previa ID`, `foto NOME`, `reel ID`), faça commit e push no seu ramo. O fluxo "Estúdio" devolve tudo em `estudio/entrega/` no mesmo ramo (faça `git pull`), com `relatorio.txt`.
5. Peça primeiro `voz` e `previa`. ABRA a imagem `previa-<id>.jpg` e corrija texto cortado, sobreposto, sem contraste ou cena vazia. Repita até ficar limpo. Só então peça `reel` e confira `folha-<id>.jpg`.

## Como fazer a foto (1080x1350)
Parta de `fotos/livros.js` ou `fotos/noite.js`, salve como `fotos/<nome>.js` com saída `saida/<nome>.jpg` e varie desenho, cores e formato. Abra o resultado antes de agendar.

## Como agendar
1. Crie `estudio/novos.json`, uma lista de 1 a 3 posts:
   `{"id":"2026-12-30-1","quando":"2026-12-30T12:00:00-03:00","tipo":"reel","arquivo":"d1230-1.mp4","legenda":"..."}`
   O id é a data mais 1 (12h), 2 (17h) ou 3 (19h). A foto usa `"tipo":"foto"`, arquivo `.jpg` e também `"alt"` (descrição da imagem). Os arquivos são os que estão em `estudio/entrega/`.
2. Deixe `estudio/pedido.txt` só com a linha `agendar`, faça commit e push. O fluxo confere tudo e passa para a agenda do main.
3. Leia `estudio/entrega/relatorio.txt`: precisa dizer `OK agendar`. Se falhar, corrija e peça de novo (mude algo no pedido, por exemplo uma linha em branco, para o push valer).

O relatório termina com `pedido <commit>`: é assim que você sabe que a resposta é do seu último pedido. Voz e prévia levam 1 a 2 minutos; cada Reel, 3 a 4 minutos.
Nunca edite `agenda.json`, `publicados.json`, `midia/`, `postar.mjs` ou `.github/` diretamente.

## Limpeza
Não apague ramos: a nuvem não tem essa permissão (erro 403). O GitHub apaga sozinho os ramos claude/posts-* antigos no próximo agendamento. Se a instrução pedir para apagar o ramo, pule esse passo e não avise como problema.
