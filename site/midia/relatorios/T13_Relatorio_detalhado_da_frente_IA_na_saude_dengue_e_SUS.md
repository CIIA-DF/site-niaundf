# Relatório Técnico-Institucional: Frente de Inteligência Artificial na Saúde (Dengue e SUS) do NIAUnDF

---

### 1. Contexto Institucional e o Desafio da Saúde Pública no Distrito Federal

O enfrentamento continuado das arboviroses — sob protagonismo do combate à dengue — e a modernização da gestão e do cuidado no Sistema Único de Saúde (SUS) representam prioridades estratégicas para o Distrito Federal (DF). Diante da necessidade de desenvolver tecnologias públicas customizadas à realidade da rede estatal de saúde, a Universidade do Distrito Federal (UnDF) estruturou uma frente de trabalho focada no desenvolvimento e aplicação de soluções baseadas em Inteligência Artificial (IA).

Essa iniciativa consolida-se no âmbito do **NIAUnDF** (Núcleo de Inteligência Artificial da UnDF), concebido institucionalmente como o braço acadêmico do Centro Integrado de Inteligência Artificial do Distrito Federal (**CIIA-DF**). O percurso normativo e de governança do núcleo inclui a aprovação formal por nove instâncias administrativas e acadêmicas de deliberação da UnDF e a reformulação de seu Regimento, na V4, versão de 16 de novembro de 2026. Atualmente, a proposta de institucionalização definitiva do núcleo encontra-se **em vias de apreciação e encaminhamento ao CONSEPE** (Conselho de Ensino, Pesquisa e Extensão).

A liderança acadêmica e a coordenação geral do núcleo são exercidas pelo **Prof. Ricardo Sampaio** e pelo **Prof. Adam Gontijo**. Sob a governança dos coordenadores, a frente "IA na Saúde" articula ensino, pesquisa e extensão para responder diretamente às demandas operacionais e de gestão de órgãos parceiros, tais como a Secretaria de Saúde do DF (SES-DF), a Diretoria de Vigilância Ambiental em Saúde (DIVAL) e a Escola Superior de Ciências da Saúde (ESCS).

> **Identidade Institucional do NIAUnDF**
> * **Vinculação Institucional:** Universidade do Distrito Federal (UnDF).
> * **Enquadramento Estratégico:** Braço acadêmico do Centro Integrado de Inteligência Artificial do Distrito Federal (CIIA-DF).
> * **Status Regulatório:** Regimento V4 consolidado em 16/11/2026 após tramitação em 9 instâncias deliberativas da UnDF; em vias de apreciação e encaminhamento ao CONSEPE.
> * **Coordenação Geral:** Prof. Ricardo Sampaio e Prof. Adam Gontijo.
> * **Estruturas Integradas:** Núcleo de Inteligência Artificial da UnDF (NIAUnDF) e Núcleo de Ciência da Ciência (NIASci).

---

### 2. Mapeamento Detalhado dos Projetos da Frente "IA na Saúde"

A frente compreende cinco projetos dedicados ao controle epidemiológico, gestão operacional de planos de ação e monitoramento médico no ambiente hospitalar do SUS.

#### Tabela Comparativa dos Projetos Principais (Desenvolvimento e Aplicação)

| Projeto | Tecnologias / Componentes | Público/Parceiro Alvo | Entregável Principal | Estágio Atual |
| :--- | :--- | :--- | :--- | :--- |
| **SIS-ARBO — Painel da Dengue** | Front-end: Vue.js (Pinia/Axios)<br>Back-end: Laravel + MySQL (API REST) | Gestoras da SES/DF e ESCS | Protótipo navegável web com painel gerencial e matriz 5W2H | Em desenvolvimento avançado (entrega estipulada para 10/12/2026) |
| **VigiaDengue** | Aplicação conversacional, visão computacional embarcada *on-device* (operação offline) | DIVAL, SES-DF, ESCS, UnB e comunidades | Aplicativo m-Health e relatório final de avaliação comunitária | Protótipo validado externamente; aguardando etapa de uso comunitário |
| **EPHIC — Acompanhamento do Bebê** | Dispositivo vestível (ESP32, Doppler, BLE 5.0, MQTT), firmware de filtragem, painel central | Equipes clínicas de obstetrícia e gestantes no SUS | MVP de hardware de bancada e versão inicial de interface gráfica | Em desenvolvimento (hardware em plano de 4 ciclos / 8 meses; interface até dez/2026) |

---

#### 2.1 SIS-ARBO — Painel da Dengue

*   **Objetivo Geral:** Disponibilizar às gestoras da Secretaria de Saúde do DF (SES-DF) e da ESCS uma solução web navegável para acompanhamento gerencial centralizado e tomada de decisão rápida nas ações de combate às arboviroses.
*   **O que faz / Solução:** Sistema web focado na gestão operacional e controle de pendências sanitárias. A aplicação engloba funcionalidade de autenticação com bloqueio automático após 3 tentativas incorretas, controle de perfis de acesso, painel gerencial de urgências e prazos, formulação de planos de ação via matriz 5W2H (definição de responsável, prazo, prioridade e situação), inativação de pendências mediante justificativa obrigatória e registro imutável de histórico para auditoria.
    *   *Fora de escopo:* Geração de relatórios exportáveis, consolidadores completos de indicadores, módulo de anexo de evidências operacionais e sistema automatizado de recuperação de senha por e-mail.
*   **Pilha Tecnológica:** Front-end desenvolvido em Vue.js com gerenciamento de estado e rotas (Pinia/Axios); Back-end estruturado em API REST utilizando framework Laravel com banco de dados MySQL.
*   **Estágio Atual de Desenvolvimento:** Em fase de finalização dos módulos de regras de negócio, testes funcionais por critérios de aceite e documentação das APIs REST e interfaces.
*   **Entregas e Prazos:** A entrega da versão final do protótipo navegável e da respectiva documentação técnica está agendada para 10 de dezembro de 2026.
*   **Parceiros Institucionais:** Secretaria de Saúde do DF (SES-DF) e Escola Superior de Ciências da Saúde (ESCS/UnDF).
*   **Equipe e Carga Horária (Papéis):** Orientação geral do **Prof. Adam Gontijo**. A equipe executiva integra 5 estudantes do curso de Engenharia de Software no Estágio Acadêmico 1, com alocação individual fixa de 12 horas semanais por estudante, distribuídos nas seguintes atribuições:
    *   *Desenvolvimento Front-end em Vue.js (12 h/sem):* Estruturação de rotas, Pinia, Axios, controle por perfil, painel gerencial com filtros e formulários do plano de ação 5W2H;
    *   *UI/UX e Front-end (12 h/sem):* Guia de estilo visual (definição de cores de urgência e tipografia), wireframes de todas as telas, componentes reutilizáveis, interface de reuniões e testes de acessibilidade e usabilidade;
    *   *Back-end — API de Reuniões e Ações (12 h/sem):* Desenvolvimento de endpoints de integração, histórico de alterações, exclusão lógica e regras de negócio da matriz 5W2H;
    *   *Back-end — Banco de Dados (12 h/sem):* Modelagem relacional MySQL, criação de migrações, população de dados para testes de integridade e suporte a consultas da API;
    *   *Back-end — Autenticação e Segurança (12 h/sem):* Mecanismo de login, rotas protegidas por perfis, auditoria de acessos e rotas do painel gerencial.

#### 2.2 VigiaDengue

*   **Objetivo Geral:** Auxiliar as ações de controle vetorial em campo e promover a educação em saúde por meio de uma aplicação móvel conversacional capaz de operar com autonomia total em locais sem conectividade à internet.
*   **O que faz / Solução:** Aplicativo m-Health voltado para uso comunitário e por agentes ambientais de saúde. Processa a identificação de focos do vetor por visão computacional diretamente no dispositivo (*on-device*, sem tráfego ou envio de imagens para servidores remotos) e estrutura a organização geográfica dos registros por quadra e rua. O projeto desdobra-se de pesquisas iniciadas em 2024 via pós-doutorado no Programa de Pós-Graduação em Ciências e Tecnologias em Saúde da UnB, possuindo aprovação formal emitida por Comitê de Ética em Pesquisa. Em novembro de 2025, o projeto registrou marco metodológico ao incluir 17 estudantes do Colégio de Ensino Médio 03 (CEM 03) de Ceilândia no processo de co-design e concepção inicial das telas.
*   **Estágio Atual de Desenvolvimento:** Protótipo funcional com validação externa consolidada, tendo sido apresentado no 31º Congresso de Iniciação Científica do DF e no I Fórum de Extensão da UnB. A fase subsequente estabelece a realização da avaliação de uso real em ambiente comunitário com agentes ambientais e moradores do DF.
*   **Entregas e Prazos:** Formulação do plano de avaliação comunitária, condução dos testes em campo, calibração do algoritmo de identificação local e consolidação dos dados no padrão formativo exigido pela vigilância ambiental.
*   **Parceiros Institucionais:** UnDF, ESCS, Universidade de Brasília (UnB), Secretaria de Saúde do DF (SES-DF) e Diretoria de Vigilância Ambiental em Saúde (DIVAL).
*   **Equipe (Papéis):** Coordenação acadêmica do **Prof. Adam Gontijo**, com atuação de estudantes bolsistas de Iniciação Científica e extensionistas.

#### 2.3 EPHIC — Acompanhamento do Bebê (Cardiotocografia no SUS)

*   **Objetivo Geral:** Desenvolver uma solução médica portátil, sem fio e de baixo custo financeiro destinada ao monitoramento contínuo da frequência cardíaca fetal (FCF) e da dinâmica uterina durante o trabalho de parto na rede pública hospitalar do SUS.
*   **O que faz / Solução:** Sistema de cardiotocografia composto por um dispositivo vestível construído com microcontrolador ESP32, sensores Doppler e comunicação via BLE 5.0 e MQTT. Dispõe de firmware dedicado à filtragem de ruídos do sinal fisiológico e de uma central de monitoramento multileitos com emissão de alertas clínicos operacionais.
*   **Estágio Atual de Desenvolvimento:** O projeto apresenta desenvolvimento simultâneo em dois eixos com ritmos operacionais distintos:
    *   *Hardware/Firmware:* Projeto dos circuitos analógicos de condicionamento e montagem da placa de circuito impresso (PCB) miniaturizada em protótipo de bancada.
    *   *Interface Gráfica:* Definição dos requisitos visuais e construção dos componentes de exibição de traçados e alertas.
*   **Entregas e Prazos:**
    *   *Interface Gráfica:* Disponibilização da versão inicial da interface com exibição dos dados de monitoramento prevista para dezembro de 2026.
    *   *Hardware (MVP):* Planejamento estruturado em 4 ciclos (com duração estimada de 8 meses), visando o cumprimento rigoroso dos quatro indicadores de desempenho do MVP: **acurácia da FCF $\ge 95\%$**, **taxa de transmissão de dados $\ge 99\%$**, **latência de comunicação $< 2\text{ s}$** e **autonomia de bateria $\ge 8\text{ h}$**, culminando com testes de usabilidade (escala SUS) e validação da norma IEC 60601.
*   **Parceiros Institucionais:** UnDF e rede de atenção obstétrica do Sistema Único de Saúde no DF.
*   **Equipe e Carga Horária (Papéis):** Orientação do **Prof. Adam Gontijo**. Equipe executiva constituída por estudantes do Estágio Acadêmico 1, dividida nas seguintes atribuições temporais:
    *   *Desenvolvimento de Hardware e Firmware (20 h/semana - 14 h individuais e 6 h coletivas):* Especificação de componentes de baixo custo, projeto esquemático, confecção da PCB com ESP32, desenvolvimento de firmware e testes em bancada;
    *   *Desenvolvimento de Interface Gráfica (6 h/semana):* Modelagem visual das telas, projeto de exibição de traçados contínuos e alertas clínicos.

#### 2.4 SPA — Sistema de Predição para Apoio ao Controle da Dengue

*   **Objetivo Geral:** Construir modelos preditivos embasados em ciência de dados para antecipar a eclosão de surtos epidemiológicos e orientar as ações de campo das equipes de vigilância.
*   **O que faz / Solução:** Projeto voltado ao desenvolvimento de algoritmos de aprendizado de máquina e análise estatística para o mapeamento preditivo do risco de transmissibilidade da dengue no território do DF.
*   **Estágio Atual de Desenvolvimento:** Integrante do escopo de Ciência e Dados. Atualmente, registra-se a lacuna de informações cadastrais detalhadas no acervo do núcleo (ausência de especificação de equipe executiva, orientador formal e nível atual de prototipagem).
*   **Parceiros Institucionais:** Frente de IA na Saúde da UnDF.

#### 2.5 Simulação Numérica da Dinâmica Espaço-Temporal do *Aedes aegypti*

*   **Objetivo Geral:** Simular computacionalmente os padrões de dispersão geográfica e a dinâmica populacional do vetor *Aedes aegypti* na infraestrutura urbana do Distrito Federal.
*   **O que faz / Solução:** Solução de modelagem computacional e matemática aplicada projetada para simular cenários de densidade vetorial em função de fatores ambientais, climáticos e urbanísticos.
*   **Estágio Atual de Desenvolvimento:** Alocado na frente de Ciência de Dados. Registra-se formalmente a ausência de preenchimento de ficha técnica, cadastro de pesquisadores e orientador responsável no acervo documental.

---

### 3. Articulação e Sinergias Interprojetos e Interfrentes

A arquitetura da frente "IA na Saúde" prevê a integração contínua entre a captura de dados em campo, a modelagem preditiva e a gestão decisória em nível governamental, articulando-se diretamente às demais frentes institucionais do NIAUnDF (IA na Gestão Pública e Ciência da Ciência/NIASci).

#### Fluxo Integrado da Cadeia do Dado e da Ação
*   **Camada 1: Coleta e Vigilância Comunitária em Campo**
    *   *VigiaDengue:* Realiza a captação descentralizada de dados operando offline em ambientes comunitários e escolares (com processamento de imagem no próprio dispositivo), superando gargalos de conectividade.
*   **Camada 2: Processamento Preditivo e Simulação Vetorial**
    *   *SPA (Sistema de Predição):* Recebe e analisa séries históricas e dados de campo para prever o risco epidemiológico de surtos.
    *   *Simulação Numérica:* Projeta cenários espaço-temporais da movimentação e proliferação do *Aedes aegypti*.
*   **Camada 3: Gestão Estratégica e Resposta Operacional**
    *   *SIS-ARBO (Painel da Dengue):* Consolida as demandas e alertas de campo em um painel gerencial para as gestoras da SES-DF, convertendo diagnósticos em planos de ação estruturados via matriz 5W2H com atribuição de responsáveis e acompanhamento de prazos.
*   **Camada 4: Extensão da Saúde Digital no SUS**
    *   *EPHIC (Acompanhamento do Bebê):* Estende a capacidade de desenvolvimento tecnológico de baixo custo e processamento local da vigilância epidemiológica para o ambiente hospitalar e obstétrico, garantindo monitoramento fetal contínuo.

#### Pontos Estruturais de Sinergia Institucional:
1.  **Integração de Tecnologias e Metodologias Operacionais:** A experiência no desenvolvimento de aplicações para cenários com restrição de conectividade (VigiaDengue) orienta a arquitetura de sistemas seguros de alta disponibilidade no SUS (SIS-ARBO e EPHIC).
2.  **Sinergia Pedagógica e Formativa:** Compartilhamento de turmas do Estágio Acadêmico 1 (estudantes do 3º semestre do curso de Engenharia de Software da UnDF), sob coordenação e orientação unificada do **Prof. Adam Gontijo**, permitindo a padronização de práticas de documentação, versionamento e controle de qualidade de software.
3.  **Unificação da Interlocução Governamental:** Consolidação de um canal único de relacionamento com a gestão de saúde pública do Distrito Federal, simplificando o alinhamento de requisitos junto à SES-DF, DIVAL e ESCS.

---

### 4. Contribuição para os Objetivos Estratégicos do NIAUnDF

A atuação da frente de IA na Saúde contribui diretamente para o cumprimento das metas estratégicas estabelecidas no Regimento do NIAUnDF:

1.  **Formação Prática de Excelência:** Proporciona aos estudantes de graduação em Engenharia de Software e Ciência da Computação a imersão em problemas reais do setor público, enfrentando desafios operacionais autênticos como restrição de conectividade, acessibilidade visual e conformidade com requisitos de segurança de dados.
2.  **IA a Serviço do Estado e do SUS:** Garante a entrega de softwares funcionais e hardware de baixo custo, estruturados preferencialmente sobre soluções livres e processamento local (*on-device*), respeitando as diretrizes orçamentárias e as demandas da rede pública de saúde.
3.  **Integração Efetiva entre Ensino, Pesquisa e Extensão:** Conecta pesquisas científicas de pós-doutorado e Iniciação Científica a atividades de extensão curricularizada e disciplinas de Estágio Acadêmico, promovendo a cooperação interinstitucional entre a UnDF, a UnB e a ESCS.

---

### 5. Próximos Passos, Pendências e Lacunas Registradas

Para assegurar a continuidade dos projetos, o cumprimento dos cronogramas acadêmicos e a entrega regular dos produtos previstos, identificam-se a seguir os pontos de atenção operacionais e institucionais registrados no acervo do núcleo:

#### Síntese Narrativa dos Gargalos e Ações Necessárias

*   **VigiaDengue:** A principal pendência reside na organização da fase de avaliação comunitária do aplicativo em ambiente real de uso com moradores e agentes ambientais da DIVAL. É necessária a definição formal da alocação da turma de estudantes pelo **Prof. Adam Gontijo** e a garantia de que a amostragem de validação envolva novos usuários que não participaram da etapa inicial de concepção das telas.
*   **SIS-ARBO — Painel da Dengue:** O projeto caminha para o encerramento do protótipo navegável em 10/12/2026. Do ponto de vista técnico, foi identificada uma sobreposição no Plano de Trabalho Individual (PIT) do estudante responsável pela *API de Reuniões e Ações*, cujo escopo descreveu indevidamente a totalidade do back-end, sombreando as atribuições específicas dos estudantes focados em *Banco de Dados* e *Autenticação/Segurança*. Institucionalmente, faz-se necessário formalizar o ponto de contato da área receptora direta do sistema dentro da SES-DF.
*   **EPHIC — Acompanhamento do Bebê:** Apresenta uma assimetria temporal crítica entre os PITs dos executores. Enquanto o plano de desenvolvimento da interface gráfica foi desenhado como um plano de aprendizagem com encerramento previsto para dezembro de 2026 (porém carecendo de especificação detalhada de telas e entregáveis), o desenvolvimento de hardware foi estruturado em um cronograma de 4 ciclos ao longo de 8 meses, ultrapassando a duração regulamentar de um semestre acadêmico. Exige-se a repacotamento dos marcos e a identificação formal de um parceiro clínico hospitalar no SUS.
*   **Gestão de Alocações de Estudantes:** Constatou-se a presença de 2 estudantes do 3º semestre de Engenharia de Software regularmente matriculados no Estágio Acadêmico 1, mas que ainda não possuem Planos de Trabalho Individuais (PITs) identificados ou homologados no acervo. É urgente confirmar se esses estudantes serão alocados no SIS-ARBO ou no EPHIC para fins de registro formal e avaliação acadêmica.
*   **Projetos de Predição e Simulação (SPA e Simulação Numérica):** Embora constem no portfólio de divulgação institucional da frente de IA na Saúde, ambos os projetos apresentam ausência total de documentação técnica, sem registro cadastral de orientadores, estudantes executores ou enquadramento formal no NIAUnDF ou NIASci. Torna-se indispensável o preenchimento das fichas técnicas e a regularização cadastral antes de qualquer divulgação de resultados.

---

#### Quadro Sintético de Pendências e Encaminhamentos

| Projeto / Frente | Pendência / Lacuna Identificada | Ação Necessária | Ponto de Atenção |
| :--- | :--- | :--- | :--- |
| **VigiaDengue** | Execução da rodada de avaliação comunitária do aplicativo em campo real. | Homologar o plano de testes com a DIVAL/SES-DF e formalizar a alocação da turma sob orientação do **Prof. Adam Gontijo**. | Garantir a participação de moradores e agentes de saúde que não integraram o processo de co-design das telas. |
| **SIS-ARBO** | Conclusão do protótipo navegável e indefinição da unidade receptora na SES-DF. | Finalizar a integração Vue.js/Laravel até 10/12/2026 e formalizar o setor responsável pela recepção na SES-DF. | Ajustar a sobreposição de escopo identificada no PIT do back-end de API em relação aos PITs de Banco de Dados e Segurança. |
| **EPHIC** | Discrepância temporal e conceitual entre os Planos de Trabalho Individuais (PITs). | Compatibilizar o plano de hardware (8 meses) com a disciplina acadêmica e detalhar os entregáveis visuais do PIT de interface. | Mapear e formalizar o parceiro clínico hospitalar da rede do SUS/DF para os testes de usabilidade. |
| **Gestão de Alocações** | Estudantes do 3º semestre de Engenharia de Software sem PIT localizado no acervo. | Identificar a vinculação dos estudantes sem plano formal (atribuindo-os ao SIS-ARBO ou ao EPHIC). | Regularizar a documentação acadêmica necessária para lançamento de frequência e notas de estágio. |
| **SPA e Simulação Numérica** | Ausência de fichas técnicas, cadastro de docentes orientadores e alocação de discentes. | Preencher os formulários de projeto, indicar orientadores formais e definir o enquadramento (NIAUnDF ou NIASci). | Projetos divulgados institucionalmente, mas sem suporte documental executivo no repositório do núcleo. |