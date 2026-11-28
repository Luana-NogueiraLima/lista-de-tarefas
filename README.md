# 📝 Lista de Tarefas

Aplicação web desenvolvida com **React** e integrada ao **Back4App**, permitindo cadastrar, visualizar e excluir tarefas com armazenamento em banco de dados na nuvem.

🌐 **Site publicado:** https://lista-de-tarefas-nu-cyan.vercel.app/

## 🚀 Funcionalidades

- Listar tarefas cadastradas.
- Adicionar novas tarefas.
- Excluir tarefas existentes.
- Armazenar os dados no Back4App.
- Manter as tarefas salvas mesmo após atualizar a página.

## 🛠️ Tecnologias utilizadas

- React
- JavaScript
- Vite
- CSS
- Back4App (Backend as a Service)
- Vercel (Hospedagem)
- Git e GitHub (Versionamento)

## ⚙️ Como executar o projeto localmente

**1. Clone o repositório:**

```bash
git clone https://github.com/Luana-NogueiraLima/lista-de-tarefas.git
```

**2. Entre na pasta do projeto:**

```bash
cd lista-de-tarefas
```

**3. Instale as dependências:**

```bash
npm install
```

**4. Configure as variáveis de ambiente:**

Crie um arquivo `.env` na raiz do projeto e adicione suas credenciais do Back4App:

```env
VITE_APP_ID=sua_application_id
VITE_REST_KEY=sua_rest_api_key
```

**5. Inicie a aplicação:**

```bash
npm run dev
```

A aplicação estará disponível no endereço local indicado pelo Vite no terminal.

## 📦 Build de produção

Para gerar a versão de produção do projeto, execute:

```bash
npm run build
```

## 🔐 Segurança

As credenciais utilizadas na aplicação são armazenadas em variáveis de ambiente e não são incluídas no repositório.

O arquivo `.env.example` apresenta os nomes das variáveis necessárias, sem expor seus valores.

## 👩‍💻 Desenvolvedora

**Luana Nogueira de Lima**

Projeto acadêmico desenvolvido para a atividade de Programação para Web — UNICAP.