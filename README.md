# Trainee DevSecOps - Task Manager

Aplicação fullstack desenvolvida com T3 Stack utilizando Next.js, TypeScript, tRPC, Prisma e PostgreSQL containerizado com Docker.

O projeto consiste em um gerenciador simples de tarefas, permitindo criar, listar e concluir tasks em tempo real.

## Tecnologias utilizadas

* Next.js
* TypeScript
* tRPC
* Prisma ORM
* PostgreSQL
* Docker & Docker Compose
* Tailwind CSS

## Objetivo

O principal objetivo do projeto foi aprender conceitos fundamentais de Docker e integração fullstack, incluindo:

* criação e execução de containers;
* utilização de Docker Compose;
* persistência de dados com volumes;
* integração entre aplicação e banco de dados;
* migrations com Prisma;
* comunicação frontend/backend utilizando tRPC.

## Como executar

```bash
docker compose up -d

npm install

npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```
