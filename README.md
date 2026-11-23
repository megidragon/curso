# Curso de Física: de los fundamentos matemáticos a la física avanzada

Curso interactivo en HTML5 (7 fases, 30 módulos, 120 clases) con un servidor Node.js y una base de datos SQLite que guarda las cuentas de usuario, el progreso, cada intento de cuestionario y de examen, y sus resultados.

## Puesta en marcha

Requisito: **Node.js 22.13 o posterior** (se usa el módulo nativo `node:sqlite`; no hay dependencias que instalar).

```bash
npm start
```

Abre <http://127.0.0.1:3000>. La base de datos se crea sola en `datos/curso.db`.

- La **primera cuenta** que se registre será la de **administrador** (puede ver el progreso y los intentos de todos en *Administración*).
- Variables de entorno: `PORT` (puerto, 3000 por defecto), `HOST` (`0.0.0.0` para abrirlo a la red local), `CURSO_BD` (ruta de la base de datos), `CURSO_REGISTRO=cerrado` (solo permite crear la primera cuenta).
- `npm run dev` reinicia el servidor al cambiar el código.

También se puede abrir `public/index.html` directamente con el navegador, sin servidor: el curso funciona igual, pero el progreso se guarda solo en ese navegador. Al crear una cuenta en el servidor se puede importar ese progreso.

## Qué guarda la base de datos

| Tabla | Contenido |
|---|---|
| `usuarios` | cuentas (contraseñas con hash scrypt y sal), rol, último acceso, última clase visitada |
| `sesiones` | sesiones activas (solo el hash del token; cookie HttpOnly, 30 días) |
| `progreso` | por usuario y clase: visitas, secciones leídas, tiempo de estudio, mejor nota y nº de intentos del cuestionario, aprobado |
| `intentos` | cada cuestionario o examen entregado: clave, aciertos, total, nota, duración, fecha y detalle por pregunta (enunciado, respuesta dada, respuesta correcta) |

Páginas relacionadas: *Mi progreso* (`progreso.html`: resumen, gráfica de evolución, historial con el detalle de cada intento, exportación a CSV), *Cuenta* (`cuenta.html`) y *Administración* (`admin.html`).

## Estructura

```
public/            sitio web (lo único que sirve el servidor)
  index.html, examen.html, herramientas.html, progreso.html, cuenta.html, admin.html
  faseN/X-Y-Z.html     una página por clase
  assets/css, assets/js (núcleo, gráficos, cálculo numérico, evaluaciones), assets/quiz (bancos de preguntas)
servidor/          servidor HTTP, API JSON y base de datos (index.mjs, api.mjs, db.mjs, auth.mjs) + pruebas
datos/             base de datos SQLite (se crea al arrancar)
_dev/              guía de autor y pruebas automáticas de las páginas
temario_integral_de_f_sica_avanzada.md   temario (versión 2)
PLAN_DEL_CURSO.md                        plan de trabajo y estado
```

## Pruebas

```bash
npm test                                            # API y servidor (node:test)
node _dev/test/probar.mjs --interactuar             # todas las páginas en Chrome sin interfaz
node _dev/test/probar.mjs --interactuar --servidor  # igual, a través del servidor con una BD temporal
```

## Producción (cursos.morkuler.cloud)

La web es una plataforma con varios cursos (ver `_dev/cursos/README.md`). El antiguo `fisica.morkuler.cloud` redirige a `https://cursos.morkuler.cloud`.

- Servidor `root@2.25.0.205`, compartido con albion-gambling pero aislado: usuario `fisica`, carpeta `/opt/curso-fisica`, servicio systemd `curso-fisica` (puerto 3100, solo 127.0.0.1), sitio nginx `curso-fisica` y certificado Let's Encrypt propio (renovación automática con el temporizador `certbot-renew` del servidor).
- La base de datos vive en `/opt/curso-fisica/datos/curso.db` y no se toca al desplegar.
- **Desplegar el último commit:** `bash _dev/despliegue/desplegar.sh`
- **Preparar o reparar el servidor** (idempotente): `ssh root@2.25.0.205 'bash -s' < _dev/despliegue/servidor.sh`
