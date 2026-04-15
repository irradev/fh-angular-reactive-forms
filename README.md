# ReactiveFormsApp

ReactiveFormsApp es una aplicación web desarrollada en Angular cuyo objetivo principal es practicar y demostrar el uso extensivo de Reactive Forms. El proyecto abarca la configuración de formularios reactivos, validaciones síncronas y asíncronas, y el manejo dinámico de controles. El proyecto fue construido aplicando un diseño modular y estructurado.

Más allá de la funcionalidad de la aplicación en sí, este proyecto sirve como práctica sólida para la construcción de formularios escalables, la gestión del estado de los inputs, la creación de validadores personalizados y el control dinámico de mensajes de error.

## 🧠 Arquitectura
La aplicación sigue una estructura clara, enfocándose en la separación de responsabilidades en el manejo de formularios:

- **Pages / Layouts**: Vistas principales donde se implementan los diferentes tipos de formularios (básicos, dinámicos, selectores anidados).
- **Validators / Services**: Implementaciones concretas de Custom Validators síncronos y asíncronos para lógicas específicas de negocio de validación de datos.
- **Components**: Componentes reutilizables y menús de navegación compartidos estructurando el layout general.
- **Interfaces**: Tipado estricto para las estructuras de datos manejadas y enviadas a través de los formularios.

Esta organización permite un código mantenible, en donde la lógica de la validación está fuertemente centralizada y reutilizable.

## 🔄 Formularios Reactivos y Validaciones
El núcleo de la aplicación se enfoca en gestionar y validar la captura de datos apoyándose en el ecosistema reactivo de Angular:

- **Formularios Básicos y Dinámicos**: Construcción de estructuras con `FormBuilder`, empleando `FormControl`, `FormGroup` y el uso avanzado de `FormArray` para formularios que crecen bajo demanda.
- **Validaciones Integradas**: Uso de validadores nativos de Angular como patrones regulares (`pattern`), tamaños (`minLength`) o campos obligatorios.
- **Custom Validators Síncronos**: Creación de funciones de validación centralizadas para asegurar consistencia directa en la UI (ej. coincidencia correcta de contraseñas, validación individual de campos custom).
- **Custom Validators Asíncronos**: Implementación de rutinas de validación simulando peticiones HTTP (AsyncValidators), reaccionando a la escritura del usuario en tiempo real sin bloquear el uso de la interfaz.

## ✨ UI y experiencia visual
La interfaz utiliza modernas herramientas de estilización:

- **Tailwind CSS (v4)** como motor principal para layouts y diseño utilitario responsivo, reduciendo el código de estilos y manteniendo el impacto visual agradable e intuitivo de los formularios.

## 🛠️ Tecnologías utilizadas
- Angular (v21+) y Standalone Components
- Angular Reactive Forms
- Tailwind CSS (v4)

## 🚀 Instalación y ejecución
Clona el repositorio:

```bash
git clone https://github.com/irradev/fh-angular-reactive-forms.git
```

Instala las dependencias:

```bash
npm install
```

Ejecuta el servidor de desarrollo:

```bash
npm run start
# o alternativamente:
ng serve
```

Abre tu navegador en `http://localhost:4200/`.

## 📝 Notas finales
Este proyecto está enfocado principalmente en aprender y dominar la creación, validación dinámica de la salida de datos y control de formularios reactivos en Angular. Contiene ejercicios que emulan lógicas de control de interfaz en la vida real.
