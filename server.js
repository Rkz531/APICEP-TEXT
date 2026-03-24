const express = require("express");
const axios = require("axios");
const cors = require("cors"); // 👈 adiciona isso

const app = express();
const PORT = 3000;

app.use(cors()); // 👈 ativa o CORS

// Rota inicial (pra não dar "Cannot GET /")
app.get("/", (req, res) => {
    res.send("🚀 API de CEP funcionando!");
});

// Rota para buscar CEP
app.get("/cep/:cep", async (req, res) => {
    const { cep } = req.params;

    if (!/^\d{8}$/.test(cep)) {
        return res.status(400).json({
            erro: "CEP inválido. Use 8 números."
        });
    }

    try {
        const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

        if (response.data.erro) {
            return res.status(404).json({
                erro: "CEP não encontrado"
            });
        }

        res.json(response.data);
    } catch (error) {
        res.status(500).json({
            erro: "Erro ao buscar CEP"
        });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 API rodando em http://localhost:${PORT}`);
});
