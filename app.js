const express = require('express');
const { exec } = require('child_process');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post ('/calcular-imc', (req, res) => {
    const { peso, altura } = req.body;
    const imc = peso / (altura * altura);
    res.json({ imc });
});

app.listen(3000, () => {
    const url = 'http://localhost:3000';
    console.log('Servidor corriendo en ' + url);

    abrirNavegador(url);
});


function abrirNavegador(url) {
    try {
        if (process.platform === 'win32') {
            // Para Windows
            exec(`start "" "${url}"`, (error) => {
                if (error) {
                    console.error('Error al abrir navegador:', error);
                } else {
                    console.log('Navegador abierto exitosamente');
                }
            });
        } else if (process.platform === 'darwin') {
        }
    } catch (error) {
        console.error('Error en abrirNavegador:', error.message);
    }
}
