# Calculadora de Regas 99

Calculadora e diário de cultivo para quem faz **cropsteering** em cultivo indoor com a **receita KROMA**, a **Athena Pro convertida**, o **EasyCoco**, o **King Solomon Convertida**, o **Advanced Nutrients Convertida** ou a **Equilibrada (Coco)**. É uma página única, em português, que funciona direto no navegador, inclusive no celular.

## O que ele faz

- **Cronograma de irrigação (P0–P3):** calcula o horário e o volume de cada disparo conforme o estágio do cultivo (vegetativo, stretch, bulk, maturação), o tamanho do vaso e o EC desejado.
- **Metas de runoff** em porcentagem e em mL, com o runoff esperado de cada rega no gráfico.
- **Seis receitas:** KROMA, Athena Pro convertida, EasyCoco (Partes A, B e C), Equilibrada (Coco), King Solomon Convertida e Advanced Nutrients Convertida (pH Perfect), os dois últimos convertidos para os mesmos sais. Cada receita mostra as gramas por litro e o EC de cada fase, e o King Solomon usa as doses da tabela do fabricante dentro das fases de sempre (Stretch semanas 1-3, Bulking semanas 4-7 e Maturação semanas 8-9). A **Equilibrada (Coco)** foi calculada a partir de metas em ppm por fase (base: estudos de N e P na floração e práticas comuns em coco), com EC estimada; é uma proposta e não uma receita testada. A Rega do diário também aceita as seis, ou um nome digitado por você.
- **Receita em pó:** gramas de cada sal para o seu tanque, na ordem certa de dissolução.
- **Frascos concentrados:** quanto usar de cada frasco por litro e por tanque, com pote de 100 mL, 250 mL, 500 mL ou 1 litro.
- **Calendário do cultivo:** registre Rega, Foliar, Poda, Treinamento, Colheita e Cura por dia, com EC de entrada e saída, pH, runoff, peso e anotações.
- **Fases do cultivo:** informe as datas de Vega e Flora e veja os dias de cada fase. O canto do calendário mostra Vega, Flora, Secagem ou Cura conforme o dia.
- **Várias plantas**, cada uma com o próprio calendário. Você pode **arquivar** as que já terminaram e **restaurar** quando quiser, sem perder nenhum dado.
- **Gráficos do diário** (EC e runoff, regas, sais, custo acumulado e custo por litro), com período escolhível, eventos (poda, treino, foliar, chá, transplante) e faixas alvo que você pode ligar e desligar uma a uma:
  - **Volume ideal e runoff por data:** a referência de cada dia acompanha o vaso daquela data, não só o vaso atual. O runoff alvo é sempre em % da água aplicada.
  - **Info do mouse:** escolha o que aparece ao passar o mouse, com modelos prontos (Básico, Completo, Custos, Sais) e o seu próprio modelo salvo.
  - **Comparar:** dois dias, dois períodos (editáveis ou automáticos) ou várias plantas lado a lado.
  - **Duplo clique** num dia do gráfico (ou da linha do tempo) abre aquele dia no diário.
  - **Salvar imagem** e **PDF / Imprimir** (relatório do período com resumo, transplantes, gráficos e tabela de regas; escolha "Salvar como PDF" na impressão).
  - **Cores acessíveis** (paleta para daltonismo) e marcadores de formas diferentes em cada linha; botão para voltar às cores clássicas. Cada eixo tem título e cor própria, e a legenda diz se a série usa o eixo esquerdo ou direito.
  - **EC alvo por fase** (acompanha a receita e a fase de cada rega), **semana da fase** (V = vega, F = flora) no eixo do tempo e gráfico de **intervalo entre regas** com a mediana.
  - **Anotações:** clique num dia e escreva uma nota; ela aparece nos gráficos, no balão do mouse e no PDF.
- **Resumo da planta:** setas de tendência (últimos 7 dias contra os 7 anteriores) nas médias. As seções do resumo recolhem e o app lembra o que você deixou aberto; no celular elas começam recolhidas.
- **Vaso e substrato por data:** registre um **Transplante** (vaso de origem e destino, substrato) e o app passa a usar o vaso certo em cada data. Os dias antes do transplante continuam com o vaso antigo.
- **Tanques compartilhados:** um tanque preparado em um diário aparece nos outros, e você pode ocultá-lo só em um diário.
- **Meus gráficos:** no Resumo, em "Meus gráficos", toque em "+ Criar gráfico", escolha os dados (EC, pH, runoff, volume, custo…), o eixo esquerdo ou direito, linha ou barra e a cor. Os gráficos ficam salvos, podem ser editados (✎) ou excluídos (×) e seguem o período escolhido nos filtros dos gráficos.
- **Fabricar frascos:** no cartão "Metas de Irrigação" escolha o frasco, o volume e a quantidade e toque em "+" para montar uma lista. Cada item mostra os gramas de sal; "Fabricar" desconta os sais do estoque e soma os frascos prontos no estoque de frascos concentrados. A prévia mostra os gramas de sal para o frasco escolhido, e o estoque registra a data de cada fabricação ("feito em") na linha do frasco.
- **Estoque com aviso:** digite quanto você tem de cada insumo; o app desconta o gasto, mostra quantos tanques ainda dá para fazer e avisa (selo ⚠ no título e lista no painel) quando algo acabou ou está abaixo do limite que você definir.
- **Resumo da planta:** linha do tempo das fases, alertas de EC e runoff, receita atual, indicadores de colheita e secagem e comparação entre plantas.
- **KROMA sem Cal Absolute:** na receita KROMA há uma caixa para a Maturação trocar o Cal Absolute por Sulfato de Potássio. É uma aproximação nossa (Ca ~17% menor e mais enxofre), não a receita original.
- **Foliar com estoque:** o Foliar usa os mesmos insumos da Rega (dose por litro × Total mL), então o gasto desconta do estoque e aparece no painel Custo. Foliares antigos foram convertidos sozinhos.
- **Custo dos sais:** você digita o preço de cada sal (R$/kg) e, a cada tanque registrado como Nutrientes no diário, o app soma o gasto em gramas e o custo do ciclo. Se houver colheita com peso, mostra o custo por grama. Os preços ficam só no seu aparelho. Com mais de um diário, alterne entre "Este diário" e "Todos os diários" e veja a tabela Resumo por diário (regas, tanques, custo e R$/g colhida).
- **Backup:** exporte e importe todos os seus dados.
- Tema claro e escuro.

## Como usar

Abra o link da página no navegador. Não precisa instalar nem criar conta.

Para usar sem internet, baixe a pasta inteira e abra o `index.html` no navegador, ou use o arquivo único `index-unico.html`, que já tem tudo dentro e pode ser guardado ou enviado sozinho.

## Estrutura do projeto

| Arquivo | O que tem |
|---|---|
| `index.html` | Estrutura da página (cartões, botões, formulários) |
| `estilo.css` | Todo o visual (tema escuro e claro) |
| `js/01-receitas-calculadora.js` | Receitas, sais, frascos, calculadora de rega e cronograma |
| `js/02-calendario-custo-resumo.js` | Calendário, tipos de tarefa, tanques, custo, estoque e resumo da planta (linha do tempo) |
| `js/03-graficos.js` | Gráficos, comparações, imagem e PDF |
| `js/04-diario-tarefas.js` | Plantas, dados do diário, tarefas e insumos |
| `js/05-plantas-semana-layout.js` | Troca de planta, vaso e substrato por data, semana do diário e layout |
| `build.js` | Gera o `index-unico.html` (precisa do Node: `node build.js`) |
| `index-unico.html` | Versão em arquivo único, gerada pelo `build.js` (cerca de 9% menor, sem indentação e comentários) |

Os arquivos de `js/` carregam nessa ordem e compartilham as mesmas variáveis. Depois de mexer em qualquer um, rode `node build.js` para atualizar o arquivo único.

## Sais usados

| Sal | Produto de referência | Garantia |
|---|---|---|
| Nitrato de cálcio | Haifa Cal Prime | 17% N, 33% CaO (23,5% Ca) |
| Cálcio sem nitrogênio (só na Maturação da KROMA) | Haifa Cal Absolute | 30,1% Ca, 42,2% CaO, 0% N |
| Nitrato de potássio | Haifa | 13% N, 2% P₂O₅, 44% K₂O |
| Sulfato de magnésio | Multi marcas | 9% Mg, 12% S |
| MKP (fosfato monopotássico) | Haifa | 51,5% P₂O₅, 34% K₂O |
| Sulfato de potássio | Yara Tera | 50% K₂O, 17,5% S |
| Micronutrientes | Micromix (Rigrantec) | 4% N, Fe 7%, Mn 3,3%, B 0,7%, Zn 0,6%, Cu 0,2%, Mo 0,1% |

## Aviso importante

Esta é uma ferramenta de apoio, não uma recomendação técnica. Os valores são uma referência de partida:

- A conversão da **Athena Pro** é uma aproximação feita com os sais disponíveis:
  - **Macronutrientes:** 95–98% de fidelidade (o menor valor é no vegetativo).
  - **Micronutrientes:** cerca de 55%. Como o Micromix é um produto único, não dá para acertar todos ao mesmo tempo. Zinco e boro ficam 5–10% fora (89–95% de fidelidade), o ferro fica em cerca de 83–89% e o cobre em cerca de 59–64%, o manganês fica mais que o dobro (cerca de 2,3 vezes) e o molibdênio fica bem abaixo. Os números foram calculados na fase de **Bulk** (EC 2,4), e nas outras fases o resultado é parecido.
  - Os micros da Athena vêm de garantias de rótulo arredondadas, então esses percentuais são estimativas.
- A conversão do **King Solomon** também é uma aproximação feita com os sais disponíveis:
  - **Macronutrientes:** cerca de 89% de fidelidade. O nitrogênio, o fósforo e o potássio vêm do rótulo. O enxofre é o mais distante (80–83%).
  - **Micronutrientes:** cerca de 35%. O ferro chega ao alvo (cerca de 98–107%), o manganês fica em cerca de 47%, o boro em 26–32% e o cobre em cerca de 18–22%, o molibdênio em cerca de 23% e o zinco abaixo de 12%. Como o Micromix é um produto único, não dá para acertar todos ao mesmo tempo.
  - Cálcio, magnésio, enxofre e micros foram estimados pelas faixas da ficha de segurança do fabricante, que não informa o teor exato, então esses percentuais são estimativas e os micros são pouco confiáveis.
- A conversão do **Advanced Nutrients pH Perfect** é a menos precisa das quatro:
  - **Macronutrientes:** cerca de 80%. Nitrogênio, fósforo, potássio e cálcio ficam em 97–99%, e o magnésio em cerca de 90%. O enxofre fica bem acima do alvo (cerca de 3,5 vezes), porque o magnésio da fórmula original vem como nitrato de magnésio, e com sulfato de magnésio o enxofre acompanha.
  - **Micronutrientes:** não foram convertidos. A ficha só dá o limite máximo de cada micro e não lista o ferro, então o Micromix foi mantido em uma dose fixa (0,015 g/L por mL/L de cada parte, ou 0,06 g/L na dose de 4 mL/L).
  - A ficha de segurança só informa faixas de concentração e deixa parte da fórmula como segredo industrial, então os valores de cálcio, magnésio e enxofre são estimativas.
- Sempre confirme o EC e o pH da solução com o seu **medidor** e ajuste ao seu cultivo, à sua água e aos seus sais.

## Privacidade

- O app **não envia nada para a internet**. Não há anúncios, cadastro, rastreamento nem servidor.
- Tudo o que você registra fica **salvo só no navegador do seu aparelho**. Ninguém mais vê.
- Por isso, **faça backup de vez em quando** (menu ⋯ → Exportar). Se você limpar os dados do navegador ou trocar de aparelho, só o arquivo de backup traz seus registros de volta (menu ⋯ → Importar).
- O código está todo nos arquivos desta pasta (sem dependências externas). Você pode abrir e ler antes de usar.

## Fontes

- **Receita KROMA:** doses e estratégia de irrigação fornecidas pelo autor do app.
- **King Solomon:** tabela de alimentação do fabricante (Feed Chart, em g/galão, convertida para g/L), rótulos dos produtos e fichas de segurança (SDS) em [ksolomonag.com](https://ksolomonag.com).
- **Advanced Nutrients:** fichas de segurança (SDS) do pH Perfect Grow, Micro e Bloom (composição e densidade) e a tabela de doses do fabricante em [advancednutrients.com](https://www.advancednutrients.com).
- **EasyCoco:** tabela de alimentação e observações do fabricante ([easycoco.com.br](https://www.easycoco.com.br)).
- **Athena Pro:** tabela de alimentação da própria Athena (linhas Core, Grow e Bloom, regimes Normal e Heavy), usada como alvo da conversão.
- **Garantias dos sais:** rótulos dos produtos usados pelo autor. O nitrato de cálcio Haifa Cal Prime (17% N, 23,5% Ca) também foi conferido na [Custom Hydro Nutrients](https://customhydronutrients.com/collections/haifa-cal-prime-17-0-0-with-23-5-calcium).
- **Micromix (Rigrantec):** garantia de rótulo do fabricante.
- **Cálculos de EC, concentração dos frascos e fidelidade da Athena:** feitos para este app a partir dos dados acima.

## Energia (watts)
- No diário: menu `···` → **Energia (W)**. Informe equipamento (luz, ventilador, bomba…), watts e horas/dia. Vale do dia lançado até um novo lançamento do mesmo equipamento (0 W desliga) ou o último dia do diário.
- Em **Custos → Energia**: informe a tarifa (R$/kWh). O consumo (kWh × tarifa) entra no custo total e no resumo por diário.
- Cada lançamento de Energia tem **Ligado desde** e **Até (opcional)**: dá para pôr um equipamento desde o início mesmo lançando em outro dia.
- Energia: o campo **Instalado em** move o lançamento para esse dia (bolinha no diário) e a linha do tempo mostra o ícone ⚡ com instalado / aumentou / diminuiu (W).
- Energia: campo **Observação** em cada lançamento (aparece na linha do tempo) e gráfico **Energia (consumo e gasto)** em Gráficos: barras de kWh/dia e linha do gasto acumulado em R$ (usa a tarifa de Custos).
- Resumo da planta: cartões Dias de vida, Ciclo, Fase (Vegetativo / Generativo · Stretch, Bulk, Maturação) e Vaso (somente leitura; o vaso se muda na calculadora ou por Transplante).
- Botão **CS** ao lado do tema: oculta/mostra todo o Crop Steering (gráfico P0→P3, cronograma, metas de irrigação, campos de P1/P2/vazão/luzes, mantendo o diário intacto). A escolha fica salva.
- Receita própria: setas ◀ ▶ no cabeçalho de cada sal (ou frasco) da receita própria definem a ordem de mistura exibida e usada no tanque. Com o CS oculto, o campo **Litros de rega por vaso (L/dia)** define o volume de rega (total do cultivo e autonomia). Resumo da planta mostra a legenda de estímulo (vegetativo/generativo).
- Diário: tarefa **Ambiente** (menu ···): distância painel→copa, PPFD, CO₂, temperatura dia/noite, umidade dia/noite, tamanho do ambiente e observação.
- Calculadora: tabela **Frascos por receita** (mL de cada frasco por tanque, com a fase e o EC atuais, e g/L de sais) acima de Fabricar frascos.
- Tabela **Sais por vaso**: gramas de cada sal consumidas por vaso por dia (rega por vaso × g/L de cada receita, no EC de referência).
