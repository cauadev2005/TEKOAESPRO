# TEKOÁ — Projeto Gestores do Futuro

Site institucional one-page do projeto TEKOÁ, dedicado à conscientização, educação ambiental, saúde e qualidade de vida.

## Destaques

- Identidade, missão e pilares do projeto
- Organograma e integrantes da equipe
- Jornal interno e avaliação de desempenho
- Painel interativo sobre prevenção do câncer de próstata
- Gráficos com dados oficiais do INCA
- Conteúdo sobre hábitos saudáveis e sinais de atenção
- Página independente com uma sequência visual preparada para apresentação
- Contadores animados e gráfico regional
- Mapa interativo por regiões
- Mapa conceitual “Anatomia em foco” com relações interativas
- Indicador lateral de progresso
- Cards de mito ou fato com revelação
- Modo apresentação controlado pelas setas do teclado

## Fontes da seção Saúde do Homem

- [INCA — Estimativas do câncer de próstata](https://www.gov.br/inca/pt-br/assuntos/cancer/numeros/estimativa/sintese-de-resultados-e-comentarios/cancer-de-prostata)
- [Ministério da Saúde — Câncer de próstata](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/cancer-de-prostata)

O conteúdo é educativo e não substitui avaliação médica.

## Blog e comentários

A página `/#blog` apresenta a publicação sobre SIPAT e SIPATMA e convida o leitor a criar usuário e senha para comentar. O artigo pode ser lido sem cadastro.

As contas e os comentários ficam no `localStorage` desse navegador e endereço. A senha é guardada como hash PBKDF2 com salt. Limpar os dados do site remove os registros locais. Use HTTPS ou localhost para o cadastro e o login.

## Tecnologias

- React
- Vite
- Framer Motion
- Bootstrap Icons

## Executar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
```

Desenvolvido por [@cauadev2005](https://github.com/cauadev2005).

## Roteiro curto para apresentar em sala

### 1. Abertura

> “Nós escolhemos falar sobre câncer de próstata porque informação também é uma forma de cuidado. A ideia desta página é combater o tabu e mostrar que procurar orientação não é motivo de vergonha.”

### 2. Apresente os números

Mostre o primeiro bloco da página e diga:

> “O INCA estima 77.920 novos casos por ano no Brasil entre 2026 e 2028. Em 2023, foram registrados 17.258 óbitos. Além disso, nove em cada dez homens diagnosticados têm mais de 55 anos. Esses números mostram por que essa conversa é importante.”

Ao mostrar o gráfico, explique que as barras representam a estimativa de casos por 100 mil homens em cada região. Ressalte que elas não calculam o risco individual de uma pessoa.

### 3. Explique a prevenção

> “Não existe uma ação única que garanta a prevenção. O que podemos fazer é manter hábitos saudáveis: cuidar da alimentação, praticar atividade física, controlar o peso, não fumar e evitar bebidas alcoólicas.”

Também explique que idade, histórico familiar e maior frequência entre homens negros são fatores que merecem atenção, mas não significam que a pessoa necessariamente terá a doença.

### Momento diferencial: Anatomia em foco

Clique nos quatro pontos do mapa: **Abaixo da bexiga**, **Ao redor da uretra**, **À frente do reto** e **Função reprodutiva**. Explique:

> “A próstata fica abaixo da bexiga, envolve o começo da uretra e está à frente do reto. Essa posição ajuda a entender tanto as mudanças urinárias quanto a forma como o toque retal consegue avaliar parte da glândula.”

Use esse momento para mostrar como a próstata se relaciona com outras estruturas. O conteúdo é um mapa conceitual educativo, e não uma ilustração em proporções anatômicas.

### 4. Fale sobre os sinais

> “No início, o câncer de próstata pode não apresentar sintomas. Mudanças como dificuldade para urinar, diminuição do jato, aumento da frequência urinária ou sangue na urina precisam ser investigadas. Esses sinais também podem ter causas benignas, então não devemos fazer diagnóstico por conta própria.”

### 5. Explique os exames

> “O PSA é um exame de sangue e o toque retal avalia características da próstata. Eles ajudam na investigação, mas nenhum dos dois confirma sozinho o câncer. Quando existe indicação médica, a biópsia é o exame que confirma ou descarta o diagnóstico.”

Informe que o Ministério da Saúde não recomenda rastreamento automático de toda a população sem sintomas. A decisão deve considerar benefícios e riscos e ser conversada com um profissional de saúde.

### 6. Encerramento

> “A principal mensagem do nosso trabalho é simples: cuidar da saúde é um ato de coragem. Informação não substitui o médico, mas pode ser o primeiro passo para procurar ajuda no momento certo.”

Tempo sugerido: **4 a 6 minutos**. Não é necessário decorar tudo; use os títulos e os números grandes da página como guia.

### Usando o modo apresentação

Na página Saúde do Homem, clique em **Apresentar**, no canto superior direito. Use:

- `→` ou barra de espaço para avançar;
- `←` para voltar;
- `Esc` para fechar.
- `P` em qualquer ponto da página para abrir a apresentação rapidamente.

Os cinco slides resumem os pontos principais e podem ser usados na abertura ou no encerramento da explicação.

## Experiência “Quebre o Silêncio”

Clique em **Experiência**, na barra superior da página Saúde do Homem. A dinâmica possui quatro atos:

1. **Número misterioso:** mostre `77.920`, deixe a turma tentar adivinhar e clique em “Revelar resposta”.
2. **Quebre o silêncio:** pergunte por que homens evitam falar sobre saúde e clique nas palavras escolhidas pela turma.
3. **Escolha uma atitude:** peça que a turma escolha ações positivas. Cada escolha acende uma parte do laço azul.
4. **Leve com você:** mostre o QR Code para abrir a página oficial do Ministério da Saúde.

Fala sugerida para encerrar a dinâmica:

> “Hoje nós quebramos quatro barreiras e acendemos quatro atitudes. A conversa não precisa terminar aqui: informação confiável pode ser compartilhada com amigos e familiares.”

A dinâmica leva aproximadamente **2 a 3 minutos** e pode ser usada antes do encerramento da apresentação.

### O que falar durante cada ato

#### Ato 1 — Número misterioso

Mostre apenas `77.920` e pergunte:

> “Antes de eu explicar, alguém imagina o que este número representa?”

Espere algumas respostas e clique em **Revelar resposta**. Depois diga:

> “Esta é a quantidade de novos casos de câncer de próstata estimada por ano no Brasil entre 2026 e 2028. Não é apenas um número: são milhares de homens e famílias que podem ser impactados.”

#### Ato 2 — Quebre o silêncio

Pergunte:

> “Por que alguns homens ainda evitam falar sobre a própria saúde?”

Conforme a turma responder, clique em **Vergonha**, **Medo**, **Preconceito** e **Desinformação**. Quando todas desaparecerem, diga:

> “Essas barreiras não são físicas, mas podem atrasar a procura por orientação. Combater o silêncio também faz parte do cuidado.”

#### Ato 3 — Escolha uma atitude

Peça que a turma escolha quais atitudes considera mais importantes. Clique nas opções citadas e explique:

> “Cada atitude escolhida acende uma parte do laço. Isso mostra que a prevenção e a conscientização não dependem de uma única ação, mas de várias escolhas feitas em conjunto.”

Quando o laço estiver aceso, conclua:

> “O laço só fica completo quando transformamos informação em atitude.”

#### Ato 4 — Leve com você

Mostre o QR Code e diga:

> “Este código leva para a página oficial do Ministério da Saúde. Assim, ninguém precisa depender de informações duvidosas ou mensagens compartilhadas sem fonte.”

Espere alguns segundos para quem quiser apontar a câmera. Depois encerre:

> “Se esta apresentação fizer pelo menos uma pessoa conversar sobre saúde com alguém da família, então ela já cumpriu uma parte importante do seu objetivo.”

### Ordem recomendada da apresentação completa

1. Abra com a hero **Cuidar é coragem**.
2. Mostre os números e o gráfico regional.
3. Explique o mapa conceitual da próstata.
4. Passe rapidamente por prevenção, sinais e exames.
5. Abra a experiência **Quebre o Silêncio**.
6. Encerre com o QR Code e a mensagem final.

Tempo total estimado: **7 a 10 minutos**, incluindo a participação da turma.
