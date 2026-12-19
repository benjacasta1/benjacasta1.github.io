# benjacasta1.github.io

Portfolio de **Benjamín Castagno Cardone** con estilo de terminal Linux.

🔗 **https://benjacasta1.github.io**

- Cada sección es una carpeta: el prompt, el título de la ventana y la URL (`#/ruta`) muestran dónde estás.
- Comandos: `help`, `ls`, `cd`, `cat`, `tree`, `pwd`, `whoami`, `hacklab`, `writeups`, `proyectos`, `skills`, `certs`, `contacto`, `clear`.
- Accesos rápidos clickeables para quien no use la terminal.
- Links directos a secciones, por ejemplo: `https://benjacasta1.github.io/#/ciberseguridad/dockerlabs`

## Agregar una máquina o CTF nuevo

Los writeups están en la constante `WRITEUPS` de `script.js` (datos tomados de los README de
[benjacasta1-portfolio](https://github.com/benjacasta1/benjacasta1-portfolio)). Agregá un objeto con
`slug`, `group` (`dockerlabs` o `utn-frc-ctfs`), `level` (`muy-facil`, `facil`, ...), `path`, `title`, `dif`,
`sistema`, `fecha`, `acceso`, `objetivo`, `tech`, `tools` e `intro`, y aparece sola en su carpeta.

Hecho con HTML, CSS y JavaScript puro, sin dependencias.
