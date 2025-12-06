const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const usersRoutes = require('./routes/usersRoutes');

const app = express();
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', usersRoutes);

app.listen(3000, () => {
    console.log('Сервер запущен на http://localhost:3000');
});