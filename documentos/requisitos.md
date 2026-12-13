# Horta Inteligente — Requisitos do MVP

## 1. Situação-problema

O acompanhamento das condições de cultivo exige observar variáveis como temperatura e umidade do solo. Sem um registro organizado dessas informações, torna-se mais difícil acompanhar suas variações ao longo do tempo.

O MVP Horta Inteligente propõe uma aplicação web para apresentar medições de temperatura e umidade, armazenar os registros e permitir sua consulta por meio de uma página de histórico e de um Dashboard.

**Limite da versão atual:** as medições são simuladas pelo Python. O sistema ainda não realiza leitura por sensores físicos. Uma nova medição é gerada quando a página inicial é acessada.

## 2. Requisitos funcionais

| Código | Requisito | Critério de atendimento |
|---|---|---|
| RF01 | Exibir a página inicial do sistema. | Ao acessar a rota inicial, o sistema apresenta a interface da Horta Inteligente. |
| RF02 | Gerar valores simulados de temperatura e umidade. | O sistema gera valores numéricos para as duas variáveis usando Python. |
| RF03 | Classificar a condição de umidade. | O sistema apresenta uma mensagem conforme a regra implementada: abaixo de 30, solo seco; de 30 a 60, umidade adequada; acima de 60, solo muito úmido. |
| RF04 | Registrar medições no banco de dados. | Cada acesso à página inicial grava temperatura, umidade e data/hora na tabela de registros. |
| RF05 | Cadastrar dados do usuário. | O usuário pode informar nome, idade e endereço na tela Meu Perfil. |
| RF06 | Atualizar dados do usuário. | Se já existir o usuário principal, o sistema atualiza seus dados em vez de criar outro registro. |
| RF07 | Exibir saudação personalizada. | A página inicial consulta o nome cadastrado e exibe o primeiro nome na saudação. |
| RF08 | Consultar o histórico de medições. | A página Registros apresenta os dados salvos, ordenados do mais recente para o mais antigo. |
| RF09 | Exibir gráficos no Dashboard. | O Dashboard apresenta gráficos de linha para temperatura e umidade. |
| RF10 | Limitar os dados exibidos no Dashboard. | A rota do Dashboard consulta as dez medições mais recentes e as organiza em ordem cronológica para os gráficos. |
| RF11 | Permitir navegação entre as páginas. | O menu oferece acesso às principais áreas implementadas, como Meu Perfil, Início, Registros e Dashboard. |

## 3. Requisitos não funcionais

| Código | Requisito | Critério de atendimento |
|---|---|---|
| RNF01 | Usabilidade. | As páginas devem apresentar títulos, rótulos e opções de navegação compreensíveis. |
| RNF02 | Consistência visual. | As telas devem manter identidade visual coerente, com cores e elementos relacionados à proposta de uma horta. |
| RNF03 | Persistência local. | Os dados de perfil e as medições devem permanecer armazenados no banco SQLite após encerrar a navegação. |
| RNF04 | Compatibilidade web. | A aplicação deve poder ser acessada em navegador web atualizado, após sua execução local. |
| RNF05 | Organização do código. | O código deve separar a lógica Python, os templates HTML, os arquivos estáticos e o banco de dados. |
| RNF06 | Manutenibilidade. | Rotas, funções e arquivos devem utilizar nomes claros e organização que facilite futuras alterações. |
| RNF07 | Legibilidade. | O código deve manter indentação consistente e apresentar estrutura compreensível. |
| RNF08 | Desempenho adequado ao MVP. | As consultas devem buscar somente os dados necessários para cada tela; o Dashboard limita a consulta às dez medições mais recentes. |

## 4. Fora do escopo desta versão

- Leitura de temperatura e umidade por sensores físicos.
- Irrigação automática.
- Coleta automática em intervalos programados, sem acesso à página.
- Autenticação e controle de acesso por senha.
- Filtros por período no histórico.
- Alertas enviados por notificações externas.

Esses itens podem ser considerados em versões futuras, mas não devem ser apresentados como funcionalidades já implementadas.

## 5. Tecnologias

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript
- Chart.js
