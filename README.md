# Encuesta de la clase

Aplicación web desarrollada con React y Vite que implementa la estructura estática de una encuesta académica dividida en tres pantallas: Registro, Preguntas y Administración.

## Requisitos previos

- Node.js (versión 18 o superior)
- npm

## Cómo ejecutar el proyecto

1. Clonar el repositorio e ingresar a la carpeta del proyecto:
   ```bash
   git clone [https://github.com/Mela-2108/encuesta.git](https://github.com/Mela-2108/encuesta.git)
   cd encuesta

2. Instalar las dependencias: 
  '''bash 
  npm installa
  '''
3. Iniciar el servidor de desarrollo: 
'''
bash
npm run dev 
'''
4. Abrir en el navegador la direccion local que muestra la terminal 
(por defecto es la 'http://localhost:5174/')

## Declaración de uso de IA

## Laboratorio 1: Estructura estática y accesibilidad

Se utilizó la inteligencia artificial como herramienta de apoyo para revisar la separación modular de los componentes en Vite, para resolver dudas con relación al código, verificar los atributos de accesibilidad (`htmlFor`, `aria-labelledby`, `aria-describedby`) y redactar las hojas de estilo CSS Modules tal como se realizó en clase.

 Todo el código fue integrado, ejecutado y verificado manualmente en el navegador y DevTools.


 # Laboratorio 2: Interactividad, estado y eventos

 Se utilizó la Inteligencia Artificial como herramienta de apoyo  para estructurar los manejadores de eventos (onChange y onClick),  calcular el contador de progreso derivado en Header.jsx, refactorizar Panel.jsx con useId() y auditar. Se realizaron consultas con respecto al cógigo puesto que en muchas partes me perdi y la IA fue una gran herrameinta para poder aclarar esas dudas. Así mismo, se recibió guía para elevar el estado answers con useState a App.jsx, actualizarlo sin mutaciones mediante el operador spread y conectar el flujo de datos (checked, value y onAnswer).

 Todo el código fue integrado, ejecutado y verificado manualmente en el navegador, en React DevTools (Components y State) y mediante npm run lint y npm run build.
 