# NutriSmart AI

**Planificador de menús con recomendaciones explicables** · React · TypeScript · SVG

¿Cómo cambia la elección de un plato cuando importa más el tiempo que la proteína? Esta demostración ordena diez recetas ficticias, compara alternativas y actualiza los totales y la compra al cambiar un plato. Funciona sin cuenta, claves ni conexión una vez compilada.

![Panel de NutriSmart con menú de ejemplo y prioridades](preview.png)

## Prueba de un minuto

1. Abre [NutriSmart.html](demo/NutriSmart.html) en un navegador tras descargar el archivo. GitHub muestra su código fuente si lo abres directamente en el repositorio.
2. En **Comida**, cambia de **Equilibrado** a **Más proteína**. La sugerencia cambia del bowl mediterráneo al arroz con salmón. El menú aún no ha cambiado.
3. Pulsa **Comparar platos** y elige el salmón. El total simulado pasa de 1558 a 1581 kcal. En **Compra**, el arroz aparece una sola vez aunque esté en dos platos.
4. Activa **Sugerencias vegetales** y selecciona **Poco tiempo**. El cuscús al limón encabeza las alternativas. Pulsa **Reiniciar** para recuperar el ejemplo inicial.

## Cómo funciona

El [motor local](src/model.ts) filtra por comida y preferencia vegetal. Ordena los platos con una suma ponderada de tres atributos. Los puntos representan afinidad con la prioridad elegida. No son probabilidades ni valoraciones médicas.

| Prioridad | Cercanía a la referencia de energía | Proteína | Rapidez |
|---|---:|---:|---:|
| Equilibrado | 80 % | 5 % | 15 % |
| Más proteína | 10 % | 85 % | 5 % |
| Poco tiempo | 10 % | 5 % | 85 % |

Para el catálogo de ejemplo, la rapidez es 1 menos los minutos divididos entre 30 y la proteína se divide entre 50. La cercanía es 1 menos el error absoluto relativo, con mínimo cero. Las referencias ficticias son 440, 600 y 500 kcal por comida. El anillo diario usa otra referencia ilustrativa de 2000 kcal. No se optimiza el menú completo.

El [panel](src/App.tsx) deriva las cantidades y la lista de ingredientes de la selección actual. Las [ilustraciones](src/Plate.tsx) son SVG decorativos generados por componentes. No representan ingredientes exactos.

## Alcance y privacidad

Versión de portfolio adaptada del prototipo NutriSmart AI. Conserva el flujo de planificación y sustituye los servicios generativos por reglas deterministas. No hay un modelo entrenado, integración activa con Gemini ni reconocimiento de imágenes en esta edición.

Los datos son sintéticos. No se solicitan datos personales, fotografías, permisos de cámara, cuentas ni información de salud. La selección se mantiene en memoria. El HTML incorpora estilos y scripts locales y bloquea conexiones de la aplicación mediante CSP. Los ejemplos no son recomendaciones dietéticas ni sirven para gestionar alergias.

## Desarrollo y pruebas

Con Node.js 24 o posterior y npm, desde la raíz del proyecto:

```sh
npm ci
npm test
npm run build
```

La instalación descarga las dependencias fijadas en el archivo de bloqueo. La compilación comprueba los tipos y produce un único archivo en `dist/NutriSmart.html`. La copia en `demo/` permite probar la interfaz sin instalar herramientas. Los [tests](tests.mjs) cubren las 18 combinaciones de filtros, el orden, la suma de nutrientes y la eliminación de duplicados.

[Licencias de las dependencias distribuidas](THIRD_PARTY_NOTICES.txt)

