# GemaFit Planner 🏋️‍♂️

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Planificador de fitness interactivo y personal.**

GemaFit Planner es una aplicación web de una sola página (SPA) diseñada para visualizar, gestionar y utilizar rutinas de entrenamiento semanales. Permite a los usuarios cargar sus propios planes en formato JSON, interactuar con ellos a través de una interfaz limpia y responsiva, y utilizar un conjunto de herramientas integradas para cronometrar sus ejercicios.

➡️ **[Ver Demo en Vivo](https://LightDragooon.github.io/mi-plan-ejercicio/)** ⬅️

---

## ✨ Características Principales

* **Gestión Dinámica de Planes:** Carga, selecciona y elimina múltiples planes de entrenamiento. Los datos persisten en el navegador gracias a `localStorage`.
* **Carga de Archivos JSON:** Permite subir planes de entrenamiento personalizados que sigan un esquema definido.
* **Plan por Defecto:** Carga automáticamente una rutina de ejemplo si no existen planes guardados.
* **Interfaz Responsiva:** Diseño moderno construido con **Tailwind CSS** que se adapta perfectamente a dispositivos móviles, tabletas y escritorio.
* **Visualización Detallada:** Sistema de acordeones para mostrar todos los detalles de cada ejercicio: músculos, instrucciones, técnica, fallos comunes, etc.
* **Filtro por Día:** Un selector de días permite al usuario enfocarse en el entrenamiento de la jornada.
* **Herramientas Integradas:** Un panel de herramientas flotante (FAB) incluye:
    * **Reloj Tábata** funcional con tiempos y rondas configurables.
    * **Cronómetro** con funciones de inicio, pausa y reinicio.
    * **Temporizador** de cuenta regresiva.
* **Señales Auditivas:** Uso de `Tone.js` para proporcionar feedback sonoro en las herramientas de tiempo.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** HTML5, Tailwind CSS, JavaScript (ES6+ Modules)
* **Herramientas de Desarrollo:** Node.js, npm, Tailwind CLI
* **Librerías:** Tone.js (para audio en el navegador)
* **Hosting:** GitHub Pages

---

## 🚀 Cómo Empezar

Para ejecutar este proyecto en tu entorno local, sigue estos pasos:

1.  **Clona el repositorio:**
    ```bash
    git clone [https://github.com/TU_USUARIO/NOMBRE_DEL_REPOSITORIO.git](https://github.com/TU_USUARIO/NOMBRE_DEL_REPOSITORIO.git)
    cd NOMBRE_DEL_REPOSITORIO
    ```

2.  **Inicia el compilador de Tailwind:**
    (Asegúrate de tener Node.js instalado). El siguiente comando vigilará tus archivos en busca de cambios y regenerará `output.css` automáticamente.
    ```bash
    npm run dev
    ```

3.  **Abre `index.html`:**
    Abre el archivo `index.html` en tu navegador para ver la aplicación en acción.

---

## 📖 Guía de Uso

1.  **Cargar un Plan:** Haz clic en el botón **"Planes"**. En el modal, haz clic en **"Cargar archivo JSON..."** y selecciona tu archivo. Se te pedirá que le asignes un nombre.
2.  **Cambiar de Plan:** En el mismo modal, utiliza el menú desplegable **"Plan Activo"** para cambiar entre las rutinas que has guardado.
3.  **Eliminar un Plan:** En la lista de "Planes Guardados", haz clic en el botón **"ELIMINAR"** junto al plan que deseas borrar (el plan por defecto no se puede eliminar).

---

## 🤖 Proceso de Desarrollo Colaborativo con IA

Este proyecto fue desarrollado en colaboración directa con una IA (Gemini), utilizando un enfoque de **Ingenería de Prompts** para guiar el proceso desde la concepción hasta la optimización final.

### Proceso Iterativo

El desarrollo no fue lineal, sino un ciclo continuo de diálogo y refinamiento:

1.  **Prototipado Rápido:** Se partió de un prompt inicial muy detallado que describía la visión completa de la aplicación. La IA generó un prototipo funcional en un único archivo HTML.
2.  **Refinamiento Incremental:** A partir del prototipo, se solicitaron nuevas funcionalidades o cambios de forma incremental (ej. "agrega un temporizador", "cambia a pestañas", "implementa un filtro").
3.  **Depuración Asistida:** Cuando surgían errores, se proporcionaba a la IA el contexto del problema y los mensajes de la consola. La IA era capaz de diagnosticar la causa y proponer la solución exacta.
4.  **Optimización y Refactorización:** Finalmente, se solicitó a la IA que refactorizara el código para mejorar su calidad, como la modularización del proyecto y la implementación de la etiqueta `<template>`.

### Técnicas de Ingeniería de Prompts

Para lograr resultados precisos y de alta calidad, se emplearon varias técnicas de "Prompt Engineering":

* **Definición de Persona:** Se estableció una persona para la IA: **"GemaFit Developer"**, un asistente experto en desarrollo frontend para fitness, asegurando un estilo de código y explicaciones consistentes.
* **Contexto Detallado y Tareas Claras:** Cada solicitud comenzaba con un contexto claro ("Estamos modularizando la aplicación...") seguido de una lista de tareas específicas.
* **Aprendizaje "Few-Shot":** Se proporcionaron ejemplos concretos para guiar a la IA, como la estructura exacta del JSON esperado.
* **Ciclo de Retroalimentación Correctiva:** Se utilizó un enfoque de "corrección sobre la marcha" con prompts como: *"El botón no tiene el color correcto, debe ser verde como el primario"*. Esta retroalimentación precisa permitió a la IA ajustar el resultado hasta alcanzar la perfección.

Este proyecto demuestra cómo la colaboración Humano-IA, a través de una comunicación estructurada, puede acelerar drásticamente el ciclo de desarrollo, desde la ideación hasta un producto final pulido y profesional.

---

## 👤 Autor

**Esteban Chavarría Fallas**

* **LinkedIn:** [linkedin.com/in/esteban-chavarria-fallas](https://www.linkedin.com/in/esteban-chavarria-fallas)
* **GitHub:** [@LightDragooon](https://github.com/LightDragooon)
