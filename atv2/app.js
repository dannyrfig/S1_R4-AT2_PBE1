const express = require ('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res)=>{
    try {
        const {nome} = req.query;
        // Ler o arquivos json 
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        //Conversão de json em objeto JS
        const usuarios =JSON.parse(data);

        if(nome) {
            usuarios = usuarios.filter(usuario => usuario.nome.toLowerCase().includes(nome.toLowerCase()));
        }

        //filter: filtra os dados que não correspondem 
        //toLowerCase: torna toas as letras minusculas
        // incluide: verifica se o texto pesquisado aparece o nome do produto

        res.status(200).json(produtos);
        
    } catch (error) {
        console.error("Erro ao ler o arquivo json", error);
        res.status(500).send("Erro interno no servidor !");
    }
});


app.listen(PORT, ()=> {
    console.log(`Servidor rodando em HTTP://localhost: ${PORT}`);

});