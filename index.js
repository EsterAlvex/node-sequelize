const express = require('express');
const app = express();
const PORT = 3001;

const { Estudante } = require('./models');

app.use(express.json());

app.get('/estudantes', async (req, res) => {
   try {
       const estudantes = await Estudante.findAll();
       res.status(200).json(estudantes);
   } catch (error) {
       res.status(500).json({ mensagem: 'Erro ao buscar estudantes.' });
   }
});
app.get('/estudantes/:id', async (req, res) => {
   try {
       const estudante = await Estudante.findByPk(req.params.id);
       if (!estudante) {
           return res.status(404).json({ mensagem: 'Estudante não encontrado.' });
       } 
        res.status(200).json(estudante);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar estudante.' });
 }
});

 app.post('/estudantes', async (req, res) => {
   try {
       const novoEstudante = await Estudante.create(req.body);
       res.status(201).json(novoEstudante);
   } catch (error) {
       res.status(400).json({ mensagem: 'Erro ao criar estudante.', erro: error.message });
   }    

});


app.put('/estudantes/:id', async (req, res) => {
   try {
       const estudante = await Estudante.findByPk( req.params.id );
         if (!estudante) {
           return res.status(404).json({ mensagem: 'Estudante não encontrado.' });
       }
        await estudante.update(req.body);
        res.status(200).json(estudante);
    } catch (error) {
        res.status(400).json({ mensagem: 'Erro ao atualizar estudante.', erro: error.message });
 }
});

app.delete('/estudantes/:id', async (req, res) => {
   try {
       const estudante = await Estudante.findByPk( req.params.id );
       if (!estudante) {
           return res.status(404).json({ mensagem: 'Estudante não encontrado.' });
       }
       await estudante.destroy();
       res.status(204).send();
   } catch (error) {
       res.status(500).json({ mensagem: 'Erro ao deletar estudante.' });
   }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
}); 
