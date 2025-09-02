const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {
  try {
    const pagina = req.params.pagina;

    // Verifica se o parâmetro é inválido ou fora do intervalo permitido (1 a 3)
    if(isNaN(pagina) || pagina < 1 || pagina > 3){
        return res.status(404).json({comunicado: "A página não foi encontrada "})
    }
    const data = fs.readFileSync("./livros.json", "utf-8");
    let produtos = JSON.parse(data);

   // Se for a página 1, retorna os 10 primeiros produtos (índices 0 a 9)
    if (pagina == 1) {
        produtos = produtos.slice(0, 10)
    
      }// Se for a página 2, retorna os 10 primeiros produtos (índices 0 a 19)
      if (pagina == 2) {
        produtos = produtos.slice(10, 20)
    
    }// Se for a página 3, retorna os 10 primeiros produtos (índices 20 a 29)
    if (pagina == 3) {
        produtos = produtos.slice(20, 30)
    
    }{
    } res.status(200).json(produtos);
    
  } catch (error) {
    console.error("Erro ao ler o arquivo json", error);
    res.status(500).send("Erro interno no servidor !");
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em HTTP://localhost: ${PORT}`);
});
