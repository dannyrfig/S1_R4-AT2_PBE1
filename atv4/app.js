const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {
  try {
    const { ano, titulo, autor } = req.query;

    // Ler o arquivos json
    const data = fs.readFileSync("./livros.json", "utf-8");
    //Conversão de json em objeto JS
    let livros = JSON.parse(data);


    // Filtra por ano, desejado pelo usuário
    if (ano) {
      const numeroDoAno = parseInt(ano);
      if (isNaN(numeroDoAno)) {
        livros = livros.filter((livro) => livro.ano >= numeroDoAno);
      }
    }
    // Filtra pelo titulo do livro 
    if (titulo) {
      livros = livros.filter((livro) =>
        livro.titulo.toLowerCase().includes(titulo.toLowerCase)
      );
    }
    // Filtra pelo nome do autor desejado
    if (autor) {
      livros = livros.filter((livro) =>
        livro.autor.toLowerCase().includes(autor.toLowerCase)
      );
    } res.status(200).json(livros);
    //filter: filtra os dados que não correspondem
    //toLowerCase: torna toas as letras minusculas
    // incluide: verifica se o texto pesquisado aparece o nome do produto
  } catch (error) {
    console.error("Erro ao ler o arquivo json", error);
    res.status(500).send("Erro interno no servidor !");
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em HTTP://localhost: ${PORT}`);
});
