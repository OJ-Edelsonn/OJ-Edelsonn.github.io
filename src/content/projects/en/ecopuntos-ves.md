---
projectId: ecopuntos-ves
translationKey: ecopuntos-ves
title: EcoPuntos VES — Recycling & Civic Web System
slug: ecopuntos-ves
locale: en
summary: Layered Java 17, Spring Boot 3.5, Thymeleaf, Spring Data JPA, and 14-table MySQL 8.4 web system managing recycling drop-offs, municipal waste hotspot tracking with cleanup crews, and traceable citizen point incentives.
category: systems-web
interestAreas: [databases]
careerArea: systems
projectType: academic
collaboration: group
course: Programming Languages II
status: published
featured: false
priority: 22
date: 2026-11-22
technologies: [Java 17, Spring Boot 3.5, Spring MVC, Thymeleaf, Spring Data JPA, MySQL 8.4, JUnit 5]
repositoryUrl: https://github.com/OJ-Edelsonn/ecopuntos-ves
coverImage: /images/projects/academic/ecopuntos-ves/01-panel-reportes-estadisticas.webp
gallery:
  - src: /images/projects/academic/ecopuntos-ves/01-panel-reportes-estadisticas.webp
    alt: EcoPuntos VES analytics and reporting dashboard with date, sector, and material filters plus CSV export.
    caption: Reporting module summarizing recycling weights, hotspot resolution KPIs, and incentives with UTF-8 BOM CSV export.
  - src: /images/projects/academic/ecopuntos-ves/02-arquitectura-mvc.webp
    alt: Layered MVC architecture diagram for EcoPuntos VES linking controllers, services, JPA repositories, and MySQL.
    caption: Layered architecture comprising 13 controllers, 11 transactional services, 14 JPA repositories, and 40 Thymeleaf templates.
  - src: /images/projects/academic/ecopuntos-ves/03-modelo-er-14-tablas.webp
    alt: Entity-relationship diagram of EcoPuntos VES showing hotspots, crews, redemptions, and points ledger tables.
    caption: 14-table MySQL 8.4 InnoDB relational schema with stored generated unique keys and a composite crew-member foreign key.
  - src: /images/projects/academic/ecopuntos-ves/04-gestion-puntos-criticos.webp
    alt: Municipal hotspot management console showing sector, status, and date filters with five status summary counters.
    caption: End-to-end citizen hotspot workflow from REPORTED through RESOLVED with controlled municipal crew assignment.
  - src: /images/projects/academic/ecopuntos-ves/05-vista-movil-vecino.webp
    alt: Mobile-first resident interface in EcoPuntos VES displaying live point balance, redemptions, and hotspot reporting.
    caption: Dedicated mobile view for residents featuring live derived balance, simulated discount vouchers, and hotspot reporting.
role: Group academic project (primary ownership of recycling drop-offs, versioned point rules, immutable points ledger, redemptions/reversals, and verification testing)
dataSources:
  - Synthetic demonstration dataset in MySQL (350 fictional residents, 1,500 drop-offs, 250 hotspot reports, and 120 redemptions)
  - Final EC3 technical report, SQL schema/consolidation scripts, and GitHub source repository
dataNature: [synthetic, academic]
outcomes:
  - Full layered MVC application with 14 MySQL tables, 14 JPA entities/repositories, 11 transactional services, 13 controllers, and 40 Thymeleaf templates
  - Database-enforced integrity via stored generated unique keys (uq_regla_vigente and uq_reporte_ubicacion_abierta), CHECK constraints, and composite crew foreign keys
  - Immutable points ledger (SUM(puntos)), versioned pricing rules preserving historical calculations, and printable redemption vouchers with single-use reversal
  - Verified with passing JUnit 5 startup test and 177 functional HTTP checks covering role permissions, ownership isolation, and transactional flows
limitations:
  - All resident profiles, synthetic IDs, drop-offs, reports, and discount vouchers are fictional academic test data with no real tax or municipal validity.
  - The repository reflects the technical evolution from the team's initial iteration to the course-aligned final EC3 delivery (HttpSession and MySQL 8.4).
  - The course-aligned EC3 build explicitly notes the omission of CSRF tokens and pessimistic row locks to stay strictly within course scope.
draft: false
---

## The challenge

Municipal solid-waste management often lacks a unified workflow linking three core operational streams: resident recycling drop-offs, citizen reports of waste accumulation hotspots, and verifiable participation incentives. Without integrated traceability and versioned scoring rules, it becomes difficult to audit historical rates, prevent duplicate rewards, or track an incident from report to resolution.

## Approach and architecture

EcoPuntos VES uses a layered MVC architecture built with **Java 17**, **Spring Boot 3.5.16**, **Spring MVC**, **Thymeleaf**, **Spring Data JPA**, and **MySQL 8.4**, serving four distinct roles (**Resident**, **Operator**, **Municipal Officer**, and **Administrator**) with a role-filtered desktop sidebar and a dedicated mobile interface for residents.

Data integrity is enforced directly at the database layer (`ddl-auto=none`, `open-in-view=false`):

- **14 InnoDB tables:** authentication and roles (`rol`, `usuario`), territory and residents (`sector`, `vecino`), materials and versioned rules (`tipo_material`, `regla_puntos`), recycling drop-offs (`entrega`, `detalle_entrega`), hotspot tracking and crews (`reporte_punto_critico`, `cuadrilla`, `miembro_cuadrilla`, `atencion_punto_critico`), and incentives (`canje`, `movimiento_puntos`).
- **Immutable versioned rules:** updating a rate closes the active rule and inserts a new version without altering past transactions, enforced via a unique `clave_vigente` generated column.
- **Immutable points ledger:** balances are never stored as editable fields; they are derived via `SUM(puntos)` across append-only ledger rows (`ENTREGA`, `REPORTE`, `CANJE`, `REVERSO`) guarded by unique constraints against duplicate credits or reversals.

## Core modules and technical contribution

The application implements seven integrated modules: role dashboards and public leaderboard, session-based access with mandatory temporary password rotation, multi-material recycling drop-offs (`HALF_UP` rounding), waste hotspot tracking with private photo uploads and daily limits, points ledger and printable simulated redemptions with reversal control, municipal cleanup crew catalogs, and an analytics panel with formula-safe CSV exports.

My primary responsibilities within the team covered **multi-material recycling drop-offs**, **material catalogs and versioned point rules**, the **immutable points ledger**, **redemption issuance and single-reversal cancellation**, and **functional verification testing**, alongside SQL consolidation and cross-module integration.

## Verification and takeaways

Validation ran against a synthetic MySQL 8.4 dataset of 350 residents, 1,500 drop-offs, 3,043 line items, 250 hotspot reports, and 1,790 ledger entries, passing the **JUnit 5** context startup test and **177 functional HTTP verifications** covering role-based access control, ownership isolation (`403`), and end-to-end transactional integrity.
