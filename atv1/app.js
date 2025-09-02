const express = require ('express');
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/usuarios", (req, res)=>{
    try {
        // Ler o arquivos json 
        const data = fs.readFileSync('./usuarios.json', 'utf-8');
        //Conversão de json em objeto JS
        const usuarios =JSON.parse(data);
        res.status(200).json(usuarios);
        
    } catch (error) {
        console.error("Erro ao ler o arquivo json", error);
        res.status(500).send("Erro interno no servidor !");
    }
});


app.listen(PORT, ()=> {
    console.log(`Servidor rodando em HTTP://localhost: ${PORT}`);

});