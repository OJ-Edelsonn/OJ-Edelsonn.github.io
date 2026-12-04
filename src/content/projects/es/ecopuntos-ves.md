---
projectId: ecopuntos-ves
translationKey: ecopuntos-ves
title: EcoPuntos VES — Sistema Web de Reciclaje
slug: ecopuntos-ves
locale: es
summary: Aplicación web en Java 17, Spring Boot 3.5, Thymeleaf, Spring Data JPA y MySQL 8.4 con 14 tablas para registrar acopio de reciclables, gestionar puntos críticos con cuadrillas municipales y administrar incentivos vecinales trazables.
category: systems-web
interestAreas: [databases]
careerArea: systems
projectType: academic
collaboration: group
course: Lenguaje de Programación II
status: published
featured: false
priority: 22
date: 2026-11-22
technologies: [Java 17, Spring Boot 3.5, Spring MVC, Thymeleaf, Spring Data JPA, MySQL 8.4, JUnit 5]
repositoryUrl: https://github.com/OJ-Edelsonn/ecopuntos-ves
coverImage: /images/projects/academic/ecopuntos-ves/01-panel-reportes-estadisticas.webp
gallery:
  - src: /images/projects/academic/ecopuntos-ves/01-panel-reportes-estadisticas.webp
    alt: Panel analítico de reportes y estadísticas de EcoPuntos VES con filtros por período, sector y exportación CSV.
    caption: Módulo de reportes e indicadores de acopio, puntos críticos e incentivos con exportación CSV en UTF-8 BOM.
  - src: /images/projects/academic/ecopuntos-ves/02-arquitectura-mvc.webp
    alt: Diagrama de arquitectura MVC por capas de EcoPuntos VES conectando controladores, servicios, repositorios JPA y MySQL.
    caption: Arquitectura en capas con 13 controladores, 11 servicios transaccionales, 14 repositorios JPA y 40 plantillas Thymeleaf.
  - src: /images/projects/academic/ecopuntos-ves/03-modelo-er-14-tablas.webp
    alt: Modelo entidad-relación de EcoPuntos VES mostrando puntos críticos, cuadrillas, canjes y libro de movimientos.
    caption: Persistencia relacional en MySQL 8.4 con 14 tablas InnoDB, columnas generadas únicas y llave foránea compuesta cuadrilla-integrante.
  - src: /images/projects/academic/ecopuntos-ves/04-gestion-puntos-criticos.webp
    alt: Pantalla de gestión municipal de puntos críticos con filtros por sector, estado y fechas más cinco tarjetas de totales.
    caption: Seguimiento de incidencias ciudadanas desde REPORTADO hasta RESUELTO con asignación controlada de cuadrillas.
  - src: /images/projects/academic/ecopuntos-ves/05-vista-movil-vecino.webp
    alt: Interfaz móvil del rol Vecino en EcoPuntos VES mostrando saldo en vivo, canje de puntos y formulario de reporte ciudadano.
    caption: Experiencia mobile-first para vecinos con saldo derivado en vivo, canjes simulados y reporte de puntos críticos.
role: Proyecto académico grupal (frente principal en acopio y entregas, materiales y reglas versionadas, libro de puntos, canjes, anulaciones y pruebas de verificación)
dataSources:
  - Conjunto sintético de demostración cargado en MySQL (350 vecinos ficticios, 1 500 entregas, 250 reportes y 120 canjes)
  - Informe técnico final EC3, scripts SQL de esquema/consolidación y código fuente en GitHub
dataNature: [synthetic, academic]
outcomes:
  - Arquitectura MVC completa con 14 tablas MySQL, 14 entidades/repositorios JPA, 11 servicios transaccionales, 13 controladores y 40 plantillas Thymeleaf
  - Integridad garantizada desde la base de datos mediante columnas generadas STORED (uq_regla_vigente y uq_reporte_ubicacion_abierta), restricciones CHECK y llave foránea compuesta en cuadrillas
  - Libro mayor inmutable de puntos (SUM(puntos)), reglas de tarifas versionadas sin sobrescribir historial y canjes con constancia imprimible y reverso único
  - Verificación integral con prueba de arranque JUnit 5 aprobada y 177 comprobaciones funcionales HTTP por rol y propietario sobre datos sintéticos
limitations:
  - Todos los vecinos, DNI sintéticos, entregas, reportes y constancias de descuento son ficticios con fines académicos y carecen de validez tributaria o municipal real.
  - El repositorio documenta la evolución técnica entre la iteración inicial del equipo y la entrega final EC3 alineada al temario del curso (HttpSession y MySQL 8.4).
  - La versión final EC3 declara explícitamente la ausencia de token CSRF y bloqueos pesimistas al ajustarse al alcance visto en clase.
draft: false
---

## El reto

En la gestión municipal de residuos sólidos suele faltar un flujo único que conecte tres procesos clave: lo que recicla cada vecino, los reportes ciudadanos de puntos críticos y el reconocimiento otorgado por participar. Sin trazabilidad integrada ni reglas versionadas, es difícil auditar qué tarifa se aplicó en cada entrega, evitar premios duplicados o reconstruir el ciclo completo de atención de una incidencia.

## Enfoque y arquitectura

EcoPuntos VES implementa una arquitectura MVC en capas con **Java 17**, **Spring Boot 3.5.16**, **Spring MVC**, **Thymeleaf**, **Spring Data JPA** y **MySQL 8.4**, atendiendo a cuatro roles diferenciados (**Vecino**, **Operador**, **Funcionario** y **Administrador**) con menú lateral en escritorio y vista móvil dedicada para el vecino.

El diseño priorizó la integridad desde el motor relacional (`ddl-auto=none`, `open-in-view=false`):

- **14 tablas InnoDB:** seguridad y roles (`rol`, `usuario`), padrón y territorio (`sector`, `vecino`), catálogos y versionado (`tipo_material`, `regla_puntos`), acopio (`entrega`, `detalle_entrega`), incidencias y cuadrillas (`reporte_punto_critico`, `cuadrilla`, `miembro_cuadrilla`, `atencion_punto_critico`) e incentivos (`canje`, `movimiento_puntos`).
- **Reglas versionadas e inmutables:** actualizar una tarifa cierra la versión anterior y crea una nueva sin alterar cálculos históricos, respaldado por la columna generada `clave_vigente` con índice único.
- **Libro mayor de puntos:** el saldo nunca se edita manualmente; se calcula siempre como `SUM(puntos)` sobre movimientos inmutables (`ENTREGA`, `REPORTE`, `CANJE`, `REVERSO`) con índices únicos que impiden doble abono o doble reverso.

## Módulos principales y aporte técnico

El sistema cubre de extremo a extremo siete módulos funcionales: inicio y ranking público, acceso por rol con cambio obligatorio de clave temporal, acopio multimaterial con redondeo `HALF_UP`, puntos críticos con fotografía privada y límite diario, libro de puntos y canjes con constancia imprimible/anulación, catálogo de cuadrillas municipales y panel analítico con exportación CSV protegida contra inyección de fórmulas.

Mi responsabilidad principal dentro del equipo abarcó el módulo de **acopio y entregas multimaterial**, **materiales y reglas versionadas**, **libro de movimientos de puntos**, **emisión y anulación de canjes con reverso único** y las **pruebas de verificación funcional**, integrando además la consolidación SQL y las verificaciones transversales del proyecto.

## Verificación y aprendizajes

La validación académica se realizó sobre un volumen sintético de 350 vecinos, 1 500 entregas, 3 043 detalles, 250 reportes y 1 790 movimientos en MySQL 8.4, completando la prueba de arranque en **JUnit 5** y **177 comprobaciones funcionales HTTP** de control de acceso por rol, aislamiento de propietario (`403`) y flujos transaccionales de extremo a extremo.
