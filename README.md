# 🛒 TechMart API

A aplicação simula o backend de um sistema de e-commerce, permitindo autenticação de usuários, gerenciamento de produtos, controle de estoque, realização de pedidos e consulta de relatórios de vendas.

---

## 🚀 Tecnologias Utilizadas

- Node.js
- Express.js
- SQLite (better-sqlite3)
- JWT (JSON Web Token)
- bcrypt
- UUID
- dotenv
- CORS

---

## 📁 Estrutura do Projeto

```
src/
├── config/
├── controllers/
├── database/
├── middlewares/
├── repositories/
├── routes/
├── services/
├── app.js
└── server.js
```

O projeto segue uma arquitetura em camadas:

- **Routes** → definição das rotas
- **Controllers** → tratamento das requisições
- **Services** → regras de negócio
- **Repositories** → acesso ao banco de dados
- **Middlewares** → autenticação e autorização

---

# 🔐 Autenticação

A API utiliza autenticação baseada em **JWT (JSON Web Token)**.

Após realizar login, o token deve ser enviado no header das rotas protegidas:

```
Authorization: Bearer SEU_TOKEN
```

Existem dois tipos de usuários:

- Cliente
- Vendedor

Cada perfil possui permissões específicas.

---

# 📦 Funcionalidades

## 👤 Autenticação

- Cadastro de usuários
- Login
- Senhas criptografadas com bcrypt
- Autenticação com JWT

---

## 📦 Produtos

- Cadastrar produto
- Atualizar produto
- Remover produto
- Listar produtos
- Buscar produto por ID

---

## 🛒 Pedidos

Clientes podem:

- Comprar produtos
- Consultar histórico de pedidos

Durante uma compra a API:

- verifica o estoque;
- registra o pedido;
- registra os itens do pedido;
- atualiza automaticamente o estoque;
- mantém o preço do produto no momento da compra.

---

## 📊 Relatórios do vendedor

O vendedor pode consultar:

- Todas as vendas realizadas
- Histórico de vendas de um produto
- Quantidade vendida
- Receita gerada

---

# 📋 Regras de Negócio

- Apenas vendedores podem cadastrar, editar e remover produtos.
- Apenas clientes podem realizar compras.
- Produtos vendidos não podem ser excluídos.
- O estoque é atualizado automaticamente após uma compra.
- O preço do produto é armazenado no momento da compra.
- Todas as rotas protegidas exigem um JWT válido.

---

# 🗄 Banco de Dados

O projeto utiliza **SQLite**.

As seguintes tabelas são criadas automaticamente:

- users
- products
- orders
- order_items

---

# ▶️ Como Executar

## 1. Clone o repositório

```bash
git clone https://github.com/SEU_USUARIO/techmart-api.git
```

## 2. Entre na pasta

```bash
cd techmart-api
```

## 3. Instale as dependências

```bash
npm install
```

## 4. Configure o arquivo `.env`

```env
PORT=3000

JWT_SECRET=sua_chave_secreta
```

## 5. Execute a aplicação

```bash
npm run dev
```

Servidor disponível em:

```
http://localhost:3000
```

---

# 🧪 Como Testar a API

A sequência abaixo demonstra o fluxo completo da aplicação.

## 1️⃣ Cadastrar um vendedor

**POST** `/auth/register`

```json
{
  "name": "Vendedor",
  "email": "vendedor@email.com",
  "password": "123456",
  "role": "vendedor"
}
```

---

## 2️⃣ Fazer login como vendedor

**POST** `/auth/login`

```json
{
  "email": "vendedor@email.com",
  "password": "123456"
}
```

Copie o token retornado.

---

## 3️⃣ Criar um produto

**POST** `/products`

Header

```
Authorization: Bearer TOKEN_DO_VENDEDOR
```

Body

```json
{
  "name": "Notebook Dell",
  "description": "16GB RAM, SSD 512GB",
  "price": 4500,
  "stock": 10
}
```

---

## 4️⃣ Listar produtos

**GET** `/products`

Copie o **id** do produto criado.

---

## 5️⃣ Cadastrar um cliente

**POST** `/auth/register`

```json
{
  "name": "Cliente",
  "email": "cliente@email.com",
  "password": "123456",
  "role": "cliente"
}
```

---

## 6️⃣ Fazer login como cliente

**POST** `/auth/login`

```json
{
  "email": "cliente@email.com",
  "password": "123456"
}
```

Copie o token.

---

## 7️⃣ Comprar um produto

**POST** `/orders`

Header

```
Authorization: Bearer TOKEN_DO_CLIENTE
```

Body

```json
{
  "product_id": "ID_DO_PRODUTO",
  "quantity": 2
}
```

---

## 8️⃣ Consultar pedidos do cliente

**GET** `/orders`

---

## 9️⃣ Consultar vendas do vendedor

Faça login novamente como vendedor.

**GET**

```
/seller/sales
```

ou

```
/seller/sales/:product_id
```

---

# 📌 Rotas

## Autenticação

| Método | Endpoint |
|---------|----------|
| POST | `/auth/register` |
| POST | `/auth/login` |

---

## Produtos

| Método | Endpoint |
|---------|----------|
| GET | `/products` |
| GET | `/products/:id` |
| POST | `/products` |
| PUT | `/products/:id` |
| DELETE | `/products/:id` |

---

## Pedidos

| Método | Endpoint |
|---------|----------|
| POST | `/orders` |
| GET | `/orders` |

---

## Vendedor

| Método | Endpoint |
|---------|----------|
| GET | `/seller/sales` |
| GET | `/seller/sales/:product_id` |

---

# 💡 Decisões Técnicas

Durante o desenvolvimento foram adotadas algumas decisões para manter o projeto organizado e de fácil manutenção:

- Arquitetura em camadas.
- Separação entre regras de negócio e acesso ao banco.
- SQLite para facilitar a configuração do ambiente.
- JWT para autenticação.
- bcrypt para armazenamento seguro das senhas.
- UUID para geração de identificadores únicos.
- Organização em Controllers, Services e Repositories.

---

# 🔮 Melhorias Futuras

- Validação de dados com `express-validator`.
- Testes automatizados.
- Documentação com Swagger/OpenAPI.
- Docker.
- Paginação nas listagens.
- Logs estruturados.
- Refresh Token.
- Deploy em ambiente cloud.

---

# 👨‍💻 Autor

**Taélis Costa**

Estudante de Ciência da Computação — UEPB

GitHub: https://github.com/taeliscosta