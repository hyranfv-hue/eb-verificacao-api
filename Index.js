
const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "online",
    projeto: "EB Verificação Roblox",
    mensagem: "API funcionando!"
  });
});

app.get("/verificar/:usuario", async (req, res) => {
  const usuario = req.params.usuario;

  try {
    const resposta = await fetch(
      "https://users.roblox.com/v1/usernames/users",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usernames: [usuario],
          excludeBannedUsers: true
        })
      }
    );

    const dados = await resposta.json();

    if (!dados.data || dados.data.length === 0) {
      return res.status(404).json({
        erro: "Usuário Roblox não encontrado."
      });
    }

    res.json({
      usuario: dados.data[0].name,
      id: dados.data[0].id,
      status: "Conta encontrada"
    });
  } catch (erro) {
    res.status(500).json({
      erro: "Erro ao consultar Roblox."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API online na porta ${PORT}`);
});
