# FEEDBACK-WEB

Aplicación Web para el control del sistema ¨Feedback¨ de la Universidad Privada Domingo Savio - Sede Tarija.

# Preparación para el desarrollo.

`bun install`

`bun dev`

# Cálculo de Satisfacción

El cálculo de indicie de satisfacción se realiza en: `src\modules\ratings\lib\level-weights.ts`

## Fórmula

Niveles obtenidos de la base de datos -> `lvls`

Número de niveles a tomar en cuenta -> `nlvls`

Calcular paso basado en número real de niveles

`step = 100/(nlv -1)`

Generar pesos proporcionales para cada nivel

Dados 3 niveles (step 50%):
`0 x 50 = 0%`
`1 x 50 = 50%`
`2 x 50 = 100%`

Dados 5 niveles (step 25%):
`0 x 25 = 0%`
`1 x 25 = 25%`
`2 x 25 = 50%`
`3 x 25 = 75%`
`4 x 25 = 100%`

# Firebase

El repositorio incluye también dentro de si un proyecto de firebase functions, cuya raíz es la carpeta `/server/functions`

Las funciones a construirse son definidas en `/server/functions/src/modules/*.ts`

#### Instalar dependencias

`bun install`

#### Construir funciones

`bun run build`

#### Desplegar a la consola de Firebase

`bun run deploy`
