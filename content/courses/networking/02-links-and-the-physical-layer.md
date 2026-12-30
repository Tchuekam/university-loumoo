---
title: Cables, Radio and the Physical Layer
summary: How bits become electrical, optical and radio signals, what limits the rate of a link and why a region's connectivity can depend on a few cables.
practice: 90
objectives:
  - Compare copper, optical fibre and radio links by speed, distance, cost and interference.
  - Explain how signals carry bits and why bandwidth and noise limit the rate of a link.
  - Calculate a simple optical power budget and satellite propagation delay.
  - Assess how submarine cables and their landing points affect a country's resilience.
terms:
  - term: Bandwidth
    definition: In signalling, the range of frequencies a channel carries, measured in hertz; loosely, also a link's data rate.
  - term: Modulation
    definition: Varying a property of a signal, such as its strength or phase, so that it carries data.
  - term: Signal-to-noise ratio
    definition: The strength of the wanted signal compared with the background noise, often given in decibels.
  - term: Attenuation
    definition: The weakening of a signal as it travels.
  - term: Full duplex
    definition: A link that can carry data in both directions at the same time.
  - term: Landing station
    definition: The place on a coast where a submarine cable comes ashore and connects to networks on land.
sources:
  - peterson-davie
  - shannon-1948
  - isoc-2024
  - camtel-carrier
quiz:
  - q: What does Shannon's capacity formula say limits the rate of a noisy channel?
    options:
      - The price of the equipment.
      - Its bandwidth and its signal-to-noise ratio.
      - The number of users.
      - The colour of the cable.
    answer: 1
    why: No coding method can exceed it, although modern systems come close.
  - q: Why can optical fibre span far longer distances than twisted-pair copper?
    options:
      - Light is faster than electricity in all cables.
      - Fibre needs no equipment at either end.
      - Light in fibre loses very little strength per kilometre and ignores electrical interference.
      - Copper cannot carry digital signals.
    answer: 2
    why: Modern fibre loses about 0.2 dB per kilometre at the wavelengths used for long distances.
  - q: A 3 dB loss means the signal power is about
    options:
      - halved.
      - reduced by a third of a percent.
      - doubled.
      - reduced to a thousandth.
    answer: 0
    why: Decibels are logarithmic, and 3 dB corresponds to a factor of about two.
  - q: Why do geostationary satellite links feel slow for interactive use?
    options:
      - Their data rate is always tiny.
      - Radio waves travel slowly in space.
      - They can only send, not receive.
      - The signal travels about 36,000 km up and the same down, adding hundreds of milliseconds.
    answer: 3
    why: Low-orbit satellites are far closer and much quicker to reach.
  - q: What does full duplex mean?
    options:
      - Data is sent twice.
      - Both ends can send at the same time.
      - Only one end can ever send.
      - The link has two cables to two providers.
    answer: 1
    why: Modern switched Ethernet is full duplex; a shared radio channel is not.
  - q: In March 2024, why did several West African countries lose much of their internet capacity at once?
    options:
      - A satellite failed.
      - A software update broke every router.
      - Damage off Côte d'Ivoire cut several submarine cables that run close together.
      - Power failed across the region.
    answer: 2
    why: The Internet Society reported a suspected underwater rock slide that affected four cable systems.
  - q: What is the main protection against a single cable failure?
    options:
      - Diverse routes that do not share the same path, landing point or provider.
      - A faster single cable.
      - Turning off encryption.
      - A larger router.
    answer: 0
    why: Cables that run side by side can be damaged by the same event.
---

The layers above this one treat a link as a pipe for bits. This chapter opens the pipe. A link is a physical thing, a length of copper, a strand of glass or a stretch of air, and its physics sets limits that no software can remove: how fast bits can be sent, how far they can travel and what can interfere with them. Those limits explain why the clinic in Bafoussam uses copper to its desks, radio to its waiting room and fibre, somewhere further along, to the rest of the world.

## From bits to signals

A transmitter sends bits by changing something that a receiver can measure: the voltage on a wire, the intensity of a light or the amplitude, frequency or phase of a radio wave. Changing a signal to carry data is **modulation**. Each change conveys a **symbol**, and a system that can reliably distinguish more different symbols carries more bits in each. With four distinct levels, a symbol carries two bits; with sixty-four, six.

```python
from math import log2

for levels in (2, 4, 16, 64, 256, 1024):
    print(f"{levels:>5} signal levels: {log2(levels):>2.0f} bits per symbol")
```

```text
    2 signal levels:  1 bits per symbol
    4 signal levels:  2 bits per symbol
   16 signal levels:  4 bits per symbol
   64 signal levels:  6 bits per symbol
  256 signal levels:  8 bits per symbol
 1024 signal levels: 10 bits per symbol
```

Wi-Fi and mobile systems use schemes called quadrature amplitude modulation, which vary both amplitude and phase. They choose how many levels to use according to conditions: with a strong, clean signal they use many, and as the signal weakens they fall back to fewer, more distinguishable ones. That is why a phone far from an access point still works, but slowly.

## Shannon's limit

There is a ceiling. In 1948 Claude Shannon showed that a channel with a given **bandwidth**, the width of the range of frequencies it can carry, and a given **signal-to-noise ratio** has a maximum rate at which data can be sent with arbitrarily few errors. For a channel with random noise, the capacity is

$$
C = B \log_2\left(1 + \frac{S}{N}\right)
$$

where `C` is in bits per second, `B` in hertz and `S/N` is the ratio of signal power to noise power. Engineers usually give the ratio in **decibels**, a logarithmic scale on which 10 dB means a factor of ten and 3 dB roughly a factor of two:

```python
from math import log2

def capacity(bandwidth_hz, snr_db):
    return bandwidth_hz * log2(1 + 10 ** (snr_db / 10))

for snr_db in (10, 20, 30):
    mbit = capacity(20_000_000, snr_db) / 1_000_000
    print(f"20 MHz channel at {snr_db} dB: at most {mbit:.0f} Mbit/s")
```

```text
20 MHz channel at 10 dB: at most 69 Mbit/s
20 MHz channel at 20 dB: at most 133 Mbit/s
20 MHz channel at 30 dB: at most 199 Mbit/s
```

Two lessons follow. Making the signal a hundred times stronger, from 10 to 30 dB, only triples the capacity, because of the logarithm. Widening the channel, by contrast, raises capacity in proportion, which is why newer radio standards seek ever wider slices of spectrum. In practice, systems reach a good fraction of Shannon's limit but never exceed it.

## Copper

The familiar network cable contains four pairs of thin copper wires, each pair twisted together. Twisting matters: interference from outside affects both wires of a pair almost equally, and because the receiver measures the difference between them, most of it cancels. Cables are graded by category. Category 5e carries 1 Gbit/s, and category 6A carries 10 Gbit/s, over runs of up to 100 metres. The limit is **attenuation**, the weakening of the signal with distance, together with interference between the pairs.

Twisted pair can also deliver electricity: **Power over Ethernet** runs access points, cameras and telephones from the network cable, which saves wiring mains sockets to ceilings. Older access technologies, such as DSL, send data over telephone lines, and their speed falls steeply with the distance from the exchange. Cable television networks use coaxial cable, which carries far wider frequency ranges than a telephone line.

## Optical fibre

An optical fibre is a strand of very pure glass. Light entering its core is kept inside by reflecting from the boundary with the surrounding glass, and travels for long distances with little loss. **Single-mode** fibre, with a core a few micrometres wide, is used for long distances; **multimode** fibre, with a wider core, is cheaper to connect and used within buildings. Fibre is immune to electrical interference, does not radiate signals that can easily be picked up and carries enormous capacity, especially with **wavelength-division multiplexing**, which sends many colours of light down one strand at once, each carrying its own stream.

Engineers check a fibre link with a **power budget**: the transmitter's power, minus every loss along the way, must stay above what the receiver can detect, with a margin. Decibels make this a matter of addition:

```python
transmit_dbm = 0.0              # power launched into the fibre
fibre_km = 40
loss_per_km_db = 0.25
connectors = 4 * 0.5            # four connectors at 0.5 dB each
splices = 8 * 0.1
receiver_needs_dbm = -18.0

arrives = transmit_dbm - (fibre_km * loss_per_km_db + connectors + splices)
print(f"power arriving {arrives:.1f} dBm, margin {arrives - receiver_needs_dbm:.1f} dB")
```

```text
power arriving -12.8 dBm, margin 5.2 dB
```

The figures here are illustrative; real ones come from equipment data sheets. The margin allows for ageing, repairs that add splices and dirty connectors, a surprisingly common fault. Fibres carrying traffic across oceans have amplifiers at intervals along the sea floor, powered through the cable itself.

## Radio

Radio needs no cable, which makes it the way most people in the world reach the Internet. It also shares one medium among everyone nearby. A radio signal spreads out and weakens with distance, is absorbed by walls, people and rain at higher frequencies and reflects off surfaces so that copies arrive at slightly different times. Lower frequencies travel further and pass through obstacles better; higher frequencies offer wider channels and more capacity over shorter distances. Regulators allocate the spectrum, because uncoordinated transmitters interfere.

Satellites relay radio from orbit, and their height decides the delay:

```python
speed = 300_000                      # km per second, radio in space

for name, altitude_km in [("geostationary", 35_786), ("low orbit", 550)]:
    one_way = 2 * altitude_km / speed            # up, then down
    print(f"{name:14} {one_way * 1000:6.1f} ms one way, {2 * one_way * 1000:6.1f} ms round trip")
```

```text
geostationary   238.6 ms one way,  477.1 ms round trip
low orbit         3.7 ms one way,    7.3 ms round trip
```

These are the minimum times for the radio path alone, when a ground station is nearly beneath the satellite; real paths are longer. A geostationary satellite sits above one point on the equator and covers a huge area, but half a second of round-trip delay makes video calls awkward. Constellations of low-orbit satellites cut the delay dramatically, at the price of needing many satellites, since each is overhead only briefly.

## Installing links that last

Most faults in small networks are physical, and careful installation prevents many of them. Cables should run from wall sockets to a central **patch panel**, with both ends labelled with the same number, so that anyone can trace a link without pulling at it. Keep copper runs within 100 metres including the patch leads, away from mains cables and fluorescent fittings, and avoid tight bends, staples through the sheath and cables lying where people walk. Fibre is especially sensitive to tight bends, which let light escape, and its end faces must be kept clean.

Between buildings, prefer fibre to copper even over short distances. A copper cable strung between two buildings can carry a surge from a nearby lightning strike into equipment at both ends, and the two buildings' electrical earths may differ; glass carries neither. Test every new run with a cable tester, which checks that each wire reaches the right pin, and keep the results. Where power is unreliable, a small **uninterruptible power supply** for the modem, router and switch keeps the network up through short cuts and shields the equipment from voltage spikes, often the cheapest improvement available.

## Rates, throughput and measurement

Three numbers are easily confused. The **link rate**, such as 100 Mbit/s, is the speed at which bits are placed on one link. **Throughput** is the rate at which data actually arrives end to end. **Goodput** is the part of it that is useful data, after headers and resent packets. A "100 megabit" service delivers less than 100 megabits of files, because of headers, because the provider's capacity is shared among many customers and because the protocols take time to speed up.

When judging a service, measure it at different times of day, over a cable rather than Wi-Fi so that the radio is not the thing being tested, and to more than one destination. A result that is good to a test server inside the provider's network but poor to services abroad points to the international path, not to the line into your building.

## Sharing a medium

A link that can carry data both ways at once is **full duplex**; one that must take turns is **half duplex**. A modern copper Ethernet link between a computer and a switch is full duplex. A radio channel is shared and effectively half duplex: while one device transmits, its neighbours must wait, which is why a crowded Wi-Fi network slows down even when each device has a strong signal. Capacity can also be divided by frequency, by time or, in fibre, by wavelength, giving several users or streams their own share of one physical medium.

| Medium | Typical reach without repeating | Strength | Weakness |
|---|---|---|---|
| Twisted-pair copper | 100 m | Cheap, simple, can carry power | Short distance, interference |
| Multimode fibre | Hundreds of metres | High rates inside buildings | Dearer connections than copper |
| Single-mode fibre | Tens of kilometres and more | Enormous capacity, no interference | Cost of laying and splicing |
| Wi-Fi | Tens of metres indoors | No cables, mobility | Shared, affected by walls |
| Mobile radio | Kilometres | Covers wide areas | Shared, variable rates |
| Satellite | Hemisphere or region | Reaches anywhere | Delay or many satellites |

## The cables under the sea

Most traffic between continents travels through **submarine cables**, bundles of optical fibre laid on the sea floor, which come ashore at **landing stations** and join terrestrial networks. Cameroon connects through several systems: its incumbent operator, Camtel, lists SAT-3/WASC, WACS, NCSCS, SAIL, which runs to Brazil, and Ceiba-2 among its international links.

```diagram
type: flow
caption: The path of a message leaving the country by submarine cable, through several separately operated links.
steps:
  - { label: "Access network", detail: "Mobile or fibre to the provider" }
  - { label: "National backbone", detail: "Fibre between towns" }
  - { label: "Landing station", detail: "On the coast" }
  - { label: "Submarine cable", detail: "Thousands of kilometres under the sea" }
  - { label: "Exchange abroad", detail: "Connects to other networks" }
```

A country with several cables still has a weakness if they share a route or a landing point, or if traffic cannot easily move from one to another when one fails. Terrestrial links to neighbouring countries with their own cables add another kind of diversity.

> [!CASE] The West African cable cuts of March 2024
> On 14 March 2024 several submarine cable systems serving West Africa failed within hours of one another: ACE, SAT-3, WACS and MainOne. The Internet Society reported a suspected underwater rock slide off the coast of Côte d'Ivoire as the cause, and counted thirteen countries affected, Cameroon among them, with effects ranging from slower service to near-total outages in some places. Cables that did not run through the damaged area, and countries with access to them, fared better. Repairs required specialised ships, and the last of the faults was not fixed until May.
>
> The lesson is not that submarine cables are fragile in general; they are usually very reliable. It is that redundancy which shares a location is not independent. Four cables are little better than one if a single event can cut all four. Resilience comes from diversity of routes, landing points and providers, from local exchange points and caches that keep local traffic and popular content in the country, and from organisations planning what they will do when international capacity shrinks.

## Choosing links

For the clinic, the choices follow from the physics. Copper to fixed desks gives reliable full-duplex gigabit links. Wi-Fi serves the waiting room and the tablets that staff carry. The connection to the outside world should be the best wired or fibre service available, with a second, independent path, often a mobile data link from a different provider, for the days when the first fails. Chapter 13 returns to this design. Whatever is chosen, write down where each cable runs, what each provider supplies and how to report a fault to each of them, because this record is worth most on the day that something breaks. Review it whenever anything changes, however small the change seems at the time.

## Exercises

1. Read the label printed along a network cable near you. What category is it, and what speeds and distances does that allow?
2. Using the capacity function, find the signal-to-noise ratio needed to reach 300 Mbit/s in an 80 MHz channel.
3. Recalculate the fibre budget for 60 km with two extra repair splices. Does the link still work with a 3 dB safety margin?
4. A school can choose fibre with occasional cuts from roadworks or a satellite link with 500 ms round trips. What would you recommend for video lessons, and what backup?
5. Find out which providers serve your area and whether their international routes are independent of one another.

## Summary

Bits travel as changes in electrical, optical or radio signals. Bandwidth and noise cap the rate, as Shannon showed. Copper is cheap over short distances, fibre carries vast capacity over long ones and radio gives mobility at the price of sharing and interference. Satellite delay depends on height. Intercontinental traffic depends on submarine cables, and resilience requires routes that cannot all fail together.
