---
projectId: globaltech-departmental-network
translationKey: globaltech-departmental-network
title: GLOBALTECH — Departmental Network Architecture
slug: globaltech-departmental-network
locale: en
summary: Design, implementation, and validation in Cisco Packet Tracer of a segmented departmental network using VLSM, direct physical routing on router R1, DHCP, WPA2-PSK/AES WLAN security, and centralized DNS/HTTP services.
category: networking
interestAreas: [networking]
careerArea: systems
projectType: academic
collaboration: group
course: Networking & Communications
status: published
featured: false
priority: 21
date: 2026-11-28
technologies:
  [Cisco Packet Tracer, VLSM, Cisco IOS CLI, IP Routing, DHCP, DNS, HTTP, WPA2-PSK / AES]
documentUrl: /files/globaltech-red-departamental.pkt
coverImage: /images/projects/academic/globaltech-redes/01-topologia-packet-tracer.webp
gallery:
  - src: /images/projects/academic/globaltech-redes/01-topologia-packet-tracer.webp
    alt: Physical and logical topology in Cisco Packet Tracer showing the four VLSM subnets connected to router R1.
    caption: Complete GLOBALTECH S.A.C. topology covering LAN 1 (Administration), LAN 2 (Operations & Sales), LAN 3 (WLAN Mobility), and LAN 4 (DNS/HTTP Services).
  - src: /images/projects/academic/globaltech-redes/02-enrutamiento-show-ip-route.webp
    alt: Output of show ip route on router R1 displaying the four directly connected VLSM subnets.
    caption: R1 routing table confirming directly connected (C) and local (L) routes across G0/0/0 to G0/0/3 without VLANs or static routes.
  - src: /images/projects/academic/globaltech-redes/03-servidor-dns-globaltech.webp
    alt: DNS service configuration on the central server with A records for intranet.globaltech.local and www.globaltech.local.
    caption: Type A DNS records configured on the multipurpose server (192.168.10.82) for internal name resolution.
  - src: /images/projects/academic/globaltech-redes/04-resolucion-nslookup-wlan.webp
    alt: nslookup test from wireless client PC7 on LAN 3 resolving both corporate domains.
    caption: DNS resolution verification from a wireless workstation connected to the GLOBAL-WIFI SSID.
  - src: /images/projects/academic/globaltech-redes/05-prueba-web-intranet.webp
    alt: Successful HTTP access from PC7 web browser to http://intranet.globaltech.local.
    caption: Layer 7 functional test loading the internal web portal through domain name resolution.
role: Seventh-semester group academic project in the Networking & Communications course
dataSources:
  - Technical requirements and architectural constraints of the GLOBALTECH S.A.C. case study
  - Operational Cisco Packet Tracer simulation (.pkt) and documented functional verification tests
dataNature: [simulated, academic]
outcomes:
  - VLSM addressing over 192.168.10.0/24 consuming only 84 IP addresses (32.81%) and preserving 172 addresses (67.19%) for future growth
  - Physical departmental segmentation without VLANs across four GigabitEthernet interfaces on R1, establishing 4 broadcast domains and 16 collision domains
  - Three independent DHCP pools with gateway exclusions (.1, .33, .65) plus WPA2-PSK and AES encryption on the GLOBAL-WIFI wireless segment
  - Verified Layer 1 to Layer 7 convergence with 0% packet loss in cross-subnet ICMP tests and working DNS/HTTP resolution for www.globaltech.local and intranet.globaltech.local
limitations:
  - Simulated environment in Cisco Packet Tracer rather than physical production hardware deployment.
  - Per explicit case constraints, VLANs, Router-on-a-Stick, NAT/PAT, Syslog, and NTP were intentionally omitted.
  - As a group academic project, individual member task breakdowns are not itemized in this public brief.
draft: false
---

## The challenge

Design and implement an interconnected departmental network for the headquarters of trading company GLOBALTECH S.A.C., integrating four operational units—Administration, Operations & Sales, Wireless Mobility, and Central Services—under strict architectural constraints: optimize IPv4 space without overlap, operate strictly without VLANs, Router-on-a-Stick, NAT/PAT, Syslog, or NTP, and guarantee end-to-end connectivity using internal domain names.

## Logical design and VLSM addressing

Starting from the `192.168.10.0/24` base block and sorting subnets from largest to smallest host demand, four contiguous subnets were allocated:

- **LAN 1 — Administration (30 hosts):** `192.168.10.0/27` (`255.255.255.224`), gateway `192.168.10.1` on `G0/0/0`.
- **LAN 2 — Operations & Sales (15 hosts):** `192.168.10.32/27` (`255.255.255.224`), gateway `192.168.10.33` on `G0/0/1`.
- **LAN 3 — Wireless Mobility (10 hosts):** `192.168.10.64/28` (`255.255.255.240`), gateway `192.168.10.65` on `G0/0/2`.
- **LAN 4 — Central DNS/HTTP Services (2 hosts):** `192.168.10.80/30` (`255.255.255.252`), gateway `192.168.10.81` on `G0/0/3` and static server at `192.168.10.82`.

This allocation uses only 84 IP addresses (32.81% of the `/24` block), preserving 172 addresses (67.19%) for future departmental expansion.

## Physical architecture, CLI, and network services

- **Direct physical routing on R1:** Each department connects to a dedicated physical interface (`G0/0/0` through `G0/0/3`) configured via Cisco IOS CLI. Because all four subnets appear as directly connected (`C`) and local (`L`) entries in `show ip route`, R1 routes inter-departmental traffic natively without static or dynamic routing protocols.
- **DHCP automation and static server IP:** Three independent DHCP pools (`administracion`, `operacionesventas`, and `movilidad`) were configured on R1 with gateway exclusions, automatically assigning IP, VLSM mask, default gateway, and DNS server (`192.168.10.82`). LAN 4 uses static addressing for the central server.
- **Wireless security (WLAN):** The LAN 3 Access Point broadcasts the `GLOBAL-WIFI` SSID secured with WPA2-PSK authentication and AES encryption.
- **DNS and HTTP services:** The central server hosts the internal HTTP site and type `A` records mapping `www.globaltech.local` and `intranet.globaltech.local` to `192.168.10.82`.

## Infrastructure analysis and verification

Separating each LAN across physical interfaces on R1 isolates **4 independent broadcast domains**, preventing ARP or DHCP broadcast traffic from impacting other departments. At Layer 2, microsegmentation via `2960-24TT` access switches produces **16 collision domains** in total (6 in LAN 1, 6 in LAN 2, 2 in LAN 3, and 2 in LAN 4), confining shared-medium contention to the CSMA/CA wireless cell.

Functional tests confirmed full Layer 1–7 convergence: verified DHCP leases across LAN 1–3, cross-subnet ICMP `ping` tests with 0% packet loss, successful `nslookup` queries from both wired and wireless clients, and browser access to both internal web portals.

## Key takeaways

- Applying VLSM calculations for measurable IPv4 efficiency and room for expansion.
- Connecting physical cabling, routing tables (`show ip route`), broadcast/collision domains, and Layer 7 services in an end-to-end verifiable design.
- Documenting network engineering work with a reproducible `.pkt` simulation file.
