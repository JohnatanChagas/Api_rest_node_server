# API de Usuários

API REST para cadastro e gerenciamento de usuários, desenvolvida com **Node.js**, **Express**, **Prisma ORM** e **MongoDB**.

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-6%2B-47A248?logo=mongodb&logoColor=white)

## Funcionalidades

- Criar usuários
- Listar usuários
- Filtrar usuários por nome, e-mail ou idade
- Atualizar usuários pelo ID
- Excluir usuários pelo ID

## Tecnologias

- Node.js
- Express 5
- Prisma ORM
- MongoDB
- CORS
- dotenv

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20 ou superior
- Uma instância do MongoDB (local ou MongoDB Atlas)
- npm

## Instalação e execução

1. Clone o repositório e acesse a pasta do projeto:

   ```bash
   git clone <URL_DO_SEU_REPOSITORIO>
   cd API
   ```

2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo chamado `.env` na raiz do projeto e informe a conexão com o banco:

   ```env
   DATABASE_URL="mongodb+srv://<USUARIO>:<SENHA>@<CLUSTER>/<BANCO>?retryWrites=true&w=majority"
   ```

4. Gere o cliente do Prisma, se necessário:

   ```bash
   npx prisma generate
   ```

5. Inicie o servidor:

   ```bash
   npm start
   ```

A API estará disponível em `http://localhost:3000`.

> O arquivo `.env` contém dados sensíveis e já está ignorado pelo Git. Não o envie para o repositório.

## Endpoints

### Criar usuário

`POST /usuarios`

```json
{
  "name": "João Silva",
  "age": 25,
  "email": "joao@email.com"
}
```

Resposta: `201 Created`

### Listar usuários

`GET /usuarios`

Resposta: `200 OK`

```json
[
  {
    "id": "64f0b3e6324b1e5b0e123456",
    "name": "João Silva",
    "age": 25,
    "email": "joao@email.com"
  }
]
```

#### Filtros disponíveis

| Parâmetro | Exemplo |
| --- | --- |
| `name` | `GET /usuarios?name=João Silva` |
| `email` | `GET /usuarios?email=joao@email.com` |
| `age` | `GET /usuarios?age=25` |

### Atualizar usuário

`PUT /usuarios/:id`

```json
{
  "name": "João da Silva",
  "age": 26,
  "email": "joao.silva@email.com"
}
```

Resposta: `201 Created`

### Excluir usuário

`DELETE /usuarios/:id`

Resposta: `201 Created`

```json
{
  "message": "Usuário deletado com sucesso!"
}
```

## Estrutura do projeto

```text
.
├── img/                 # Capturas de tela do projeto
├── prisma/
│   └── schema.prisma    # Modelo User e conexão MongoDB
├── server.js            # Servidor e rotas da API
├── package.json
└── README.md
```

## Demonstração

### Usuários registrados no MongoDB Atlas

![Usuários registrados no MongoDB Atlas](img/server1.png)

### Implementação das rotas

![Implementação das rotas](img/server2.png)

## Modelo de dados

| Campo | Tipo | Regras |
| --- | --- | --- |
| `id` | String | Identificador MongoDB (`ObjectId`) |
| `name` | String | Obrigatório |
| `age` | Inteiro | Obrigatório |
| `email` | String | Obrigatório e único |

---

Feito para praticar a construção de APIs REST com Node.js e MongoDB.
