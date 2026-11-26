# Front Biblioteca

Front-end web simples em HTML, CSS e JavaScript para listar, cadastrar, editar e excluir livros consumindo a API Spring Boot da pasta `BACKEND`.

## Como rodar

1. Suba o backend (`BACKEND`) na porta `8089`.
2. Abra o arquivo `index.html` com a extensão **Live Server** do VS Code na porta `5500` (`http://localhost:5500` ou `http://127.0.0.1:5500`).

## Rotas usadas

Base: `http://localhost:8089/livros`

- `GET /livros` — lista todos os livros
- `POST /livros` — cadastra um novo livro
- `PUT /livros/{id}` — atualiza um livro existente
- `DELETE /livros/{id}` — exclui um livro
