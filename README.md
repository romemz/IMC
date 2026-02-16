# Calculadora de IMC

Aplicación interactiva para calcular el Índice de Masa Corporal (IMC).

## Características

✅ Calcula el IMC basado en peso y altura  
✅ Clasifica automáticamente el estado (Bajo peso, Peso normal, Sobrepeso, Obesidad)  
✅ Interfaz moderna y responsiva  
✅ Validación de datos en tiempo real  
✅ Estilos CSS atractivos con gradientes  

## Uso

### Localmente (Node.js)

```bash
# Instalar dependencias
npm install

# Ejecutar el servidor
npm start
```

El servidor se abrirá automáticamente en `http://localhost:3000`

### GitHub Pages

Accede a: https://romemz.github.io/IMC/

## Cómo funciona

1. Ingresa tu **peso en kilogramos**
2. Ingresa tu **altura en metros** (ej: 1.75)
3. Haz clic en **CALCULAR IMC**
4. Verás el resultado y tu clasificación

## Fórmula del IMC

```
IMC = Peso (kg) / Altura² (m)
```

## Clasificación

- **Bajo peso**: IMC < 18.5
- **Peso normal**: 18.5 ≤ IMC < 25
- **Sobrepeso**: 25 ≤ IMC < 30
- **Obesidad**: IMC ≥ 30

## Tecnologías

- HTML5
- CSS3 (Gradientes, Flexbox, Animaciones)
- JavaScript (Vanilla)
- Node.js + Express (Servidor)

## Estructura

```
IMC/
├── public/
│   ├── index.html
│   ├── main.js
│   └── style.css
├── index.html (para GitHub Pages)
├── app.js
├── package.json
└── README.md
```

## Autor

romemz

## Licencia

ISC
