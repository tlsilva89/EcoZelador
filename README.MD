# 🍃 EcoZelador

O **EcoZelador** é uma plataforma colaborativa e georreferenciada projetada para o monitoramento, registro e gestão de incidentes ambientais urbanos (como vazamentos de esgoto, descarte irregular de lixo e focos de doenças). Focado na participação cidadã, o sistema permite que moradores reportem problemas diretamente em um mapa interativo e que Gestores Comunitários validem as soluções.

---

## 🚀 Tecnologias Utilizadas

| Camada | Tecnologias |
|--------|------------|
| **Frontend** | Angular 21, UnoCSS (Atomic CSS), Leaflet (Mapas + Geocodificação OpenStreetMap), TypeScript |
| **Backend** | .NET 10 (C# 14), Entity Framework Core (Spatial Data / NetTopologySuite), JWT Authentication, Argon2 |
| **Banco de Dados** | MySQL 8.0 (Dockerizado) |

---

## 🗺️ Fluxo da Aplicação

1. **Autenticação e Perfis** — O usuário pode se cadastrar como **Cidadão** (reporta e visualiza) ou **Gestor da Comunidade** (reporta, visualiza e pode marcar ocorrências como "Resolvidas").
2. **Dashboard Interativo** — Ao entrar, o usuário visualiza um mapa focado na sua região com marcadores de todos os incidentes reportados (🔴 pendentes / 🟢 resolvidos).
3. **Busca e Localização** — É possível arrastar o mapa livremente ou utilizar a barra de pesquisa de endereços (integrada ao Nominatim/OpenStreetMap) para navegar diretamente para a rua desejada.
4. **Registro de Ocorrência** — Posicionando a mira central no local exato do problema, o usuário clica em "Registrar Ocorrência" e preenche Título, Nível de Risco e Descrição.
5. **Gestão** — Na barra lateral, uma lista exibe os cards de todos os relatos. Gestores visualizam um botão "Validar Solução" nos cards pendentes, permitindo atestar que o problema foi resolvido.

---

## ⚙️ Como Rodar o Projeto Localmente

### Pré-requisitos

- [Docker](https://www.docker.com/) e Docker Compose instalados
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) instalado
- [Node.js](https://nodejs.org/) v18 ou superior instalado

---

### Passo 1: Subir o Banco de Dados (MySQL)

Na raiz do projeto (onde está o arquivo `docker-compose.yml`), execute:

```bash
docker-compose up -d
```

Acesse o banco através de um cliente SQL (MySQL Workbench, DBeaver, etc.) com as seguintes credenciais:

| Campo | Valor |
|-------|-------|
| Host | `localhost` |
| Porta | `3306` |
| Usuário | `root` |
| Senha | `RootPassword123!` |

Em seguida, execute o script abaixo para criar o banco e as tabelas com suporte a dados espaciais:

```sql
-- 1. Cria o banco de dados
CREATE DATABASE IF NOT EXISTS ecozelador_db;
USE ecozelador_db;

-- 2. Cria a tabela de Ocorrencias com suporte Espacial
CREATE TABLE Ocorrencias (
    Id           CHAR(36)     NOT NULL COMMENT 'UUID mapeado como string no MySQL',
    Titulo       VARCHAR(255) NOT NULL,
    Descricao    TEXT         NULL,
    Localizacao  POINT        NOT NULL SRID 4326 COMMENT 'Coordenadas WGS 84 (GPS)',
    Risco        INT          NOT NULL COMMENT '0 = Baixo, 1 = Moderado, 2 = Crítico',
    DataCriacao  DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    Resolvido    TINYINT(1)   NOT NULL DEFAULT 0 COMMENT '0 = False, 1 = True',

    PRIMARY KEY (Id),
    SPATIAL INDEX IX_Ocorrencias_Localizacao (Localizacao)
);

-- 3. Cria a tabela de Usuários
CREATE TABLE Usuarios (
    Id          CHAR(36)     NOT NULL,
    Nome        VARCHAR(100) NOT NULL,
    Email       VARCHAR(150) NOT NULL UNIQUE,
    SenhaHash   VARCHAR(255) NOT NULL,
    Papel       VARCHAR(50)  NOT NULL DEFAULT 'Cidadao',
    DataCriacao DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),

    PRIMARY KEY (Id)
);
```

---

### Passo 2: Rodar o Backend (.NET)

```bash
cd backend
dotnet clean
dotnet restore
dotnet run
```

A API estará disponível em `http://localhost:5037` (ou a porta configurada no projeto).

---

### Passo 3: Rodar o Frontend (Angular + UnoCSS)

```bash
cd frontend
npm install
npm start
```

Acesse a aplicação em: **[http://localhost:4200](http://localhost:4200)**

> O comando `npm start` inicializa o servidor Angular e processa o motor do UnoCSS simultaneamente.

---

## 🌟 Dicas de Teste

1. Na tela de cadastro, crie um usuário marcando a caixa **"Atuar como Gestor da Comunidade"**.
2. Faça o login com o usuário criado.
3. Teste a barra de busca digitando o nome de uma rua ou local conhecido e pressione `Enter`.
4. Registre uma ocorrência e acompanhe a criação instantânea do pino 🔴 no mapa e do card na barra lateral.
5. Sendo Gestor, clique em **"Validar Solução"** no card para ver o pino virar 🟢 e o status ser atualizado em tempo real.

---

## 🎓 Sobre o Projeto

Este projeto foi desenvolvido como parte das atividades de **Extensão Universitária** da **UNICID — Universidade Cidade de São Paulo**, no âmbito da disciplina/projeto **Meio Ambiente e Saúde (ODS 2026/1)**, contemplando os Objetivos de Desenvolvimento Sustentável:

| ODS | Tema |
|-----|------|
| 3  | Saúde e Bem-Estar |
| 4  | Educação de Qualidade |
| 6  | Água Potável e Saneamento |
| 7  | Energia Limpa e Acessível |
| 13 | Ação Contra a Mudança Global do Clima |
| 14 | Vida na Água |
| 15 | Vida Terrestre |

**Desenvolvido por:** Thiago Luciano
