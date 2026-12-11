# API de Autenticação e Gerenciamento de Usuários

API REST desenvolvida com Node.js e Express, estruturada em camadas para fins didáticos no curso **Leo Gomes Developer**. O projeto implementa fluxos de cadastro e autenticação de usuários utilizando persistência de dados local em formato JSON.

## Tecnologias Utilizadas

- **Node.js** (ES Modules)
- **Express** (Roteamento e middlewares HTTP)
- **Node File System (`node:fs/promises`)** (Leitura e gravação assíncrona em arquivo JSON)
- **Node Crypto (`node:crypto`)** (Geração de identificadores únicos UUID)
- **Dotenv** (Gerenciamento de variáveis de ambiente)

## Arquitetura do Projeto

O código-fonte está organizado dentro do diretório `src/`, seguindo o padrão de separação de responsabilidades:

```text
├── src/
│   ├── controllers/
│   │   ├── createUserController.js   # Validação da requisição e resposta HTTP do cadastro
│   │   └── loginController.js        # Validação da requisição e resposta HTTP do login
│   ├── database/
│   │   └── db.json                   # Armazenamento persistente dos registros em JSON
│   ├── routes/
│   │   ├── createUserRouter.js       # Definição das rotas de usuários
│   │   ├── index.js                  # Agregador central das rotas da API
│   │   └── loginRouter.js            # Definição das rotas de autenticação
│   ├── services/
│   │   ├── authService.js            # Regras de negócio para autenticação
│   │   └── userService.js            # Regras de negócio e manipulação do db.json
│   ├── app.js                        # Configuração da instância do Express e middlewares
│   └── server.js                     # Inicialização do servidor HTTP
├── .env                              # Variáveis de ambiente locais (ignorado pelo Git)
├── .exemplo.env                      # Modelo das variáveis de ambiente necessárias
├── .gitignore                        # Arquivos e pastas ignorados no versionamento
├── package.json                      # Dependências e scripts de execução
└── README.md                         # Documentação do projeto
```

## Pré-requisitos

- **Node.js** (versão 18 ou superior recomendada)
- **NPM** (gerenciador de pacotes integrado ao Node.js)

## Instalação e Configuração

1. Clone este repositório para sua máquina local:

```bash
git clone https://github.com/leo-gomes-dev/node-express-fs.git
```

2. Acesse o diretório do projeto:

```bash
cd nome-do-repositorio
```

3. Instale as dependências:

```bash
npm install
```

4. Configure as variáveis de ambiente. Crie um arquivo `.env` na raiz do projeto baseado no arquivo `.exemplo.env`:

```bash
cp .exemplo.env .env
```

5. Certifique-se de que o arquivo `src/database/db.json` contenha a estrutura inicial válida:

```json
{
  "users": []
}
```

## Execução

Para iniciar o servidor em ambiente de desenvolvimento:

```bash
npm run dev
```

Ou para iniciar em modo padrão:

```bash
npm start
```

O servidor estará disponível por padrão em: `http://localhost:3000/api/v1`

## Documentação dos Endpoints

Todas as rotas da aplicação utilizam o prefixo `/api/v1`.

### 1. Status da API

Verifica se o servidor está ativo e respondendo.

- **Método:** `GET`
- **Rota:** `/api/v1`
- **Resposta de Sucesso (`200 OK`):**

```json
{
  "message": "Hello world"
}
```

### 2. Cadastrar Usuário

Cria um novo registro de usuário no banco de dados JSON.

- **Método:** `POST`
- **Rota:** `/api/v1/users`
- **Corpo da Requisição (`JSON`):**

```json
{
  "email": "aluno@leogomes.dev",
  "password": "senha_segura"
}
```

- **Resposta de Sucesso (`201 Created`):**

```json
{
  "user": {
    "id": "34b01cdf-a0ab-41e3-aaee-c012958c05d1",
    "email": "aluno@leogomes.dev"
  }
}
```

- **Resposta de Erro (`400 Bad Request`):**

```json
{
  "error": "Usuario ja existe!"
}
```

### 3. Autenticar Usuário (Login)

Valida as credenciais de acesso de um usuário cadastrado.

- **Método:** `POST`
- **Rota:** `/api/v1/login`
- **Corpo da Requisição (`JSON`):**

```json
{
  "email": "aluno@leogomes.dev",
  "password": "senha_segura"
}
```

- **Resposta de Sucesso (`200 OK`):** Retorna os dados de confirmação ou token de acesso conforme configurado no `authService`.

## Licença

Este projeto foi desenvolvido exclusivamente para fins educacionais como parte do curso **Leo Gomes Developer**.
