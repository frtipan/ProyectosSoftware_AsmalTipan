# Estimación de software: Puntos de Función y COCOMO II

**Proyecto:** Plataforma de Gemelo Digital para Respuesta ante Desastres en el
Campus de la ESPE  
**Fecha:** 2026-11-30  
**Estado:** estimación preliminar de orden de magnitud (ROM); validar con usuarios,
arquitectura y equipo antes de usarla como presupuesto o compromiso contractual.

## 1. Resumen ejecutivo

La estimación cubre la **plataforma completa descrita en los requisitos**, no solo
el visor 3D que existe en la primera iteración. El conteo funcional preliminar produce **184 Puntos de Función sin ajustar
(PFSA)** y **196,88 Puntos de Función ajustados (PFA)**, redondeados a 197. Para
COCOMO II se adopta provisionalmente una conversión de 50 líneas fuente por Punto
de Función, es decir, **9,844 KSLOC**.

| Indicador | Estimación |
|---|---:|
| Puntos de Función sin ajustar | 184 PFSA |
| Factor de ajuste | 1,07 |
| Puntos de Función ajustados | 196,88 ≈ **197 PFA** |
| Tamaño para COCOMO II | **9,844 KSLOC** |
| Esfuerzo COCOMO II base | **40,03 persona-mes** |
| Calendario COCOMO II base | **12,24 meses** |
| Personal promedio implícito | **3,27 personas** |
| Productividad implícita | **0,246 KSLOC/persona-mes** |
| Esfuerzo con reserva de planificación del 15% | **46,03 persona-mes** |

El 15% es una reserva provisional de planificación, no un factor de costo
derivado de mediciones del equipo. No debe confundirse con el EAF obtenido al
calificar los multiplicadores de esfuerzo de COCOMO II.

## 2. Alcance y fuentes

El límite de la aplicación comprende el visor/campus y GIS, fuentes y telemetría,
simulaciones, rutas, alertas, decisiones, reportes, seguridad, persistencia y
auditoría. El alcance se deriva de la especificación, el modelo de datos y los
contratos disponibles:

- [Especificación funcional y no funcional](../specs/004-gemelo-digital-plataforma/spec.md)
- [Modelo de datos](../specs/004-gemelo-digital-plataforma/data-model.md)
- [Contrato REST y WebSocket](../specs/004-gemelo-digital-plataforma/contracts/api-openapi.md)
- [Contrato MQTT](../specs/004-gemelo-digital-plataforma/contracts/mqtt-telemetry.md)
- [Plan técnico y arquitectura](../specs/004-gemelo-digital-plataforma/plan.md)
- [Auditoría de cobertura de la Iteración 1](../specs/004-gemelo-digital-plataforma/auditoria-cobertura-iteracion-1.md)

La auditoría de la Iteración 1 reporta un visor demostrativo parcial y deja
pendientes backend, GIS persistido, telemetría, simulaciones, rutas y otras
funciones. Por ello, los 197 PFA representan el **producto previsto al completar
el alcance funcional**, no el tamaño implementado actualmente ni el esfuerzo
restante desde hoy. No se estimó el esfuerzo ya incurrido porque no hay un
registro verificable de horas/persona-mes.

## 3. Estimación por Puntos de Función

### 3.1 Convención

Se sigue la secuencia del blueprint de la unidad: delimitar la aplicación,
identificar archivos lógicos, contar transacciones, calcular PFSA y aplicar el
factor de ajuste. Se aplica el conteo tradicional de tipos de función IFPUG:

- **ILF:** archivo lógico interno mantenido por la aplicación.
- **EIF:** archivo lógico externo consultado, pero mantenido fuera del límite.
- **EI:** entrada externa que mantiene datos o inicia un proceso.
- **EO:** salida externa con cálculo, transformación o datos derivados.
- **EQ:** consulta externa de recuperación sin cálculo derivado significativo.

Pesos estándar usados para complejidad baja / media / alta:

| Tipo | Baja | Media | Alta |
|---|---:|---:|---:|
| ILF | 7 | 10 | 15 |
| EIF | 5 | 7 | 10 |
| EI | 3 | 4 | 6 |
| EO | 4 | 5 | 7 |
| EQ | 3 | 4 | 6 |

Las matrices siguientes determinan la complejidad usada en el inventario.

**ILF/EIF:**

| RET \ DET | 1–19 | 20–50 | >50 |
|---|---|---|---|
| 1 RET | Baja | Baja | Media |
| 2–5 RET | Baja | Media | Alta |
| 6+ RET | Media | Alta | Alta |

**EI:**

| FTR \ DET | 1–4 | 5–15 | >15 |
|---|---|---|---|
| 0–1 FTR | Baja | Baja | Media |
| 2 FTR | Baja | Media | Alta |
| 3+ FTR | Media | Alta | Alta |

**EO/EQ:**

| FTR \ DET | 1–5 | 6–19 | >19 |
|---|---|---|---|
| 0–1 FTR | Baja | Baja | Media |
| 2–3 FTR | Baja | Media | Alta |
| 4+ FTR | Media | Alta | Alta |

La especificación no contiene pantallas finales ni un catálogo completo de
campos por transacción. Los DET/FTR siguientes se estiman a partir del modelo de
datos y los contratos; deben confirmarse con usuarios y diseño de interfaces.
Se aplica la matriz de complejidad por DET/RET y DET/FTR, en lugar de asignar una
complejidad media uniforme.

### 3.2 Conteo de funciones

#### Archivos lógicos: ILF y EIF

Se considera un RET por grupo lógico porque el modelo no especifica subgrupos de
registro reconocibles para el usuario. Cada atributo documentado se cuenta como
un DET; geometrías, propiedades JSON y colecciones se cuentan provisionalmente
como un DET cada una, ya que sus subcampos no están definidos. Cada fila tiene de
7 a 13 DET; con 1 RET corresponde complejidad baja (7 PF por ILF).

| Grupo lógico interno (ILF) | DET estimados | RET | Complejidad | PF |
|---|---:|---:|---|---:|
| CampusElement | 7 | 1 | Baja | 7 |
| GeospatialLayer | 8 | 1 | Baja | 7 |
| SensorSource | 9 | 1 | Baja | 7 |
| TelemetryMessage | 12 | 1 | Baja | 7 |
| DisasterScenario | 9 | 1 | Baja | 7 |
| Impact | 8 | 1 | Baja | 7 |
| RouteSegment | 10 | 1 | Baja | 7 |
| EvacuationRoute | 13 | 1 | Baja | 7 |
| Alert | 10 | 1 | Baja | 7 |
| OperationalDecision | 7 | 1 | Baja | 7 |
| OperationalReport | 9 | 1 | Baja | 7 |
| AuditEvent | 9 | 1 | Baja | 7 |
| **Subtotal ILF** |  |  |  | **84** |

No se identifica un EIF separado en los artefactos actuales: PostGIS es la
persistencia prevista del sistema y GeoServer publica capas sobre esos datos.
Contar un EIF requiere confirmar que exista un grupo lógico mantenido por otro
sistema, que la plataforma solo lea y que el usuario lo reconozca como tal.
**Subtotal EIF: 0 PF.**

#### Transacciones: EI, EO y EQ

DET es el número estimado de campos de usuario reconocibles que cruzan la
frontera; FTR es el número de ILF/EIF leídos o actualizados por la transacción.
En consultas se usa la mayor complejidad entre entrada y salida. Las operaciones
asíncronas se cuentan por resultado de negocio visible, no por cada paso interno
del worker.

**Entradas externas (EI)** — pesos: baja 3, media 4, alta 6.

| EI | DET | FTR | Complejidad | PF |
|---|---:|---:|---|---:|
| Registrar/configurar fuente de telemetría | 8 | 1 | Baja | 3 |
| Recibir y validar medición MQTT | 9 | 3 | Alta | 6 |
| Recibir estado de dispositivo | 4 | 2 | Baja | 3 |
| Crear escenario de simulación | 5 | 2 | Media | 4 |
| Solicitar cálculo de ruta | 9 | 4 | Alta | 6 |
| Actualizar estado de alerta | 5 | 2 | Media | 4 |
| Registrar decisión operativa | 6 | 3 | Alta | 6 |
| Solicitar generación de reporte | 8 | 6 | Alta | 6 |
| **Subtotal EI** |  |  |  | **38** |

El alta/configuración de fuentes está implícita en el caso de prueba de
telemetría y en la entidad SensorSource, aunque aún no aparece como endpoint REST
en el contrato; se debe confirmar o excluir en el conteo final.

**Salidas externas (EO)** — pesos: baja 4, media 5, alta 7.

| EO | DET | FTR | Complejidad | PF |
|---|---:|---:|---|---:|
| Resultado e impactos espaciales de simulación | 12 | 2 | Media | 5 |
| Ruta calculada con segmentos, seguridad y advertencias | 12 | 4 | Alta | 7 |
| Resumen operativo integrado | 12 | 6 | Alta | 7 |
| Reporte agregado de emergencia o simulacro | 24 | 6 | Alta | 7 |
| Alerta/evento derivado enviado al cliente | 8 | 3 | Media | 5 |
| **Subtotal EO** |  |  |  | **31** |

**Consultas externas (EQ)** — pesos: baja 3, media 4, alta 6.

| EQ | DET | FTR | Complejidad | PF |
|---|---:|---:|---|---:|
| Consultar elementos del campus | 7 | 1 | Baja | 3 |
| Consultar capas y leyendas | 8 | 1 | Baja | 3 |
| Consultar fuentes y última medición válida | 12 | 2 | Media | 4 |
| Consultar histórico de telemetría | 10 | 2 | Media | 4 |
| Consultar estado/resultado de escenario | 8 | 2 | Media | 4 |
| Consultar ruta, estado y advertencias | 10 | 2 | Media | 4 |
| Consultar alertas activas o históricas | 8 | 1 | Baja | 3 |
| Consultar reporte generado con sus referencias | 24 | 6 | Alta | 6 |
| **Subtotal EQ** |  |  |  | **31** |

Las operaciones de creación del reporte y consulta de su resultado se cuentan
por separado: una inicia la generación y la otra recupera el reporte terminado.

#### Resumen de Puntos de Función sin ajustar

| Tipo de función | Cantidad | PF subtotal |
|---|---:|---:|
| EI | 8 | 38 |
| EO | 5 | 31 |
| EQ | 8 | 31 |
| ILF | 12 | 84 |
| EIF | 0 | 0 |
| **Total PFSA** | **21 transacciones + 12 ILF** | **184** |

### 3.3 Factor de ajuste (VAF)

Como cálculo inicial se califican las 14 características generales del sistema
en una escala de influencia de 0 a 5. Las puntuaciones reflejan los requisitos
documentados, pero deben revisarse con el equipo.

| Característica | Influencia |
|---|---:|
| Comunicaciones de datos | 4 |
| Procesamiento distribuido | 3 |
| Rendimiento | 4 |
| Configuración de uso intensivo | 2 |
| Tasa de transacciones | 2 |
| Entrada de datos en línea | 3 |
| Eficiencia para usuario final | 4 |
| Actualización en línea | 4 |
| Procesamiento complejo | 5 |
| Reusabilidad | 3 |
| Facilidad de instalación | 2 |
| Facilidad de operación | 3 |
| Instalaciones múltiples | 0 |
| Facilidad de cambio | 3 |
| **Grado total de influencia (TDI)** | **42** |

Fórmulas:

```text
VAF = 0,65 + (0,01 × TDI) = 0,65 + 0,42 = 1,07
PFA = PFSA × VAF = 184 × 1,07 = 196,88 ≈ 197 PFA
```

La calificación de “instalaciones múltiples” igual a cero parte del alcance de
una primera versión para un campus; si se confirma operación en varios campus,
se debe actualizar el factor.

## 4. Conversión a tamaño para COCOMO II

COCOMO II estima esfuerzo usando tamaño en KSLOC. El proyecto combina TypeScript
y Python, pero las fuentes no brindan una tasa observada de líneas por Punto de
Función. Se adopta **50 SLOC/PFA como supuesto de conversión**, no como una tasa
universal del lenguaje:

```text
196,88 PFA × 50 SLOC/PFA = 9.844 SLOC = 9,844 KSLOC
```

El tamaño pretende representar código propio de producción. Excluye bibliotecas
de terceros (incluido Cesium distribuido), archivos generados, datos del campus,
comentarios/líneas en blanco e infraestructura declarativa. Confirmar el
criterio de inclusión de pruebas antes de medir SLOC reales y recalibrar la
conversión con productividad histórica del equipo.

## 5. COCOMO II Post-Architecture

### 5.1 Parámetros usados

Se usa **Post Architecture**, tal como aparece en la imagen de USC‑COCOMO II.
Para la estimación base se aplican las ecuaciones:

```text
PM nominal = 2,94 × KSLOC^E
E = 0,91 + 0,01 × Σ(SF)
PM estimado = PM nominal × EAF
TDEV = 3,67 × PM estimado^(0,28 + 0,2 × (E - 0,91))
Personal promedio = PM estimado / TDEV
```

Calificaciones provisionales de los factores de escala de Post-Architecture:

| Factor de escala | Nivel asumido | Valor | Fundamento resumido |
|---|---|---:|---|
| PREC — Precedentedness | Bajo | 4,96 | Plataforma integrada nueva; el prototipo 3D no cubre el sistema completo. |
| FLEX — Development flexibility | Nominal | 3,04 | El alcance está especificado, sujeto a decisiones técnicas y de modelos. |
| RESL — Architecture/risk resolution | Bajo | 5,65 | Riesgos GIS, IoT y modelos aún requieren validación e integración. |
| TEAM — Team cohesion | Nominal | 3,29 | No hay evidencia suficiente para calificar la cohesión real del equipo. |
| PMAT — Process maturity | Bajo | 6,24 | La auditoría muestra una entrega temprana y actividades de calidad pendientes. |
| **Suma** |  | **23,18** |  |

Esto produce `E = 1,1418`. Para el **caso base** se dejan los multiplicadores de
esfuerzo (EM) en nivel nominal mientras no existan datos del equipo, herramientas,
fiabilidad y restricciones operativas; por ello `EAF = 1,00`. Este valor no
significa que todos los riesgos sean nominales: significa que faltan datos para
asignarles una calificación reproducible.

### 5.2 Resultado base y reserva

| Escenario | Tamaño | EAF | Esfuerzo | Calendario | Personal promedio |
|---|---:|---:|---:|---:|---:|
| Optimista por tamaño (-20%) | 7,875 KSLOC | 1,00 | 31,02 PM | 11,26 meses | 2,76 |
| Más probable (base) | 9,844 KSLOC | 1,00 | **40,03 PM** | **12,24 meses** | **3,27** |
| Pesimista por tamaño (+30%) | 12,797 KSLOC | 1,00 | 54,01 PM | 13,49 meses | 4,00 |
| Base más reserva de esfuerzo del 15% | 9,844 KSLOC | equivalente a 1,15 | **46,03 PM** | **12,81 meses** | **3,59** |

Los casos optimista y pesimista son sensibilidad al tamaño, manteniendo iguales
los factores de escala y el EAF; no son intervalos estadísticos ni reemplazan una
evaluación de riesgos. La reserva se muestra aparte para no disfrazarla de un
multiplicador de costo calibrado.

La duración es la salida estadística de COCOMO, no un cronograma de iteraciones:
no representa dependencias del plan, entregas institucionales, adquisición de
sensores, validación de expertos ni tiempos de aprobación.

## 6. Cómo ingresar la estimación en USC‑COCOMO II de la imagen

1. Cree un proyecto nuevo y escriba `Gemelo Digital ESPE - Sistema completo` en
   **Project Name**.
2. Seleccione **Post Architecture** en **Development Model**.
3. En **Scale Factor**, configure los niveles indicados en la tabla anterior
   (PREC bajo, FLEX nominal, RESL bajo, TEAM nominal y PMAT bajo). Verifique que
   la suma y el exponente sean aproximadamente `23,18` y `1,1418`.
4. En **Parameters**, deje los multiplicadores de esfuerzo en **Nominal** para
   reproducir el caso base hasta tener información real. Confirme que el EAF sea
   `1,00`. No invente una calificación para lograr que el resultado coincida con
   la reserva del 15%.
5. Agregue **una fila** a la cuadrícula:

   | Campo en la pantalla | Valor de entrada |
   |---|---|
   | Module Name | `Plataforma Gemelo Digital ESPE` |
   | Module Size | `9.844` **KSLOC** |
   | Labor Rate ($/month) | Costo mensual cargado real por persona; usar una tarifa aprobada |
   | EAF | `1.00` para el caso base, si el campo es editable; si se calcula, revisar los EM |

6. La herramienta debe mostrar valores cercanos a **40,03 PM nominales**,
   **40,03 PM estimados**, **12,24 meses**, **3,27 personas promedio** y
   **0,246 KSLOC/persona-mes** de productividad. Diferencias pequeñas pueden
   deberse a redondeo o versión del modelo.
7. El costo de mano de obra es `PM estimados × Labor Rate`. Por ejemplo, con una
   tarifa **solo ilustrativa** de USD 2.000/persona-mes:
   - Caso base: `40,0268 × 2.000 ≈ USD 80.054`.
   - Con reserva de planificación del 15%: `46,0308 × 2.000 ≈ USD 92.062`.
8. No se dispone de una base para **INST COST** (instalación/infraestructura).
   Déjelo en cero o vacío solo si la herramienta lo permite y documente fuera
   del cálculo los costos de nube/servidores, GIS, broker, sensores, licencias,
   capacitación y despliegue. No los mezcle con el costo laboral.
9. Si se desea reflejar la reserva como escenario COCOMO, duplique el caso en
   una estimación separada y use EAF `1,15` únicamente como sensibilidad
   provisional. En el modelo final, reemplace ese valor por las calificaciones
   justificadas de cada multiplicador de esfuerzo.
10. Para comparar con los renglones **Optimistic / Most Likely / Pessimistic**
    del panel inferior, use como escenarios de tamaño `7,875 / 9,844 / 12,797
    KSLOC`, respectivamente, manteniendo EAF `1,00`. Los esfuerzos y calendarios
    esperados son los de la tabla de escenarios; si la versión del programa no
    permite ingresar tamaños por escenario, registre esos resultados como
    comparación externa y no fuerce valores en campos de salida calculados.

La herramienta muestra una cuadrícula por módulo. Es posible dividir los
9,844 KSLOC en filas de componentes, pero COCOMO aplica una potencia al tamaño
de cada fila; por eso **la suma de módulos no necesariamente coincide con una
única fila del proyecto completo**. Para reproducir las cifras de este informe,
use la fila única. Use filas separadas solo cuando el equipo haya decidido
estimar componentes independientemente y acepte esa diferencia de modelado.

Como desglose orientativo de los mismos 9,844 KSLOC (no para sumar de nuevo al
caso base):

| Componente | Tamaño indicativo |
|---|---:|
| Frontend y visor 3D | 1,934 KSLOC |
| Campus y GIS | 1,231 KSLOC |
| Telemetría e IoT | 1,362 KSLOC |
| Simulaciones | 1,318 KSLOC |
| Rutas de evacuación | 1,187 KSLOC |
| Alertas, decisiones y reportes | 1,362 KSLOC |
| API, seguridad, persistencia y auditoría | 1,450 KSLOC |
| **Total** | **9,844 KSLOC** |

## 7. Limitaciones y siguiente refinamiento

- Validar el límite de aplicación y los procesos de negocio con COE, brigadistas,
  investigadores y administradores.
- Validar con usuarios los DET/RET/FTR estimados y confirmar si fuente, medición,
  escenario, impacto y auditoría son archivos lógicos separados reconocibles.
- Confirmar qué fuentes/capas externas se mantienen fuera del sistema y revisar
  si corresponde contar EIF.
- Recalibrar SLOC/FP con una medición de código propio del proyecto y una
  clasificación consistente para TypeScript y Python.
- Calificar cada EM de Post-Architecture con datos de confiabilidad, complejidad,
  reutilización, restricciones de plataforma, personal, experiencia, herramientas
  y calendario.
- Reemplazar la tarifa ilustrativa por el costo mensual cargado aprobado; sumar
  infraestructura y otros costos por separado.
- Reestimar cuando se definan los modelos validados de terremoto, ceniza e
  inundación, el dataset real, el equipo y las integraciones desplegables.

## 8. Conclusión

Con los supuestos declarados, el orden de magnitud para completar la plataforma
es **197 PFA**, aproximadamente **9,844 KSLOC** y **40,03 persona-mes** de esfuerzo
COCOMO II base. Para planificación inicial puede reservarse un 15% adicional
(**46,03 persona-mes**), sujeto a revisión. Estas cifras son una base trazable
para conversar y completar en USC‑COCOMO II; no son una oferta de costo ni un
cronograma comprometido.
