erenciador de Publicações Automáticas

Gerenciador de publicações com interface futurista (roxo e vermelho), desenvolvido em Node.js, com integração à API do Google Calendar. Permite criar e listar eventos/publicações de forma automática.

Funcionalidades

Agendamento de publicações via formulário.

Listagem de próximas publicações.

Interface futurista com cores roxo e vermelho.

Integração com Google Calendar usando OAuth2.

Backend em Node.js com Express.

Frontend responsivo e moderno.

Tecnologias

Frontend: HTML, CSS, JavaScript

Backend: Node.js, Express

APIs: Google Calendar API

Outros: dotenv, body-parser, cors

Pré-requisitos

Node.js >= 16

Conta Google com Google Cloud Console configurado

OAuth2 Client (Client ID, Client Secret, Refresh Token)

Instalação

Clone o repositório:

git clone https://github.com/seu-usuario/gerenciador-publicacoes.git
cd gerenciador-publicacoes/backend


Instale as dependências do backend:

npm install


Configure suas credenciais do Google no arquivo .env:

CLIENT_ID=seu_client_id
CLIENT_SECRET=seu_client_secret
REDIRECT_URI=urn:ietf:wg:oauth:2.0:oob
REFRESH_TOKEN=seu_refresh_token


Inicie o servidor backend:

node server.js


Abra o frontend em um navegador:

frontend/index.html

Uso

No formulário, insira:

Título da publicação

Descrição

Data e hora

Clique em Agendar Publicação.

As próximas publicações aparecerão automaticamente na lista abaixo.

Estrutura do Projeto
auto-publisher/
│
├─ backend/
│   ├─ server.js
│   ├─ routes/
│   │   └─ calendar.js
│   └─ package.json
│
├─ frontend/
│   ├─ index.html
│   ├─ style.css
│   └─ script.js
│
└─ README.md

Customização

Cores futuristas: Ajuste style.css para mudar o tema roxo/vermelho.

Tempo de evento: Por padrão, cada evento dura 1 hora (modifique em routes/calendar.js).

Quantidade de eventos exibidos: Altere maxResults em routes/calendar.js.

Contribuição

Fork este repositório.

Crie sua branch (git checkout -b feature/nova-funcionalidade).

Commit suas alterações (git commit -m 'Adiciona nova funcionalidade').

Push para a branch (git push origin feature/nova-funcionalidade).

Abra um Pull Request.# auto-publisher
