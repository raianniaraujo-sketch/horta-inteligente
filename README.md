# 🌱 Horta Inteligente

MVP acadêmico de uma aplicação web para acompanhamento de condições de cultivo, com visualização de temperatura e umidade, armazenamento de medições e consulta de histórico.

## Integrantes

- Nome: Raiane Araujo Carvalho
- Curso/Turma: Analise e desenvolvimento de sistemas
- Instituição: Unifeso
- Professor(a): Antonio de Paula 

## Situação-problema

O acompanhamento das condições de cultivo exige observar variáveis como temperatura e umidade do solo. Sem um registro organizado dessas informações, pode ser difícil acompanhar suas variações ao longo do tempo.

## Descrição do MVP

A Horta Inteligente é uma aplicação web desenvolvida com Python e Flask. O MVP apresenta uma página inicial com valores de temperatura e umidade simulados, permite cadastrar dados básicos do usuário, armazena medições em um banco SQLite e oferece uma página de histórico e um Dashboard com gráficos.

### Funcionalidades implementadas

- Página inicial com indicadores de temperatura e umidade.
- Geração de medições simuladas em Python.
- Mensagem de condição do solo baseada no valor de umidade.
- Cadastro e atualização de nome, idade e endereço.
- Saudação personalizada com o primeiro nome do usuário.
- Armazenamento de medições com data e horário no SQLite.
- Consulta do histórico de medições.
- Dashboard com gráficos de temperatura e umidade, utilizando Chart.js.

### Limitação importante da versão atual

Os valores de temperatura e umidade são **simulados por software**. O MVP ainda não está conectado a sensores físicos. Uma nova medição é gerada quando a página inicial é acessada. O Dashboard apresenta as dez medições mais recentes armazenadas no banco.

## Tecnologias utilizadas

- **Python:** lógica da aplicação e geração dos dados simulados.
- **Flask:** servidor web e rotas.
- **SQLite:** armazenamento local dos dados.
- **HTML e CSS:** estrutura e apresentação das páginas.
- **JavaScript e Chart.js:** gráficos do Dashboard.

## Estrutura de pastas

```text
Horta-inteligente/
├── app.py
├── banco.py
├── gerar_dados.py
├── horta.db
├── requirements.txt
├── README.md
├── requisitos.md
├── static/
│   ├── style.css
│   └── script.js
└── templates/
    ├── index.html
    ├── perfil.html
    ├── registros.html
    └── dashboard.html
```

> A estrutura acima representa a organização esperada. Confira os nomes dos arquivos existentes na sua pasta antes de publicar. Inclua `horta.db` se a entrega precisar preservar os dados cadastrados e as medições de demonstração.

## Como executar localmente

### 1. Pré-requisitos

- Python 3 instalado.
- Navegador web atualizado.
- Conexão com a internet para carregar o Chart.js pela CDN no Dashboard.

### 2. Instalar dependências

No terminal, entre na pasta do projeto e execute:

```bash
pip install Flask
```

Se for criado um arquivo `requirements.txt`, instale as dependências com:

```bash
pip install -r requirements.txt
```

### 3. Executar a aplicação

Na pasta que contém `app.py`, execute:

```bash
python app.py
```

Abra no navegador:

```text
http://127.0.0.1:5000/
```

Rotas disponíveis:

- Início: `http://127.0.0.1:5000/`
- Meu Perfil: `http://127.0.0.1:5000/perfil`
- Registros: `http://127.0.0.1:5000/registros`
- Dashboard: `http://127.0.0.1:5000/dashboard`

## Banco de dados

O projeto utiliza SQLite. A função `criar_tabelas()` é chamada ao iniciar o aplicativo para garantir a criação das tabelas necessárias, conforme definido em `banco.py`.

## Prototipação

As três telas escolhidas para representar o MVP são:

1. **Início/Monitoramento:** saudação, indicadores e condição do cultivo.
2. **Meu Perfil:** formulário de cadastro e atualização dos dados do usuário.
3. **Dashboard:** gráficos de temperatura e umidade.

As telas de prototipação devem ser anexadas ao repositório como exportações da ferramenta escolhida pelo grupo (por exemplo, Figma). As imagens ou o link do protótipo devem ser adicionados aqui:

- Link do protótipo: https://www.figma.com/design/d2QvzA13Y8d85tOhdQqSpg/Prototipa%C3%A7%C3%A3o-horta-inteligente?node-id=2-4&t=IEr4vKTsnXHbDE9k-1
## Repositório

- GitHub: https://github.com/raianniaraujo-sketch/horta-inteligente

## Próximas melhorias

- Integração com sensores físicos.
- Coleta automática em intervalos programados.
- Filtros por período no histórico.
- Aprimoramento dos alertas e recomendações de irrigação.

---
Projeto acadêmico — Horta Inteligente.
