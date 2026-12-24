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
- Botão **ORG** (ao lado do CS): modo orgânico, oculta receitas de sais, receita em pó, frascos concentrados, fabricar frascos, EC desejado, botão Tanque do diário e os sais/frascos do custo e do estoque. A escolha fica salva.
- Substrato **Solo orgânico (vivo)**: ajuste ESTIMADO (mínimo de 4 regas no P1, P1/P2 bem menores, intervalo longo); não vem de manual de crop steering — ajuste pelo peso do vaso e pelo teste do dedo.
- **Exportar diário para fórum** (botão no fim do Diário): escolhe planta, período (De/Até ou atalhos), formato (BBCode, Markdown ou texto simples) e o que incluir; gera o texto por semana (regas, manejo, ambiente, energia, anotações) com marcação de onde pôr as fotos, pronto para copiar e colar.
- Exportar para fórum: limite de caracteres (padrão 10.000); se passar, o texto é dividido em vários posts (por semana), cada um com seu botão de copiar e contador.

## Versão
- **v1.0** — primeira versão publicada. O número aparece ao lado do título; para mudar, edite o texto `v1.0` no `index.html` (tag `<small class="ver">`) e rode `node build.js`.
- Diário: tarefa **Cobertura de solo** (tipo, espessura, observação); legenda de "Meus gráficos" clicável (clique oculta/mostra, duplo clique isola).
- Meus gráficos: escolha de eventos (poda, treino, foliar, chá, transplante, cobertura) no editor e legenda "Eventos" para ocultar/mostrar; Custos: tabela mostra sempre todos os sais e insumos.
- Custos: bloco **Solo** (preço do litro, litros iniciais, soma dos vasos novos a cada transplante) entra no custo total.
- Solo orgânico: meta de runoff 0–10% (faixas dos gráficos e resumo) e aviso na Rega do diário quando o runoff passa de 15% da rega.
- **Espaços** (estufa/tenda/quarto): em Custos, crie espaços e atribua as plantas; a energia de um equipamento (mesmo nome) conta uma vez por espaço e é rateada entre as plantas; vale também no gráfico de energia.
- Card **Espaços de cultivo**: tamanho (L×P×A), luz (W), exaustor, duto, curvas e filtro de carvão; calcula volume em litros, vazão necessária (maior entre 1 troca/min e o calor da luz), exaustor a escolher, rendimento real, admissão e aviso de perda de rendimento. Estimativas gerais, não valores de fabricante.
- **Guia** passo a passo (botão no topo; abre sozinho na primeira visita sem dados salvos).
- Espaços: recolher/expandir (card e cada espaço), luz ideal por área, **equipamentos do ambiente** (W e horas/dia editáveis) com custo por hora ligada, dia e mês. Diário: botão **Equipamentos** fora do menu ···. Guia centralizado na tela.
- Guia: seta vermelha apontando o botão explicado (CS, ORG, Guia, tema); lista de equipamentos do espaço reorganizada.
- Custos: preço do solo por tipo de substrato (coco, fibra, lã de rocha, orgânico) e tipo de solo por planta; litros arredondados.
- Espaços: unidade de vazão (m³/h, CFM, m³/min), potência (%) do LED por equipamento, luz do ambiente calculada pelos equipamentos.
- Diário igual em qualquer modo: botão Ambiente fora do menu ···, Equipamentos no menu; Tanque disponível no orgânico, com adicionar/remover sais e insumos.
- Guia: passo de layout, botão Sair do guia mais visível. Subtítulo "Diário de cultivo".
- Diário/Ambiente: potência do LED e do ventilador em W ou % (calcula pela potência cadastrada do equipamento); guia com seta diagonal saindo da caixa.
- Definir início: escolha o **espaço da vega** e o **espaço da flora** (com "+ Criar novo espaço"); equipamentos do Ambiente e rateio de energia seguem o espaço da fase atual. Sais: **Sulfato de Potássio (Yara)** e **Cálcio (Haifa Cal Absolute)** (dados salvos são migrados).
- Aviso ao abrir: app é ajudante de regas, não verdade absoluta, receitas feitas com IA; depois abre o guia (toda abertura).
- Guia: 5 passos sobre receitas editáveis (abre uma receita própria temporariamente e restaura a receita original ao sair).
- Aviso inicial: "ajudante de regas / diário de cultivo". Potência (%) dos equipamentos sobe de 1 em 1. "Plantas em cada espaço" mostra só onde a planta está agora (troca em "Definir início"). Setas do Resumo coladas no nome. Guia: passo sobre criação de frascos.
- Histórico de preços (`kromaL_precos_h`): ao mudar o preço de um item, o novo valor vale a partir da data da mudança; tanques, regas e foliares antigos mantêm o preço da época (custos, gráficos e resumo). Editor em Custos > "Histórico de preços" (corrigir data/preço ou apagar linhas).
- Histórico estendido: tarifa de energia (`kromaL_tarifa_h`) e preço do solo por tipo (`kromaL_solo_precos_h`) também valem a partir da data da mudança (energia calculada dia a dia). Regas de dias passados congelam as doses da época (`params.snap`), então mudar a receita depois não altera gasto/custo antigos. Todos editáveis em Custos > "Histórico de preços".
- Rega: o campo EC (entrada) é só registro; não altera mais as doses/volumes dos frascos.
- Melhorias (js/08-melhorias.js): calendário do mês (botão ▦ Mês: bolinhas por tipo, fases vega/flora, resumo com regas, litros e custo), avisos no topo do dia (sem rega, tanque no fim, itens sem preço), tarefas feitas recolhidas em uma linha (botão "Feitas: recolhidas/abertas"), cartões recolhíveis com estado lembrado (Gráfico, Metas, Receita em pó, Frascos, Notas), botão flutuante + Rega e abas em Custos (Insumos, Energia, Solo, Histórico).
- Energia agora vem dos equipamentos dos Espaços (vega e flora, desde o início da planta; mudar W/h/% vale a partir do dia). O lançamento 'Equipamentos' saiu do menu do diário (lançamentos antigos ainda contam se a planta não tiver espaço com equipamentos).
- Ambiente: removida a seção 'Outros equipamentos deste ambiente' (equipamentos ficam só em Espaços).
- Linha do tempo reinicia no dia 1 ao começar a flora (dias e semanas); tarefas feitas ficam compactas (toque para editar, recolhem ao sair); Ambiente sem Pot. LED/ventil.; menu ··· tem botão **Equipamentos** (cadastrar/mudar potência dos equipamentos do espaço da planta).
- Estoque: com o frasco contado/fabricado, as regas (de todas as plantas) depois dele baixam só o frasco; o sal já foi baixado na fabricação e não é descontado de novo.
- Removido o botão 'Feitas: recolhidas/abertas': tarefas feitas ficam sempre compactas; toque para editar.
- Estoque: regas do mesmo dia (ou depois) da contagem/fabricação do frasco também baixam só o frasco, mesmo se criadas antes.
- Estoque: data de fabricação dos frascos editável; sais com mais casas decimais (g/kg com 3 casas) no estoque e no custo.
- Rega: seletor 'Descontar do estoque de' Sais (g) / Frascos (mL); só o escolhido é baixado. Novas regas vêm em Frascos se houver frasco no estoque, senão Sais; regas antigas ficam em Automático.
- Custo: regas descontadas dos Frascos aparecem como frasco (mL) com 'custo pelos sais', sem listar o gasto dos sais.
- Custos: separados em 'Este diário / Todos os diários' (só regas e tanques, sem fabricação de frascos) e 'Custos totais' (inclui sais gastos na fabricação; regas feitas com frascos não contam de novo).
- Fabricação: o estoque segue o momento do registro; editar a data só muda a data do custo. Aviso 'sem preço' ignora frascos.
- Estoque: sais em pó agora em gramas (g); líquidos seguem em L.
- Custos: dois quadrados no topo ('Este diário': insumos, energia, solo, total; 'Total geral': todos os diários + frascos fabricados). Abas e detalhes mostram sempre só o diário aberto.
- Compras: 'Registrar compra' no Estoque (item, data, quantidade, preço pago). Soma ao estoque, o preço (R$/kg ou R$/L) vale a partir da data da compra (histórico de preços) e a lista de compras entra em 'Comprado até agora' no Total geral.
- Estoque e custos num cartão só: coluna com o preço atual (R$/kg ou R$/L) em cada item do estoque; compras em seção recolhível; custos (insumos, energia, solo) recolhidos dentro do mesmo cartão. Quadrados de resumo removidos.
- Título 'Fabricar frascos' em destaque.
- Título 'Fabricar frascos' no mesmo estilo dos títulos dos cartões (azul, maiúsculo).
- Estoque: removidas as linhas duplicadas 'Frasco X (mL)'; ficam só os 'Frascos concentrados'. Custo: frascos com as mesmas colunas dos insumos adicionados (gasto, R$/L editável — padrão pelo preço dos sais —, custo).
- Tanque: seletor 'Fazer o tanque com' Sais (g) / Frascos que já tenho (mL); com frascos, os sais que têm frasco saem do estoque de frascos e o custo aparece na linha do frasco.
- Tanque com frascos: os sais que têm frasco no estoque aparecem e se editam em mL do frasco (e nos chips); os sem frasco continuam em g e saem do estoque de sais.
- Equipamentos: edição com botões − / + (W de 10 em 10, horas de 0,5 em 0,5), atalhos de horas (6/12/16/18/24 h), controle deslizante de horas e de potência em uso (1–100%, de 1 em 1%) e consumo kWh/dia e kWh/mês ao vivo. Vale no modal Equipamentos e na tela de Espaços.
- Tarefa feita: ao Recolher a edição volta para a linha compacta; resumo (Poda etc.) com texto menor.
- Cartões de equipamento compactados (fonte pequena, igual ao diário).
- Equipamentos: cada um numa linha só (nome, W, h/dia, %), sem botões extras.
- Equipamentos: cadastro com nome, watts totais e horas/dia; a % de potência de cada equipamento é informada no diário (tarefa Ambiente) e vale até o próximo registro; a energia usa essa % por dia.
- Equipamentos: horas ligado por dia também vêm do diário (tarefa Ambiente, junto com a %); o cadastro do equipamento tem só nome e watts totais.
- Diário: botão próprio 'Equipamentos' (saiu do menu ···); a tarefa guarda horas ligado e % de cada equipamento; ao digitar a %, o W entre parênteses atualiza na hora; valores do dia anterior continuam valendo (inclusive ao trocar de espaço vega→flora, casando pelo nome do equipamento). Ambiente voltou a ter só temperatura/umidade etc.
- Rega: selects Receita e Fase na tarefa; trocar atualiza EC e P1/P2 do diário (e a calculadora); resumo pequeno da rega (receita · fase · EC · pH · P1/P2 · total) na linha compacta.

- Custos gerais: aba nova em Custos; cada planta paga só a parte do tanque que usou (rateio por litros regados) e a sobra do tanque + frascos em estoque ficam em Custos gerais.

- Datas de entrada/saída da planta no espaço (vega e flora), em "Definir início"; energia só conta dentro delas (kromaL_espd).

- Tanque: "Completar com água" (dilui, EC cai) e rega com mais de um tanque (params.tanquesX, mL por tanque; o principal fica com o resto).

- Ajuste: "Adicionar mais água com nutrientes" soma volume e sais (mesma concentração); rega com vários tanques completa sozinha o que falta (params.tanqueMl + tanquesX), editável.

- Tanque novo pode ser integrado a um tanque antigo (tqIntegrar: soma volume e sais, EC média ponderada; desfazer disponível).

- Descartar água velha do tanque: litros restantes viram gasto em Custos gerais (q.descartado), tanque sai da lista de rega; dá para reativar.
- Formulário do tanque enxuto: descartar, somar a tanque antigo e origem (sais/frascos) ficam em "Mais opções".

- Tanque em edição não mostra mais o resumo (descrição + chips) acima dos campos.

- Guia atualizado: tanque/rega com tanque, sais x frascos, fabricar frascos, estoque e custos, compras, custos gerais, espaços (datas) e equipamentos.

- Custos > aba Divisão: insumos por planta, por tanque (uso por planta, sobra/descarte) e energia por espaço de cultivo. Guia: seta de Fabricar frascos aponta o título.

- Custos > Solo simplificado: uma linha por planta (tipo, litros, custo) e só o preço do tipo em uso.

- Diário: tarefas feitas de treinamento/poda/ambiente agora têm resumo compacto (lista dos treinamentos, painel/temp/umid); ao abrir uma tarefa feita ela abre em modo edição (Recolher), sem o formato antigo.

- Diário: resumo compacto de tanque (litros), foliar e transplante; lista de treinamento (Amarra, Scrog, Super cropping) e × também na 1ª linha de poda/treino; equipamentos mostram valor anterior → novo.

- Diário: cobertura de solo feita tem resumo compacto (tipo, espessura, nota).

- Listas de sugestões (treinamento, poda, cobertura, equipamento, vaso…) agora usam um menu próprio que sempre abre ao tocar no campo, mesmo com texto.

- Cobertura de solo: campo "Litros usados" na tarefa; custo = litros × preço do litro por tipo (aba Solo em Custos, kromaL_cob_precos).

- Avisos: cobertura, solo e energia sem preço/tarifa também avisam e levam à aba certa de Custos.

- Botão ↑ para voltar ao topo da página; lista de integrar tanques não mostra mais tanques descartados ou 100% usados. Gráficos: custo dia/acumulado com legenda própria, novos gráficos Clima e VPD, tooltip com tanque/cobertura/ambiente/energia e campos novos em Meus gráficos.

- VPD (gráficos Clima/VPD): calculado com a temperatura do AR informada no Ambiente (SVP = 0,6108·e^(17,27·T/(T+237,3)); VPD = SVP·(1−UR/100)). O app NÃO desconta 1–2 °C da superfície da folha; para VPD de folha, informe a temperatura já descontada. A faixa ideal do gráfico (0,8–1,5 kPa) é fixa.
- Guia: agora há um menu (botão Guia) com o Guia geral e um guia por função (receitas, diário, tanques, estoque, custos, espaços, gráficos).
- Guias detalhados: passos por botão do diário, abas de custos, estoque/compras, espaços e gráficos; o guia abre as áreas sozinho e aponta com a seta (e restaura ao sair).

- Tanque integrado: o resumo do diário mostra "Integrado ao tanque X · +N L" e o tanque que recebeu mostra "inclui +N L integrados".
- Guia: seta curta apontando direto para o alvo (sem cruzar a tela) e rolagem instantânea.

- Rega: botão "+ Usar 2 tanques nesta rega" aparece assim que existe algum tanque (antes só depois de escolher um tanque).
- Guia: novo passo “Criar insumos” (diário, tanques, estoque, custos). Resumo da planta: o “Vaso” agora mostra o vaso de hoje (considera transplantes), não o último.
- Estoque: cada item tem na mesma linha duas colunas, preço (R$/kg ou R$/L, editável, sincronizado com Custos) e quantidade em estoque.
- Custo e Estoque voltaram a ser dois quadrados separados (Custo em cima, Estoque abaixo); “Criar insumo” fica no topo do quadro Custo.
- Energia: cada espaço de cultivo pode ter a própria tarifa (R$/kWh), no cartão do espaço ou na aba Energia de Custos; sem ela vale a tarifa padrão. Custo e gráficos usam a tarifa do espaço onde a planta estava em cada dia.
- Estoque: a unidade (g, L, mL, R$/kg, R$/L) fica dentro de cada lacuna.
- Estoque e Custo: lacunas só de leitura; o botão Editar (no topo de cada quadro) libera a digitação e vira Concluir. Resumo da planta: o vaso depois do último transplante vem do próprio transplante lançado no diário.
- Estoque e Custos: colunas alinhadas (preço | estoque; gasto | unidade | preço | total) e “–” onde não há valor.
- Custos: removida a “tarifa padrão” (cada espaço informa a sua); o total de cada aba (Insumos, Energia, Solo e cobertura) soma só os itens daquela aba.
- Estoque e Custos: unidade colada no valor (20,25 R$/kg · 944 g) e cabeçalhos de coluna (Preço, Estoque; Gasto, Preço, Total).
- Custos: nova aba “Custos totais” com o custo total por planta (insumos + energia + solo + cobertura, e por grama colhida) e o total de todas.
- Estoque e Custos: valor e unidade agora ficam juntos dentro de uma mesma “pílula” (20,25 R$/kg · 944 g).
- Planta nova: começa sem sobras de espaço/datas de uma planta antiga do mesmo número; a aba Divisão só lista em “Energia por espaço” quem de fato consome.
- Correção: a energia de uma planta não selecionada era calculada com o espaço da planta selecionada; agora cada planta usa o próprio espaço e datas, e Custos mostra o mesmo valor independente da planta aberta no diário.
- Rega: tanque 100% usado não aparece mais na lista (só na rega que já o usa). Resumo da planta: em Flora mostra “Dias de flora”.
- Resumo da planta: “Ciclo Flora - N dias”. Custos › Divisão: cada tanque abre e fecha para mostrar a divisão (plantas, descarte, sobra).
- Vaso inicial: novo campo junto das datas de Vega/Flora. Vale até o 1º transplante (que já abre com “de” = vaso inicial); sem transplante, é o vaso atual. O Resumo usa o vaso da data.
- Exportar: um só botão “Exportar PDF / imagem” abre uma lista para escolher o que entra (resumo, eventos, anotações, custos da planta, tanques, tabela de regas, linha do tempo e cada gráfico); a escolha fica salva. Avisos quando falta seleção e alternativa se o navegador não baixa a imagem; grades do PDF mais legíveis.
- Genética: novo campo por planta (junto das datas de início). Aparece no Resumo da planta, no PDF e na imagem exportada.
- Banco de sementes: novo campo ao lado de Genética (por planta); aparece no Resumo e no PDF.
- Custos totais: peso colhido, g/W (potência das luzes) e g/kWh por planta. Comparar plantas (Resumo e Gráficos) mostra genética e banco de sementes. Exemplos nos campos: Limonada de Mango (genética) e Black Tuna (banco).
- Tarifa por espaço com histórico: mudar a tarifa de um espaço vale a partir do dia da mudança (dias anteriores mantêm a tarifa antiga); editável em Histórico de preços. Guia: botão vazio na última etapa removido.
- Guia: setas corrigidas (cartão vai para o topo ou rodapé conforme o espaço; seta nunca fica invertida/curta).
- Compras (registrar e histórico) movido para Custos, logo abaixo de Criar insumo; campos sempre editáveis.
- Custos: Criar insumo/Registrar compra compactos, compras sempre à mostra (sem botão), título de preço/gasto na linha do cabeçalho.
- Tipografia padronizada (escala única em estilo.css): títulos de seção, linhas, campos, botões e dicas; Criar insumo e Registrar compra com o mesmo destaque.
- Energia: rateio por dia. Quando outra planta entra/sai do mesmo espaço (datas Vega/Flora entrou/saiu), o consumo é dividido só nos dias em que as plantas estão juntas.
- Guia: cartão centralizado com setas até o item; passos de tanque/rega abrem o formulário (tarefa temporária removida ao sair); novo passo 'Colheita e arquivar a planta'. Rateio de energia considera plantas arquivadas nos dias em que estavam no espaço.
- Nº de vasos e tanque por planta (um diário para várias plantas); calculadora de regas segue a planta/dia (vaso, vasos, tanque, fase, receita, horas de luz); solo reutilizado (preço opcional, transplante com solo novo+reutilizado); custo por vaso em Custos totais.
- Solo: aviso de que o novo preço vale a partir da data da mudança + botão 'Aplicar o novo preço a todo o solo'.
- Solo: editar o preço aplica na hora a todo o solo (sem histórico por data).
- Exportar para fórum: energia usa o diário inteiro da planta e só recorta o período (corrige W/h errados em filtros curtos e planta de outro espaço); contador de caracteres sem caixas vermelhas.
- Exportar para fórum: genética/banco, vasos (com transplantes), nº de vasos e tanque vêm do diário; custo da energia usa a tarifa do espaço (com histórico); posts divididos sem quebrar [SPOILER]/[LIST].
- Energia: a potência do LED/ventilador lançada no Ambiente (W ou %) agora entra no cálculo e no gráfico; tooltip mostra o rateio entre plantas. Novos campos da planta: Vazão (L/h) e Luzes ligam às (hora), também no export do fórum.
- Vazão por vaso (L/h) e 'Luzes ligam às' da planta preenchem a calculadora; dica da vazão mostra a rega do dia (L com 3 casas, total nos vasos, tiro de P1).
- Exportar para fórum reorganizado para leitura: ficha curta, Ambiente e energia em poucas linhas, por semana Regas/Tanques/O que foi feito/Anotações e Dia a dia compacto (rega do dia numa linha, EC entrada → saída).
- Exportar para fórum: novas caixas (Ficha, Regas, EC/pH/runoff, Tanques, Poda/treino/foliares, Ajustes de equipamentos, Colheita e cura); ajuste de equipamentos agora descreve LED/ventilador (% e h/dia).
- Exportar para fórum: caixa 'Custos do período' (insumos, energia, solo, total e por vaso) e atalho 'Última semana' (semana do ciclo mais recente).
