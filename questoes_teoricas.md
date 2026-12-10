# Questões Teóricas

## Explique a responsabilidade de cada uma das quatro camadas da arquitetura final da aplicação (Apresentação, Navegação, Domínio e Persistência).

A camada de apresentação exibe formulários e listas, além de receber as ações do usuário. A camada de navegação organiza as rotas e direciona cada endereço para a tela correspondente. A camada de domínio representa pessoas, endereços, telefones e documentos por meio de classes, com atributos e métodos. A camada de persistência realiza as operações de cadastro, consulta, atualização e exclusão dos dados no `localStorage`.

## Por que o método `toPlain()` é necessário nos DAOs antes de salvar os objetos no `localStorage`, e o que acontece com os métodos das classes quando recuperamos os dados via `JSON.parse()`?

O método `toPlain()` transforma uma instância de classe em um objeto simples, contendo os dados que podem ser convertidos para JSON. Depois de `JSON.parse()`, os dados são objetos simples: eles não recuperam o protótipo nem os métodos da classe original.

## Como o componente `PessoaFormOO.jsx` consegue identificar se está operando em modo de cadastro ou de edição utilizando a mesma interface?

O componente obtém `tipo` e `id` da rota com `useParams()`. Quando esses parâmetros estão presentes, busca a pessoa pelo identificador, preenche o formulário e salva as alterações. Sem eles, apresenta o formulário para um novo cadastro.

## Qual a diferença prática entre os métodos de array `filter()` e `find()`?

`filter()` retorna um array com todos os elementos que atendem à condição, como os nomes correspondentes ao filtro da listagem. `find()` retorna o primeiro elemento que atende à condição, ou `undefined` se nenhum for encontrado; é usado para localizar uma pessoa pelo identificador.

## Descreva o caminho completo percorrido por um novo atributo adicionado na classe `PF` ou `PJ`: desde a digitação pelo usuário no formulário até a sua exibição na tela de visualização detalhada.

O formulário recebe o valor digitado e `PessoaFormOO` o passa ao método `set` da classe correspondente. O DAO obtém o valor pelo método `get` e o inclui no objeto simples que grava no `localStorage`. Ao consultar o cadastro, a listagem e a tela de visualização usam o atributo armazenado para exibi-lo. Na edição, o formulário também carrega o valor salvo.

## Qual é o papel do componente `<Outlet/>` no `MainLayout.jsx` dentro de uma aplicação SPA com React Router DOM?

`<Outlet/>` indica onde o React Router renderiza o componente da rota filha ativa. Assim, o layout compartilhado permanece enquanto o conteúdo principal muda entre cadastro, listagem, edição e visualização.
