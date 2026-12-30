---
title: Designing a Network
summary: From what people need to a documented, resilient and secure design, using the clinic as a worked example, with a way to test it and lessons from a national outage.
practice: 240
objectives:
  - Turn an organisation's needs into measurable network requirements.
  - Produce an addressing, segmentation, capacity and resilience plan.
  - Identify single points of failure and estimate the effect of redundancy.
  - Plan acceptance tests, documentation and safe changes.
terms:
  - term: Requirement
    definition: A statement of what the network must do, precise enough to test.
  - term: Availability
    definition: The share of time a service is usable, often given as a percentage.
  - term: Redundancy
    definition: Extra components or paths that take over when one fails.
  - term: Single point of failure
    definition: A component whose failure alone stops the service.
  - term: Acceptance test
    definition: A check, agreed before work starts, that shows a requirement has been met.
  - term: Runbook
    definition: Written steps for routine tasks and common failures, so that someone other than the designer can act.
sources:
  - peterson-davie
  - rfc1918
  - sre-risk
  - crtc-xona
quiz:
  - q: What should a network design start from?
    options:
      - The newest equipment available.
      - What people need to do and what happens if they cannot.
      - The number of colours of cable.
      - The provider's advertisement.
    answer: 1
    why: Requirements decide what is worth buying and how much resilience is justified.
  - q: In a clinic with one router and two internet links, what is a single point of failure?
    options:
      - The second internet link.
      - The guest network.
      - The router.
      - The network diagram.
    answer: 2
    why: If it fails, both links are useless until it is replaced.
  - q: Two independent links are available 99 and 95 per cent of the time. Roughly how often is at least one available?
    options:
      - 99.95 per cent of the time.
      - 97 per cent of the time.
      - 94 per cent of the time.
      - 100 per cent of the time.
    answer: 0
    why: Both fail at once only when each is down, about 1 per cent of 5 per cent.
  - q: What would make two internet links less independent than they seem?
    options:
      - Different providers.
      - One using fibre and one mobile radio.
      - Separate power supplies.
      - Both running through the same duct into the building.
    answer: 3
    why: A single accident can then cut both.
  - q: What is an acceptance test?
    options:
      - An agreed check showing that a requirement has been met.
      - A test of whether staff like the cabling.
      - A certificate from the equipment maker.
      - A trial that only the installer sees.
    answer: 0
    why: Agreeing tests in advance avoids arguments about whether the work is finished.
  - q: Why should a change to an important router have a written way to reverse it?
    options:
      - So that the change can never be made.
      - So that service can be restored quickly if it goes wrong.
      - Because routers forget their settings.
      - To make the change take longer.
    answer: 1
    why: A tested way back limits how long a mistake lasts.
  - q: Why should the means of managing equipment not depend entirely on the network being changed?
    options:
      - Management tools are slow.
      - Regulators forbid it.
      - If the change breaks the network, engineers lose the means to repair it.
      - Cables cannot carry management traffic.
    answer: 2
    why: Both Meta in 2021 and Rogers in 2022 lost access when their networks failed.
---

This final chapter puts the course to work. Sanza Clinic is moving to a two-storey building and asks for a network. It would be easy to begin by shopping for equipment. A better start is to ask what people need to do, what happens when they cannot and what can be spent. Everything else, the cables, addresses, rules and links, follows from those answers, and can be checked against them.

## Requirements

Talk to the people who will use the network: reception, doctors, the laboratory, the pharmacy and whoever pays the bills. Note the applications, the number of devices and the consequences of failure. Then write requirements precise enough to test.

| Need | Requirement |
|---|---|
| Records available to doctors | Records server reachable from all consulting rooms during opening hours |
| Video consultations | Two simultaneous calls without breaking up |
| Waiting room Wi-Fi | Internet for patients, with no access to clinic systems |
| Power cuts | Essential equipment runs for thirty minutes |
| Line failures | Payments and records keep working if the main line fails |
| Budget | Equipment and installation within an agreed sum, with monthly costs stated |

Requirements expose conflicts early. A doctor may want video in every room while the budget allows two rooms; better to agree that now than discover it on the first day.

## The design

```diagram
type: tree
caption: The clinic's design, from the providers to the devices.
root:
  label: Router and firewall
  detail: "Fibre line, with mobile data as backup"
  children:
    - label: Two managed switches
      detail: "Power over Ethernet, on a UPS"
      children:
        - label: Staff computers
          detail: "Wired, both floors"
        - label: Records server
          detail: "In the locked cabinet"
        - label: Access points
          detail: "Staff and guest networks"
        - label: Printers and cameras
          detail: "Their own segment"
```

Wired connections serve fixed computers and the server; Wi-Fi serves tablets and patients. One access point per floor, placed in central corridors and connected by cable, with more if a survey shows weak spots. Cables run to a patch panel in a locked, ventilated cabinet, each labelled at both ends, with spare runs to rooms likely to need them, since pulling one more cable later costs far more than pulling it now.

## Ports and power

Count what will plug in, then leave room. Power over Ethernet saves mains sockets near access points and cameras, but a switch has a limited power budget, separate from its number of ports: common standards supply up to about 15, 30 or, for the newest, 60 watts or more per port.

```python
ports = {"staff computers": 10, "records server": 1, "access points": 2,
         "printers": 3, "cameras": 4, "links to router and switch": 2}
used = sum(ports.values())
print(f"{used} ports used, about {used * 1.3:.0f} with 30% spare")
print(f"power for access points and cameras: up to {(2 + 4) * 15.4:.0f} W")
```

```text
22 ports used, about 29 with 30% spare
power for access points and cameras: up to 92 W
```

One 24-port switch would be nearly full from the first day, so the design uses two, which also limits what a single failure takes down. Choose switches that can power at least the planned devices with a margin, that support VLANs and can be managed, and whose maker still publishes updates. Buy cable of category 6 or better for new runs, since it costs little more than what it replaces and will serve for many years.

## Addresses and segments

Each group gets its own VLAN and subnet, with a third number matching the VLAN so that addresses explain themselves:

```python
import ipaddress

site = ipaddress.ip_network("10.30.0.0/16")
vlans = [(10, "staff"), (20, "clinical"), (30, "devices"), (40, "guest"), (99, "management")]
subnets = list(site.subnets(new_prefix=24))
for number, purpose in vlans:
    net = subnets[number]
    pool = f"{net[100]} - {net[250]}" if purpose in ("staff", "guest") else "fixed addresses"
    print(f"VLAN {number:<3}{purpose:11}{str(net):15}gateway {net[1]!s:11}{pool}")
```

```text
VLAN 10 staff      10.30.10.0/24  gateway 10.30.10.1 10.30.10.100 - 10.30.10.250
VLAN 20 clinical   10.30.20.0/24  gateway 10.30.20.1 fixed addresses
VLAN 30 devices    10.30.30.0/24  gateway 10.30.30.1 fixed addresses
VLAN 40 guest      10.30.40.0/24  gateway 10.30.40.1 10.30.40.100 - 10.30.40.250
VLAN 99 management 10.30.99.0/24  gateway 10.30.99.1 fixed addresses
```

Private space is plentiful, so /24s leave room to grow. The unusual range avoids clashing with home networks when staff connect through a VPN. Between the segments, the firewall denies everything except what chapter 11's table of zones allows, and nothing from outside is published.

## Wireless coverage

Plans of walls and floors only suggest where signals will reach. Before fixing access points to the ceiling, place one temporarily in the proposed spot and walk the building with a phone showing signal strength, paying attention to consulting rooms, the laboratory and the far corners, with doors closed. Concrete floors between storeys block much of the signal, so each floor usually needs its own access point. Note neighbouring networks and choose channels accordingly, and repeat the walk after furniture, equipment and people have moved in, because a full waiting room absorbs more signal than an empty one.

## Capacity

Estimate the busiest hour rather than the average, and allow room for growth:

```python
busy_hour = [("records and email", 10, 0.3), ("video consultations", 2, 3.0),
             ("guest phones", 25, 0.4), ("camera uploads", 4, 0.5)]
total = 0
for use, count, mbit_each in busy_hour:
    total += count * mbit_each
    print(f"{use:20}{count:>3} x {mbit_each} = {count * mbit_each:4.1f} Mbit/s")
print(f"busy-hour total {total:.1f} Mbit/s; with 50% headroom {total * 1.5:.0f} Mbit/s")
```

```text
records and email    10 x 0.3 =  3.0 Mbit/s
video consultations   2 x 3.0 =  6.0 Mbit/s
guest phones         25 x 0.4 = 10.0 Mbit/s
camera uploads        4 x 0.5 =  2.0 Mbit/s
busy-hour total 21.0 Mbit/s; with 50% headroom 32 Mbit/s
```

These are planning figures, to be corrected by measurement once the network runs. Check the upload speed as well as the download, since video calls and cloud cameras send as much as they receive, and limit the guest network so that it cannot crowd out calls.

## Resilience

List what could fail and what each failure would cost. A power cut stops everything without an uninterruptible power supply. A failed router cuts both internet links, so keep a configured spare. A failed switch stops everything connected to it, so critical devices are split between the two switches and a spare port is kept free on each. For the line, a mobile router on a different provider is an affordable second path. The arithmetic of redundancy is encouraging, provided the failures are independent:

```python
def either(a, b):
    return 1 - (1 - a) * (1 - b)

for name, up in [("fibre alone", 0.99), ("mobile alone", 0.95), ("fibre or mobile", either(0.99, 0.95))]:
    print(f"{name:16} {up:8.3%} available, about {(1 - up) * 8760:5.1f} hours down a year")
```

```text
fibre alone       99.000% available, about  87.6 hours down a year
mobile alone      95.000% available, about 438.0 hours down a year
fibre or mobile   99.950% available, about   4.4 hours down a year
```

These percentages are assumptions, not promises from any provider, and real failures are often linked: a storm can cut the power to the mast and the building at once. Check that the two links do not share a duct, a pole or a power source. More availability always costs more, and the right level is the one where the next improvement is worth less than it costs; a clinic is not a bank's data centre.

## Cost and growth

Price the design with real quotations, separating what is paid once, such as equipment, cabling and installation, from what recurs every month, such as lines, data allowances, licences and support. Spread the one-off costs over the years the equipment will last, typically several, and compare the result with the cost of an hour without the network. Where money is short, spend first on what is hard to change later: cabling, a good cabinet and a switch that can be managed. Access points and routers can be replaced more easily.

Ask what the next three years may bring: more staff, a third consulting room, imaging equipment that produces large files, records moving to a cloud service or a second site. A design with spare ports, spare cable runs and a clear address plan absorbs most of these without rework. Enable IPv6 where the provider offers it, with firewall rules that match those for IPv4, rather than leaving it half configured.

## Security and operation

Apply the earlier chapters as a checklist: WPA3 where devices support it and a separate guest network; managed updates for every device, with an owner for each; unique administrator passwords held in a password manager; management only from its own VLAN or through a VPN with a second factor; logs sent to one place; and backups of the records server copied off the premises and restored in a test.

## Reviewing the design

Before buying, walk through the failures on paper with the people concerned. The mains fails at ten in the morning: what stays on, and for how long? The fibre is cut by roadworks for two days: what still works, and what does it cost in mobile data? The router fails on a Saturday: where is the spare, is it configured, and who can fit it? A laptop is infected: which systems can it reach? The one person who understands the network is on leave: can someone else restart it from the runbook? Each question that has no good answer is either a change to the design or a risk that the owner accepts knowingly, and either way it should be written down.

## Documentation and handover

The network will outlive the memory of whoever built it. Hand over a diagram, the address and VLAN plan, the cable labels, an inventory with serial numbers and purchase dates, provider accounts and support numbers, and saved configurations. Add a short **runbook**: how to restart equipment in the right order, how to check the backup link, whom to call and what to try first for the commonest faults. Keep a printed copy, because the day you need it may be the day the network is down. Name one person responsible, and a second who can stand in.

## Working with installers

Many organisations hire someone to run the cables and set up the equipment. Put the requirements and the design in writing and ask for a written quotation against them. Agree how cables will be labelled, that each run will be tested and the results handed over, what the warranty covers and how quickly someone will come when something fails. Make sure that the organisation, not the installer, owns the administrator accounts, passwords, provider contracts and domain names. An installer who leaves with the only password can hold the whole network hostage, sometimes without meaning to. Ask to be shown how to carry out the routine tasks in the runbook before the final payment.

## Testing and rollout

Agree **acceptance tests** before installation, one or more for each requirement.

| Test | Passes when |
|---|---|
| Records from every room | Each computer opens a test record |
| Two video calls at once | Both stay clear for ten minutes during a large download |
| Guest isolation | A phone on guest Wi-Fi cannot reach any internal address |
| Line failover | Unplugging the fibre, payments and records resume within two minutes |
| Power failure | With mains off, essential equipment runs for thirty minutes |

Build and configure equipment before moving day, move in stages and keep the old arrangement available until the tests pass. Record the measurements as the baseline for later comparisons.

## Changing it safely

Designs do not stay finished. Each change should be written down, reviewed where it matters, tried on a spare or a small part first where possible and made with a tested way back. The largest operators learn this the hard way.

> [!CASE] The Rogers outage of July 2022
> On 8 July 2022 one of Canada's largest providers, Rogers, lost its mobile and internet services, affecting more than 12 million customers, with restoration stretching into the following day. A review commissioned by Canada's regulator, the CRTC, found that the failure came during the sixth of seven phases of an upgrade to the core network, when a policy filter was removed from distribution routers. A flood of routing information then overwhelmed the core routers, which failed. The change had been assessed as low risk and had not been tested in a laboratory, the routers lacked protection against such an overload, and the network used to manage them depended on the core that had failed, which slowed recovery.
>
> Each of these has a small equivalent: an untested change to a router, a setting that lets one mistake spread and a management page reachable only through the network that just broke. The remedies scale down too: test changes, limit what one change can affect and keep another way in.

## After the installation

The first weeks after a new network goes in are when its weaknesses appear. Keep the list of requirements to hand and note every complaint against it, so that a real shortfall is separated from a new wish. Compare measurements with the capacity estimate and adjust the limits on guest traffic if calls suffer. Review the firewall logs for blocked connections that should have been allowed, and resist the urge to fix them by opening everything. After a month, meet the people who use the network and the person who maintains it, update the diagram and runbook with what changed during installation and set the date of the first annual review. A design is finished only when the documents match what is in the cabinet.

## Exercises

1. Interview someone who runs a small organisation and write five testable requirements for their network.
2. Adapt the addressing program for a school with a 10.40.0.0/16 block and six VLANs, and add each gateway to the printed plan.
3. Change the capacity estimate for a doubling of guest phones. Which change to the design would you make first?
4. Draw the clinic's design, mark every single point of failure and decide which are worth removing, giving reasons.
5. **Capstone.** Design a network for an organisation you know: requirements, diagram, addressing and segments, capacity, resilience, security, acceptance tests and runbook.

## Summary

Start from what people need and turn it into testable requirements. Design the cabling, Wi-Fi, addressing and segments to meet them, size links for the busy hour with headroom and add redundancy where failure costs more than prevention, checking that the failures are independent. Secure and document the network, prove it with acceptance tests and change it with care, keeping a way back and a way in.
