const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

app.post('/login', (req, res) => {
  const { email, senha } = req.body;

  // Simulação de verificação
  if (email === 'teste@email.com' && senha === '123456') {
    res.json({ sucesso: true, mensagem: 'Login bem-sucedido!' });
  } else {
    res.json({ sucesso: false, mensagem: 'Email ou senha incorretos.' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});