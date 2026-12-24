<div align="center">

# ☁️ AWS Essentials Serverless

**Cloud Computing · Serverless Architecture · Event-Driven Architecture**

![AWS](https://img.shields.io/badge/AWS-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Lambda](https://img.shields.io/badge/AWS_Lambda-FF9900?style=for-the-badge&logo=awslambda&logoColor=white)
![DynamoDB](https://img.shields.io/badge/DynamoDB-4053D6?style=for-the-badge&logo=amazondynamodb&logoColor=white)
![S3](https://img.shields.io/badge/Amazon_S3-569A31?style=for-the-badge&logo=amazons3&logoColor=white)
![API Gateway](https://img.shields.io/badge/API_Gateway-FF4F8B?style=for-the-badge&logo=amazonapigateway&logoColor=white)
![EventBridge](https://img.shields.io/badge/EventBridge-FF4F8B?style=for-the-badge)

Projeto prático de desenvolvimento de soluções serverless na Amazon Web Services (AWS), explorando integração de serviços gerenciados, persistência NoSQL e arquiteturas orientadas a eventos.

</div>

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Arquitetura](#-arquitetura)
- [Serviços AWS](#-serviços-aws)
- [Funcionalidades](#-funcionalidades)
- [Conceitos aplicados](#-conceitos-aplicados)
- [Como começar](#-como-começar)
- [Evolução do projeto](#-evolução-do-projeto)
- [Referências](#-referências)

## 🎯 Sobre o projeto

O **aws-essentials-serverless** é um laboratório de aprendizado prático voltado à construção de aplicações cloud-native utilizando serviços gerenciados da AWS.

O projeto evolui desde a configuração inicial do ambiente e criação de funções Lambda até operações de gerenciamento de cursos, integração com armazenamento de objetos, processamento de eventos, tratamento de falhas e fluxos de registro de usuários e tokens.

O objetivo é compreender como diferentes serviços podem trabalhar em conjunto para construir aplicações com baixo acoplamento e menor necessidade de gerenciamento de servidores.

## 🏗️ Arquitetura

Os diagramas abaixo representam uma visão conceitual das integrações estudadas, e não um inventário da infraestrutura efetivamente implantada.

### API e persistência de dados

A integração entre Lambda e DynamoDB contempla operações de criação, consulta, atualização e exclusão de cursos. O API Gateway representa a camada de exposição de APIs estudada no projeto.

### Armazenamento e processamento de eventos

O projeto explora notificações do S3, integração com Lambda, hospedagem estática, EventBridge e DLQ. Os destinos e mecanismos exatos de entrega devem ser conferidos no código e na configuração AWS.

### Registro de usuários

O histórico registra a implementação da criação de usuários no banco após o cadastro e o trabalho com tokens. O provedor de identidade, o formato do token e a ligação entre esses fluxos não são especificados nos commits.

## 🧰 Serviços AWS

| Serviço | Aplicação no projeto |
| --- | --- |
| AWS Lambda | Execução de funções e integração com outros serviços |
| Amazon DynamoDB | Persistência NoSQL e operações sobre cursos |
| DynamoDB Streams | Estudo de eventos de alteração de dados |
| Amazon API Gateway | Estudo da exposição de APIs |
| Amazon S3 | Hospedagem estática e integração com Lambda |
| Amazon EventBridge | Integração e roteamento de eventos |
| Dead Letter Queue (DLQ) | Tratamento de mensagens ou eventos que não puderam ser processados |

A presença de `tsconfig` e `node_modules` no histórico indica um ambiente TypeScript/Node.js; versões e dependências devem ser consultadas nos arquivos do projeto.

## 🚀 Funcionalidades

### Gerenciamento de cursos

| Operação | Handler identificado nos commits | Finalidade |
| --- | --- | --- |
| GET | `get-cursos` | Listar cursos |
| GET | `get-curso` | Consultar um curso |
| GET | `get-curso-by-name` | Buscar curso por nome |
| POST | `post-curso` | Criar curso |
| PUT | `put-curso` | Atualizar curso |
| PATCH | `patch-curso` | Atualizar parcialmente um curso |
| DELETE | `delete-curso` | Excluir curso |

Os nomes acima são referências aos handlers presentes no histórico, não contratos de rotas HTTP confirmados.

### Roadmap de funcionalidades registradas

- [x] Configuração inicial e organização do projeto
- [x] Desenvolvimento de funções Lambda
- [x] Integração Lambda e DynamoDB
- [x] CRUD de cursos e busca por nome
- [x] Testes locais de operações
- [x] DynamoDB Streams
- [x] Estudo do API Gateway
- [x] Integração S3 e Lambda
- [x] Hospedagem de site estático
- [x] Dead Letter Queue na prática
- [x] Integração com EventBridge
- [x] Trabalho com tokens
- [x] Persistência de usuários após registro

Os itens indicam atividades registradas nos commits, não uma certificação de conclusão ou cobertura de testes.

## 🧠 Conceitos aplicados

- **Serverless Computing:** execução de código sem provisionamento direto de servidores.
- **Event-Driven Architecture:** comunicação baseada em eventos e desacoplamento entre componentes.
- **NoSQL:** persistência e operações de dados com DynamoDB.
- **REST:** operações HTTP para gerenciamento de recursos.
- **Event Streams:** acompanhamento de alterações em dados.
- **Resiliência:** tratamento de falhas com Dead Letter Queues.
- **Object Storage:** armazenamento de objetos e hospedagem estática.
- **Identidade e acesso:** estudo de tokens e registro de usuários.

Escalabilidade, disponibilidade e segurança são propriedades que dependem da configuração e implementação de cada serviço, não garantias automáticas do projeto.

## 💻 Como começar

### Pré-requisitos sugeridos

- Git
- Node.js e npm, conforme as versões exigidas pelo projeto
- Conta AWS e permissões adequadas para os serviços utilizados
- AWS CLI, caso necessária ao fluxo de execução escolhido

### Clonar o repositório

```bash
git clone https://github.com/DionatanLeao/aws-essentials-serverless.git
cd aws-essentials-serverless
```

Consulte os arquivos `package.json` dos módulos antes de instalar dependências ou executar scripts. Nos diretórios que possuem esse arquivo, a instalação normalmente é realizada com `npm install` (ou `npm ci` quando houver lockfile compatível).

Os comandos específicos de build, testes e deploy, bem como as variáveis de ambiente, não foram identificados no histórico de commits fornecido.

> **Atenção:** não versione credenciais AWS, tokens ou segredos. Utilize permissões mínimas, monitore os custos e remova recursos de laboratório quando não forem mais necessários.

## 📚 Referências

- [AWS Lambda](https://docs.aws.amazon.com/lambda/)
- [Amazon DynamoDB](https://docs.aws.amazon.com/dynamodb/)
- [Amazon API Gateway](https://docs.aws.amazon.com/apigateway/)
- [Amazon S3](https://docs.aws.amazon.com/s3/)
- [Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/)
- [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/)
- [TypeScript](https://www.typescriptlang.org/docs/)

## 👨‍💻 Autor

**Dionatan Leão** — [GitHub](https://github.com/DionatanLeao)

---

<div align="center">

**AWS Essentials Serverless** — aprendizado contínuo em Cloud Computing e arquitetura de software.

</div>


