const mongoose = require('mongoose');

// Centraliza a conexão com o MongoDB para que o restante da aplicação não precise repetir a URL da base.
const connectDB = async () => {
 try {
   await mongoose.connect('mongodb+srv://Alunos_CTRLPLAY:1234@cluster0.eysh2ql.mongodb.net/LivrariaDB?retryWrites=true&w=majority');
   console.log('MongoDB conectado!');
 } catch (err) {
   console.error('Erro ao conectar ao MongoDB:', err);
   process.exit(1);
 }
};


module.exports = connectDB;