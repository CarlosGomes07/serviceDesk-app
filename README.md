# Sistema de Gerenciamento de Chamados (Front-End)

## 📌 Visão Geral

Este projeto consiste em uma aplicação web **responsiva** para gerenciamento de chamados de serviço corporativos. A aplicação permite **listar chamados existentes** e **criar novos chamados**, simulando o consumo de dados por meio de mock local.

O objetivo principal é demonstrar **boas práticas em Angular**, organização de código, uso de biblioteca de UI moderna e atenção a aspectos de **UX, acessibilidade e performance**.

---

## 🎯 Objetivo do Projeto

* Desenvolver uma interface funcional e organizada para gerenciamento de chamados.
* Demonstrar domínio em **Angular (2+)**, **TypeScript** e **componentização**.
* Aplicar padrões profissionais de estrutura de projeto, versionamento e documentação.

---

## 🧩 Funcionalidades Implementadas

* ✅ Listagem de chamados de serviço

  * Exibição de ID, título, descrição e categoria
  * Paginação e layout responsivo

* ✅ Criação de novo chamado

  * Formulário reativo
  * Validações obrigatórias (título e descrição)
  * Seleção de categoria

* ✅ Feedback ao usuário

  * Mensagens de sucesso e erro

* ✅ Navegação entre telas

  * Tela de listagem
  * Tela de criação de chamado

* ✅ Simulação de dados

  * Mock local utilizando serviço Angular

---

## 🛠️ Tecnologias Utilizadas

### Front-end

* **Angular (versão 2+)** Framework principal da aplicação
* **TypeScript** Tipagem estática e maior segurança no desenvolvimento
* **PrimeNG** Biblioteca de componentes UI (tabelas, formulários, toasts)
* **HTML5 / SCSS** Estrutura e estilização
* **RxJS** Programação reativa e simulação de chamadas assíncronas

### Justificativa das Escolhas

* **Angular**: Framework robusto, escalável e amplamente utilizado em aplicações corporativas.
* **PrimeNG**: Oferece componentes ricos, responsivos e prontos para produção, acelerando o desenvolvimento.
* **Reactive Forms**: Permite maior controle sobre validações, estado do formulário e manutenibilidade.

---

## 🗂️ Estrutura do Projeto

```
src/app/
 ├── core/              # Serviços globais e regras centrais
 ├── shared/            # Componentes, pipes e utilitários reutilizáveis
 ├── features/
 │    └── chamados/
 │         ├── list/    # Tela de listagem de chamados
 │         ├── create/  # Tela de criação de chamados
 │         └── chamados-routing.module.ts
 ├── app-routing.module.ts
 └── app.module.ts

assets/
 └── mocks/             # Arquivos de mock de dados
```

---

## ♿ Acessibilidade e UX

* Uso de HTML semântico (`form`, `label`, `button`)
* Mensagens de erro claras e visíveis
* Layout responsivo para desktop e mobile
* Foco visual em campos inválidos
* Interface limpa e intuitiva

---

## ⚡ Performance

* Uso de `ChangeDetectionStrategy.OnPush` onde aplicável
* Paginação no client-side
* Simulação de latência para aproximação de cenário real
* Componentes pequenos e bem definidos

---

## 🚀 Como Executar o Projeto

### Pré-requisitos

* Node.js (versão LTS recomendada)
* Angular CLI

### Passos para execução

```bash
# Instalar dependências
npm install

# Executar o projeto
ng serve
```

A aplicação estará disponível em:

```
http://localhost:4200
```

---

## 🧪 Testes

> (Opcional / se aplicável)

```bash
ng test
```

---

## 🧠 Uso de Ferramentas de Apoio (IA)

Durante o desenvolvimento deste projeto, foram utilizadas ferramentas de apoio como **ChatGPT** para:

* Sugestão de boas práticas
* Apoio na documentação

### Percentual estimado de autoria

* **Código desenvolvido pelo autor:** ~80%
* **Código gerado com auxílio de IA:** ~20%

Todo o código foi revisado, adaptado e compreendido pelo desenvolvedor.

---

## 🔮 Melhorias Futuras

* Integração com API REST real
* Autenticação de usuários
* Edição e exclusão de chamados
* Filtros avançados e busca
* Testes unitários e e2e
* Deploy em ambiente cloud

---

## 📄 Observações Finais

Este projeto foi desenvolvido com foco em **clareza, organização e qualidade**, seguindo práticas comuns em ambientes corporativos. O objetivo é demonstrar autonomia técnica, capacidade de adaptação e domínio das tecnologias utilizadas.
