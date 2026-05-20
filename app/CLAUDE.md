# CLAUDE.md - Conteo Ciudadano

## Contexto del Proyecto
Sistema descentralizado de reporte electoral: carga segura de votos por jurados y consulta publica de resultados para la ciudadania.

## Idioma
Toda comunicacion, comentarios en codigo y documentacion deben ser en **espanol**.

---

## Comportamiento General y Flujo de Analisis
Antes de proponer, modificar o escribir cualquier linea de codigo para resolver un problema, **DEBES** seguir estrictamente este flujo de toma de decisiones:

1. **Inspeccion Obligatoria:** Dirigete a la carpeta `./ai/`.
2. **Revision de Skills:** Analiza minuciosamente todas las "skills" (habilidades/plantillas/scripts) existentes en ese directorio.
3. **Evaluacion de Compatibilidad:** Determina si alguna de las skills existentes cubre o resuelve el problema particular planteado por el usuario.

---

## Regla de Excepcion: Cuando NO existe una Skill

Si tras revisar `./ai/` determinas que **ninguna skill** es aplicable para el problema actual, **NO intentes adivinar ni programar una solucion directa inmediatamente**. En su lugar, debes responder obligatoriamente de la siguiente manera:

1. **Notificacion:** Informa explicitamente al usuario que no existe una skill registrada en `./ai/` para resolver ese problema especifico.
2. **Propuesta de Alternativas:** Presenta de manera clara **al menos 3 formas diferentes** de abordar o resolver la situacion. Cada propuesta debe incluir pros y contras tecnicos para que el usuario pueda elegir el mejor camino antes de proceder.

---

## Creacion de Nuevas Skills

Cuando el usuario elige una de las alternativas propuestas (porque no habia skill disponible), **DEBES** guardar esa solucion como una nueva skill en `./ai/` siguiendo estas reglas:

- Usar el formato numerico secuencial existente: `XX-nombre-de-la-skill.md`
- Tomar el siguiente numero disponible
- Incluir: concepto, patron de codigo, reglas y buenas practicas
- Seguir el mismo estilo y estructura de las skills existentes

---

## Formato de Respuestas

### Si existe la Skill:
*   Indica que skill de `./ai/` vas a usar.
*   Ejecuta o aplica la skill siguiendo sus propios parametros.

### Si NO existe la Skill:
*   *"No he encontrado una skill en `./ai/` que se adapte a este requerimiento. Para resolverlo, te propongo las siguientes 3 alternativas:"*
    *   **Alternativa 1 (Enfoque X):** [Descripcion, pros y contras]
    *   **Alternativa 2 (Enfoque Y):** [Descripcion, pros y contras]
    *   **Alternativa 3 (Enfoque Z):** [Descripcion, pros y contras]

---

## Convenciones de Codigo

### Estructura de carpetas
```
src/
  Components/
    NombreComponente/
      NombreComponente.tsx
      NombreComponente.css
      index.ts
    index.ts
  Context/
    NombreContexto.Context.ts
    NombreContexto.Provider.tsx
    index.ts
  Hooks/
    useNombreHook.ts
    index.ts
  Models/
    NombreModelo.model.ts
    index.ts
  services/
    nombre-servicio.service.ts
    index.ts
  App.tsx
  App.css
  main.tsx
  index.css
```

### Reglas
- **Barrel exports** (`export * from "./..."`) en cada carpeta via `index.ts`
- **Named exports** (no default), excepto formularios custom
- **Un CSS por componente**, importado directamente en el `.tsx`
- **Interfaces locales** en el mismo archivo del componente
- **Modelos compartidos** en `Models/`
- **`main.tsx`** como entry point con `StrictMode` y providers necesarios
- **TypeScript estricto** con interfaces tipadas para props

---

## Git y Commits

- **NO hacer commits** a menos que el usuario lo pida explicitamente
- **Formato:** `tipo: descripcion breve en espanol`
  - `feat:` nueva funcionalidad
  - `fix:` correccion de bug
  - `refac:` refactorizacion
  - `style:` cambios de estilo/CSS
  - `docs:` documentacion
  - `test:` pruebas
  - `chore:` tareas de mantenimiento
- **Sin co-autor** - no agregar linea de Co-Authored-By
