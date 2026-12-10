src/
│
├── App.jsx
│
├── routes/
│   └── AppRoutes.jsx
│
├── layout/
│   └── MainLayout.jsx
│
├── components/
│   ├── cadastrapessoa/
│   │   ├── PessoaFormOO.jsx
│   │   ├── EnderecoFormEX.jsx
│   │   ├── TelefoneListOO.jsx
│   │   ├── PFForm.jsx
│   │   └── PJForm.jsx
│   │
│   ├── listapessoas/
│   │   └── ListaPessoas.jsx
│   │
│   └── visualizapessoa/
│       └── VisualizaPessoa.jsx
│
└── objetos/
    ├── pessoas/
    │   ├── Pessoa.mjs
    │   ├── PF.mjs
    │   ├── PJ.mjs
    │   ├── Endereco.mjs
    │   ├── Telefone.mjs
    │   ├── Titulo.mjs
    │   └── IE.mjs
    │
    └── dao/
        ├── PFDAOLocal.mjs
        └── PJDAOLocal.mjs
```[cite: 3]

---

# 🧩 Parte 1 – Configuração do Ambiente e Classes de Domínio

1. Crie ou utilize seu projeto React (Vite) e instale as dependências necessárias:
   ```bash
   npm install react-router-dom antd @ant-design/icons dayjs
   ```[cite: 3]
2. Disponibilize as classes de domínio base no diretório `src/objetos/pessoas/`:
   * `Pessoa.mjs`
   * `PF.mjs`
   * `PJ.mjs`
   * `Endereco.mjs`
   * `Telefone.mjs`
   * `Titulo.mjs`
   * `IE.mjs`[cite: 3, 4]

---

# 🧩 Parte 2 – Evolução do Domínio: Novos Atributos em `PF` e `PJ`

Amplie o modelo de domínio implementando **pelo menos um novo atributo privado** (com seus respectivos métodos `set` e `get` encapsulados) em cada especialização:

* **Na classe `PF` (`src/objetos/pessoas/PF.mjs`):** adicione pelo menos um atributo específico de Pessoa Física (por exemplo: `#dataNascimento`, `#rg`, `#profissao` ou `#estadoCivil`). *Observação: caso utilize `#dataNascimento`, note que o campo já está previsto no `PFForm.jsx` e precisará ser integrado ao restante do fluxo.*
* **Na classe `PJ` (`src/objetos/pessoas/PJ.mjs`):** adicione pelo menos um atributo específico de Pessoa Jurídica (por exemplo: `#razaoSocial`, `#nomeFantasia`, `#porteEmpresa` ou `#dataAbertura`).

> Os novos métodos `set` devem manter o padrão de validação e encapsulamento adotado nas classes anteriores, retornando `true` para valores válidos e `false` para inválidos[cite: 1, 2].

---

# 🧩 Parte 3 – Camada de Persistência (DAOs)

Implemente os arquivos de acesso a dados em `src/objetos/dao/` conforme a arquitetura CRUD:

1. **`PFDAOLocal.mjs`:**
   * Utilize a chave `"pessoasFisicas"` no `localStorage`[cite: 3].
   * Implemente `listar()`, `gerarId()`, `toPlain(pf)`, `salvar(pf)`, `atualizar(id, novoPF)` e `excluir(id)`[cite: 3].
   * **Adaptação obrigatória:** atualize o método `toPlain(pf)` para extrair e serializar também o(s) novo(s) atributo(s) adicionado(s) à classe `PF`.

2. **`PJDAOLocal.mjs`:**
   * Utilize a chave `"pessoasJuridicas"` no `localStorage`[cite: 3].
   * Implemente `listar()`, `gerarId()`, `toPlain(pj)`, `salvar(pj)`, `atualizar(id, novoPJ)` e `excluir(id)`[cite: 3].
   * **Adaptação obrigatória:** atualize o método `toPlain(pj)` para extrair e serializar também o(s) novo(s) atributo(s) adicionado(s) à classe `PJ`.

---

# 🧩 Parte 4 – Componentes de Cadastro e Edição

Implemente os componentes na pasta `src/components/cadastrapessoa/`:

1. **`EnderecoFormEX.jsx`:** formulário de endereço integrado à API ViaCEP (`fetch`) com preenchimento automático de logradouro, bairro, cidade, UF e cálculo da região geográfica, exibindo feedback visual com `Spin`[cite: 4].
2. **`TelefoneListOO.jsx`:** lista dinâmica utilizando `Form.List` para inclusão e remoção de múltiplos telefones (DDD e número)[cite: 4].
3. **`PFForm.jsx`:** campos específicos de Pessoa Física (`Titulo` eleitoral + **campo(s) de formulário para o novo atributo de `PF`**)[cite: 3, 4].
4. **`PJForm.jsx`:** campos específicos de Pessoa Jurídica (`IE` – Inscrição Estadual + **campo(s) de formulário para o novo atributo de `PJ`**)[cite: 3, 4].
5. **`PessoaFormOO.jsx`:** formulário unificado para **Cadastro** (`/cadastrar`) e **Edição** (`/editar/:tipo/:id`), devendo:
   * identificar o modo de edição via `useParams()` e carregar os dados existentes via `form.setFieldsValue()` (incluindo os novos atributos de `PF` e `PJ` e a conversão de datas com `dayjs`)[cite: 3];
   * instanciar corretamente os objetos de domínio (`PF`, `PJ`, `Endereco`, `Telefone`, `Titulo`, `IE`) no `onFinish(values)`, populando também os novos atributos criados[cite: 3, 4];
   * acionar `dao.salvar()` ou `dao.atualizar()` conforme o modo de operação e redirecionar para `/listar`[cite: 3].

---

# 🧩 Parte 5 – Listagem e Visualização Detalhada

Implemente as interfaces de consulta (Read) e remoção (Delete):

1. **`src/components/listapessoas/ListaPessoas.jsx`:**
   * Seletor de tipo (`PF` ou `PJ`) e campo de filtro dinâmico por nome[cite: 3].
   * Tabela (`Table` do Ant Design) exibindo os registros com colunas dinâmicas (CPF ou CNPJ) e paginação[cite: 3].
   * Ações por linha: **Visualizar** (`/visualizar/:tipo/:id`), **Editar** (`/editar/:tipo/:id`) e **Excluir** (com confirmação via `Popconfirm`)[cite: 3].

2. **`src/components/visualizapessoa/VisualizaPessoa.jsx`:**
   * Recuperação dos parâmetros `tipo` e `id` via `useParams()` e busca do registro com `find()`[cite: 3].
   * Exibição organizada com `Card` e `Descriptions`, incluindo endereço completo, lista de telefones, documentos específicos (`Titulo` ou `IE`) e **os novos atributos adicionados em `PF` e `PJ`**[cite: 3].
   * Botões para **Editar** o registro ou **Voltar** à listagem[cite: 3].

---

# 🧩 Parte 6 – Layout, Rotas e Integração Final

1. **`src/layout/MainLayout.jsx`:** estruture o layout compartilhado com cabeçalho fixo, menu responsivo (horizontal no desktop e `Drawer` lateral no mobile), área de conteúdo com `<Outlet/>` e rodapé[cite: 3].
2. **`src/routes/AppRoutes.jsx`:** configure as rotas aninhadas dentro de `MainLayout`, com redirecionamento inicial de `/` para `/cadastrar`, além das rotas `/cadastrar`, `/listar`, `/visualizar/:tipo/:id` e `/editar/:tipo/:id`[cite: 3].
3. **`src/App.jsx`:** envolva `AppRoutes` com `BrowserRouter` para ativar a navegação SPA[cite: 3].

---

# 🧪 Roteiro de Testes e Validação

Antes de entregar o projeto, execute a aplicação (`npm run dev`) e valide todos os cenários abaixo[cite: 3]:

1. **Create (PF e PJ):** cadastre ao menos duas Pessoas Físicas e duas Pessoas Jurídicas preenchendo todos os campos, incluindo CEP válido (testando o ViaCEP), múltiplos telefones, Título/IE e os **novos atributos criados**[cite: 3, 4].
2. **Persistência:** inspecione o `localStorage` no DevTools do navegador (`Application → Local Storage`) e confirme que os registros possuem `id` gerado e os novos atributos persistidos nas chaves `pessoasFisicas` e `pessoasJuridicas`[cite: 3].
3. **Read (Listagem e Filtro):** alterne entre PF e PJ na tela `/listar` e teste o filtro por nome[cite: 3].
4. **Read (Visualização):** clique em visualizar em um registro de PF e em um de PJ, verificando se todos os dados (inclusive os novos atributos) são exibidos corretamente[cite: 3].
5. **Update (Edição):** edite um cadastro de PF e um de PJ, alterando inclusive os valores dos novos atributos, salve e confirme a atualização na tela de visualização[cite: 3].
6. **Delete (Exclusão):** teste o cancelamento no `Popconfirm` e, em seguida, confirme a exclusão de um registro, verificando sua remoção da tabela e do `localStorage`[cite: 3].

---

# ⭐ Desafio Extra

Na tabela de listagem (`ListaPessoas.jsx`), adicione uma coluna extra dinâmica que exiba o **novo atributo específico** cadastrado para `PF` e para `PJ` diretamente na listagem principal, mantendo o layout responsivo e organizado.

---

# 📌 Questões Teóricas

1. Explique a responsabilidade de cada uma das quatro camadas da arquitetura final da aplicação (Apresentação, Navegação, Domínio e Persistência)[cite: 3].
2. Por que o método `toPlain()` é necessário nos DAOs antes de salvar os objetos no `localStorage`, e o que acontece com os métodos das classes quando recuperamos os dados via `JSON.parse()`[cite: 3, 4]?
3. Como o componente `PessoaFormOO.jsx` consegue identificar se está operando em modo de **cadastro** ou de **edição** utilizando a mesma interface[cite: 3]?
4. Qual a diferença prática entre os métodos de array `filter()` (usado em `ListaPessoas.jsx`) e `find()` (usado em `VisualizaPessoa.jsx`)[cite: 3]?
5. Descreva o caminho completo percorrido por um **novo atributo** adicionado na classe `PF` ou `PJ`: desde a digitação pelo usuário no formulário até a sua exibição na tela de visualização detalhada[cite: 3, 4].
6. Qual é o papel do componente `<Outlet/>` no `MainLayout.jsx` dentro de uma aplicação SPA com React Router DOM[cite: 3]?

---

# 📌 Critérios de Avaliação

| Critério | Pontos |
| :--- | :---: |
| Disponibilização e integração correta da arquitetura base do CRUD (Componentes, Layout e Rotas)[cite: 3] | 2,5 |
| Evolução das classes de domínio (`PF` e `PJ`) com novos atributos encapsulados e validados[cite: 1, 3] | 1,5 |
| Implementação e adaptação da camada de persistência (`PFDAOLocal` e `PJDAOLocal`) com novos atributos[cite: 3] | 1,5 |
| Adaptação dos formulários (`PFForm`, `PJForm`, `PessoaFormOO`) para cadastro e edição dos novos atributos[cite: 3] | 1,5 |
| Funcionamento completo do CRUD (Create, Read, Update, Delete) e visualização detalhada (`VisualizaPessoa`)[cite: 3] | 1,5 |
| Respostas às questões teóricas[cite: 1, 2] | 1,5 |

**Total: 10,0 pontos**

---

# 💡 Dicas

* Siga a ordem incremental proposta: valide primeiro as classes de domínio e os DAOs antes de testar as telas completas[cite: 3].
* Caso utilize campos de data (`DatePicker`) para os novos atributos, lembre-se de converter o objeto `dayjs` para string antes de enviar à classe de domínio e de reconverter a string com `dayjs(valor)` ao carregar o formulário no modo de edição[cite: 3].
* Utilize o encadeamento opcional (`?.`) ao ler propriedades aninhadas nos DAOs e na tela de visualização para evitar erros caso algum campo opcional não tenha sido preenchido[cite: 3].