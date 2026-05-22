const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('El servidor está funcionando correctamente');
});

app.listen(3000, () => {
    console.log('El servidor está funcionando en el puerto 3000');
});