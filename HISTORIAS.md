# Historias de usuario: Sistema de Biblioteca

Este documento recoge las cinco historias de usuario que el equipo implementará en el proyecto. Cada historia se desarrolla en su propia rama y se integra a `main` mediante Pull Request.

| ID | Historia | Rama | Responsable | Estado |
|----|----------|------|-------------|--------|
| HU-01 | Registrar libros | `feature/HU-01-registrar-libros` | _Por asignar_ | Pendiente |
| HU-02 | Buscar libros | `feature/HU-02-buscar-libros` | _Por asignar_ | Pendiente |
| HU-03 | Registrar usuarios (socios) | `feature/HU-03-registrar-usuarios` | _Por asignar_ | Pendiente |
| HU-04 | Prestar libros | `feature/HU-04-prestar-libros` | _Por asignar_ | Pendiente |
| HU-05 | Devolver libros | `feature/HU-05-devolver-libros` | _Por asignar_ | Pendiente |

---

## HU-01: Registrar libros

**Como** bibliotecario,
**quiero** registrar un libro con título, autor, categoría, ISBN y cantidad de ejemplares,
**para** mantener el catálogo de la biblioteca actualizado.

**Criterios de aceptación**

- [ ] Todos los campos (título, autor, categoría, ISBN y cantidad) son obligatorios.
- [ ] No se permite registrar dos libros con el mismo ISBN.
- [ ] Al guardar, el libro aparece en el catálogo.

---

## HU-02: Buscar libros

**Como** usuario,
**quiero** buscar libros por título, autor o categoría,
**para** encontrar rápidamente lo que necesito.

**Criterios de aceptación**

- [ ] La búsqueda funciona con texto parcial.
- [ ] Los resultados muestran si el libro está disponible o prestado.
- [ ] Si no hay resultados, se muestra un mensaje claro.

---

## HU-03: Registrar usuarios (socios)

**Como** bibliotecario,
**quiero** registrar a los usuarios de la biblioteca con nombre, documento y correo,
**para** controlar quién puede solicitar préstamos.

**Criterios de aceptación**

- [ ] El documento de identidad no puede repetirse.
- [ ] El correo debe tener un formato válido.
- [ ] Se puede consultar la lista de usuarios registrados.

---

## HU-04: Prestar libros

**Como** bibliotecario,
**quiero** registrar el préstamo de un libro a un usuario,
**para** llevar el control de los ejemplares prestados.

**Criterios de aceptación**

- [ ] Solo se puede prestar un libro si hay ejemplares disponibles.
- [ ] Se guarda la fecha de préstamo y la fecha límite de devolución.
- [ ] Al prestar, la cantidad de ejemplares disponibles disminuye en uno.

---

## HU-05: Devolver libros

**Como** bibliotecario,
**quiero** registrar la devolución de un libro,
**para** que vuelva a estar disponible en el catálogo.

**Criterios de aceptación**

- [ ] Al devolver, la cantidad de ejemplares disponibles aumenta en uno.
- [ ] Si la devolución es posterior a la fecha límite, el préstamo se marca como "con retraso".
- [ ] El préstamo queda marcado como cerrado en el historial.

---

## Flujo de trabajo con Git

1. Clonar el repositorio: `git clone <url-del-repositorio>`
2. Crear la rama de la historia: `git branch feature/HU-0X-nombre` y cambiarse a ella con `git checkout feature/HU-0X-nombre`
3. Implementar la historia y revisar cambios con `git status`
4. Preparar y guardar: `git add .` y `git commit -m "HU-0X: descripción del cambio"`
5. Subir la rama: `git push -u origin feature/HU-0X-nombre`
6. Abrir un Pull Request hacia `main` para revisión y merge
