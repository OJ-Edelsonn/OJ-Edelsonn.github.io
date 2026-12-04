---
projectId: globaltech-departmental-network
translationKey: globaltech-departmental-network
title: GLOBALTECH — Red Departamental Interconectada
slug: globaltech-red-departamental
locale: es
summary: Diseño, implementación y validación en Cisco Packet Tracer de una red departamental segmentada con VLSM, enrutamiento físico en router R1, DHCP, WLAN segura WPA2-PSK/AES y servidor central DNS/HTTP.
category: networking
interestAreas: [networking]
careerArea: systems
projectType: academic
collaboration: group
course: Redes y Comunicaciones
status: published
featured: false
priority: 21
date: 2026-11-28
technologies:
  [Cisco Packet Tracer, VLSM, Cisco IOS CLI, Enrutamiento IP, DHCP, DNS, HTTP, WPA2-PSK / AES]
documentUrl: /files/globaltech-red-departamental.pkt
coverImage: /images/projects/academic/globaltech-redes/01-topologia-packet-tracer.webp
gallery:
  - src: /images/projects/academic/globaltech-redes/01-topologia-packet-tracer.webp
    alt: Topología física y lógica en Cisco Packet Tracer con las cuatro subredes VLSM interconectadas al router R1.
    caption: Topología completa de GLOBALTECH S.A.C. con LAN 1 (Administración), LAN 2 (Operaciones y Ventas), LAN 3 (WLAN Movilidad) y LAN 4 (Servicios DNS/HTTP).
  - src: /images/projects/academic/globaltech-redes/02-enrutamiento-show-ip-route.webp
    alt: Salida del comando show ip route en el router R1 mostrando las cuatro subredes VLSM directamente conectadas.
    caption: Tabla de enrutamiento de R1 confirmando rutas directamente conectadas (C) y locales (L) en G0/0/0 a G0/0/3 sin VLANs ni rutas estáticas adicionales.
  - src: /images/projects/academic/globaltech-redes/03-servidor-dns-globaltech.webp
    alt: Configuración del servicio DNS en el servidor central con registros tipo A para intranet.globaltech.local y www.globaltech.local.
    caption: Registros A configurados en el servidor multipropósito (192.168.10.82) para resolución interna de nombres.
  - src: /images/projects/academic/globaltech-redes/04-resolucion-nslookup-wlan.webp
    alt: Prueba nslookup desde cliente inalámbrico PC7 en la LAN 3 resolviendo ambos dominios corporativos.
    caption: Validación de resolución DNS desde un host inalámbrico conectado al SSID GLOBAL-WIFI.
  - src: /images/projects/academic/globaltech-redes/05-prueba-web-intranet.webp
    alt: Acceso HTTP exitoso desde el navegador web de PC7 hacia http://intranet.globaltech.local.
    caption: Prueba funcional de Capa 7 accediendo al portal web interno mediante nombre de dominio.
role: Proyecto académico grupal de séptimo ciclo en el curso Redes y Comunicaciones
dataSources:
  - Especificación técnica y restricciones arquitectónicas del caso GLOBALTECH S.A.C.
  - Simulación operativa (.pkt) y pruebas funcionales documentadas en Cisco Packet Tracer
dataNature: [simulated, academic]
outcomes:
  - Direccionamiento VLSM sobre 192.168.10.0/24 usando solo 84 direcciones IP (32.81 %) y reservando 172 direcciones (67.19 %) para expansión futura
  - Segmentación física sin VLANs mediante 4 interfaces GigabitEthernet de R1, delimitando 4 dominios de broadcast y 16 dominios de colisión
  - Tres pools DHCP independientes con exclusión de gateways (.1, .33, .65) y seguridad inalámbrica WPA2-PSK con cifrado AES en GLOBAL-WIFI
  - Convergencia verificada de Capa 1 a Capa 7 con 0 % de pérdida en pruebas ICMP entre subredes y resolución DNS/HTTP operativa para www.globaltech.local e intranet.globaltech.local
limitations:
  - Entorno simulado en Cisco Packet Tracer; no incluye despliegue sobre hardware físico en producción.
  - Por restricción explícita del caso de estudio, no se configuraron VLANs, Router-on-a-Stick, NAT/PAT, Syslog ni NTP.
  - Al ser un proyecto grupal académico, las tareas individuales no se desglosan por integrante en esta ficha pública.
draft: false
---

## El reto

Diseñar e implementar una infraestructura de red departamental interconectada para la oficina central de la comercializadora GLOBALTECH S.A.C., integrando cuatro áreas operativas —Administración, Operaciones y Ventas, Movilidad inalámbrica y Servicios centrales— bajo restricciones arquitectónicas estrictas: evitar el desperdicio de direcciones IPv4, prescindir por completo de VLANs, Router-on-a-Stick, NAT/PAT, Syslog y NTP, y garantizar comunicación extremo a extremo mediante nombres de dominio internos.

## Diseño lógico y direccionamiento VLSM

Partiendo del bloque base `192.168.10.0/24` y ordenando las subredes de mayor a menor demanda de hosts, se calcularon cuatro subredes sin solapamiento:

- **LAN 1 — Administración (30 hosts):** `192.168.10.0/27` (`255.255.255.224`), gateway `192.168.10.1` en `G0/0/0`.
- **LAN 2 — Operaciones y Ventas (15 hosts):** `192.168.10.32/27` (`255.255.255.224`), gateway `192.168.10.33` en `G0/0/1`.
- **LAN 3 — Movilidad WLAN (10 hosts):** `192.168.10.64/28` (`255.255.255.240`), gateway `192.168.10.65` en `G0/0/2`.
- **LAN 4 — Servicios Centrales DNS/HTTP (2 hosts):** `192.168.10.80/30` (`255.255.255.252`), gateway `192.168.10.81` en `G0/0/3` y servidor estático en `192.168.10.82`.

El esquema consume únicamente 84 direcciones IP (32.81 % del bloque `/24`), preservando 172 direcciones disponibles (67.19 %) para futuras ampliaciones departamentales.

## Arquitectura física, CLI y servicios de red

- **Enrutamiento puro en R1:** Cada departamento se conecta a una interfaz física dedicada (`G0/0/0` a `G0/0/3`) configurada vía Cisco IOS CLI. Al estar todas las subredes directamente conectadas (`C` y `L` en `show ip route`), R1 enruta entre los cuatro segmentos sin requerir rutas estáticas ni protocolos dinámicos.
- **Automatización DHCP y asignación estática:** Se configuraron tres pools DHCP independientes en R1 (`administracion`, `operacionesventas` y `movilidad`) excluyendo las direcciones de gateway y distribuyendo automáticamente IP, máscara VLSM, puerta de enlace y servidor DNS (`192.168.10.82`). La LAN 4 mantiene direccionamiento estático para el servidor multipropósito.
- **Seguridad inalámbrica (WLAN):** El Access Point de LAN 3 publica el SSID `GLOBAL-WIFI` protegido mediante autenticación WPA2-PSK y cifrado simétrico AES.
- **Servicios DNS y HTTP:** El servidor central aloja el servicio web HTTP y los registros tipo `A` para `www.globaltech.local` e `intranet.globaltech.local` apuntando a `192.168.10.82`.

## Análisis de infraestructura y pruebas

La separación por interfaces físicas de R1 establece **4 dominios de broadcast** independientes, evitando que el tráfico ARP o DHCP de un departamento afecte a los demás. A nivel de Capa 2, la microsegmentación con switches `2960-24TT` genera **16 dominios de colisión** totales (6 en LAN 1, 6 en LAN 2, 2 en LAN 3 y 2 en LAN 4), dejando la contención compartida únicamente en la celda Wi-Fi gestionada con CSMA/CA.

Las validaciones funcionales confirmaron convergencia total: asignación DHCP verificada en LAN 1, LAN 2 y LAN 3, pruebas `ping` entre subredes con 0 % de pérdida de paquetes, resolución correcta mediante `nslookup` desde clientes cableados e inalámbricos y carga exitosa de ambos portales internos en el navegador web.

## Aprendizajes

- Aplicar cálculo VLSM con criterio de eficiencia y escalabilidad real del espacio IPv4.
- Relacionar topología física, tabla de enrutamiento (`show ip route`), dominios de broadcast/colisión y servicios de Capa 7 en un flujo verificable de extremo a extremo.
- Documentar una arquitectura de red con trazabilidad técnica reproducible mediante archivo de simulación `.pkt`.
