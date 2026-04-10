# Gerenciador de Usuários

Aplicação em **React** com backend em **Node.js + Express + MySQL** para realizar operações de CRUD (Criar, Ler, Atualizar e Deletar) de usuários.

---

### 1. Banco de Dados
Crie o banco e a tabela no MySQL:

```sql
CREATE DATABASE crud;

USE crud;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100),
  idade INT,
  cpf VARCHAR(20),
  rg VARCHAR(20),
  telefone VARCHAR(20)
);
```

---

### 2. Backend
No Terminal:

```
cd backend
npm start
```
O servidor iniciará em http://localhost:8800

---

### 3. Frontend
No terminal:

```
cd frontend
cd reactproject
npm start
```
A aplicação abrirá em http://localhost:3000
