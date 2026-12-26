<div align="center">

# SIADU

**Sistema Integral de Automatización de Documentos Universitarios**


[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TipTap](https://img.shields.io/badge/TipTap-0D0D0D?style=for-the-badge&logo=tiptap&logoColor=white)](https://tiptap.dev/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Puppeteer](https://img.shields.io/badge/Puppeteer-40B5A4?style=for-the-badge&logo=puppeteer&logoColor=white)](https://pptr.dev/)

</div>

---

## Descripción

**SIADU** es la plataforma diseñada para centralizar la gestión de trámites y documentos oficiales de la **Facultad de Informática, Electrónica y Comunicación (FIEC)** de la **Universidad de Panamá**.

El núcleo del sistema es un **constructor visual de documentos controlado**: las autoridades y administradores diseñan cualquier plantilla institucional con la certeza de que el formato, la tipografía y los membretes serán exactamente los mismos al emitirse.

<p align="center">
  <img src="docs/img/editor.webp" alt="Constructor visual: el oficio con sus variables y el panel de campos del formulario" width="100%">
</p>

**[Ver demo en línea](https://siadu-fiec-demo.netlify.app)**

## ¿Cómo funciona?

### 1. El administrador diseña la plantilla

Redacta el oficio en el constructor (imagen de arriba) e inserta variables: datos del estudiante, fechas, motivos y el bloque de firmas. También define quién puede pedirlo y qué cargos lo aprueban.

### 2. El sistema genera el formulario

Las variables de la plantilla se convierten en el formulario web del solicitante, con sus validaciones, sin programar una pantalla por trámite. Los datos del perfil se completan solos.

<p align="center">
  <img src="docs/img/formulario.webp" alt="Formulario de Práctica Profesional generado a partir de la plantilla" width="85%">
</p>

### 3. Las autoridades revisan y firman

La solicitud pasa en orden por los cargos que corresponden (director, decano, secretaría). Cada aprobador ve el documento tal como quedará y lo aprueba o lo rechaza con un comentario.

<p align="center">
  <img src="docs/img/revision.webp" alt="Revisión de una solicitud: ruta de aprobación, documento con marca de agua y botones para aprobar o rechazar" width="85%">
</p>

### 4. El solicitante descarga el documento oficial

Al completarse el flujo, el oficio sale en **PDF**, generado en el momento con los datos de la solicitud y las firmas. Los PDF no se guardan: solo se conservan los datos de la solicitud.

<p align="center">
  <img src="docs/img/documento-aprobado.webp" alt="Solicitud aprobada con las firmas de los dos aprobadores y el botón para descargar el PDF" width="85%">
</p>

## Más pantallas

| Acceso | Panel del administrador |
|:------:|:-----------------------:|
| <img src="docs/img/login.webp" alt="Inicio de sesión con los accesos de la demo"> | <img src="docs/img/inicio-admin.webp" alt="Panel del administrador con el resumen de plantillas"> |

## Quiénes lo usan

| Rol | Qué hace |
|:----|:---------|
| **Solicitante** | Estudiantes y personal que piden un trámite desde el celular o el computador y descargan su documento aprobado. |
| **Aprobador** | Autoridades que revisan y firman las solicitudes de su escuela o departamento. |
| **Administrador** | Diseña las plantillas, define los flujos de aprobación y gestiona los catálogos. |

## Instalación

Requiere **Node.js 24 o superior**.

```bash
git clone https://github.com/Cristobal18p/SIADU.git
cd SIADU/client
npm install
npm run dev:demo
```

Abre la demo en tu equipo, con datos ficticios y sin base de datos.

Para usar el sistema completo con PostgreSQL y Supabase, sigue la [guía de instalación](docs/08-guia-desarrollo.md#9-instalación-y-configuración).

## Licencia

El código se distribuye bajo la licencia [MIT](LICENSE). Los logos de la Universidad de Panamá y de la FIEC pertenecen a la Universidad de Panamá y no están incluidos en esa licencia.

