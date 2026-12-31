---
title: Wi-Fi and Mobile Networks
summary: How radio networks share the air, choose channels and protect traffic, and how mobile networks keep a moving phone connected.
practice: 100
objectives:
  - Choose Wi-Fi channels and place access points to give reliable coverage.
  - Explain how stations share a radio channel and why crowded networks slow down.
  - Compare the protections of open, WPA2 and WPA3 networks and their limits.
  - Describe how cellular networks reuse frequencies and hand a moving phone between cells.
terms:
  - term: Access point
    definition: A device that connects wireless clients to a wired network.
  - term: SSID
    definition: The name of a wireless network that clients see and join.
  - term: CSMA/CA
    definition: The rule by which Wi-Fi stations listen first and wait a random time, to avoid sending at once.
  - term: WPA3
    definition: The current Wi-Fi security certification, which strengthens password-based and enterprise protection.
  - term: Handover
    definition: Passing a mobile phone's connection from one cell to another as it moves.
  - term: Cell
    definition: The area served by one mobile base station or sector.
sources:
  - peterson-davie
  - wfa-wifi7
  - krack
  - certeu-krack
quiz:
  - q: In the 2.4 GHz band, which three channels are usually used because they do not overlap?
    options:
      - 1, 2 and 3
      - 3, 6 and 9
      - 1, 6 and 11
      - 2, 4 and 8
    answer: 2
    why: Channels 5 numbers apart are far enough in frequency to avoid overlapping.
  - q: Why does Wi-Fi wait a random time before sending on a busy channel?
    options:
      - To save battery only.
      - Because the access point is slow.
      - So that stations waiting for the same moment are unlikely to start at once.
      - To encrypt the data.
    answer: 2
    why: A station cannot reliably detect a collision while transmitting, so it tries to avoid one.
  - q: A network's signal is strong but very slow in a crowded hall. What is the likely reason?
    options:
      - The cables are too short.
      - The password is too long.
      - Strong signals always mean slow links.
      - Many stations share the same airtime, and each must wait.
    answer: 3
    why: Radio capacity is shared by everyone on the channel.
  - q: What is a weakness of a shared WPA2 password in a café?
    options:
      - It cannot be typed on phones.
      - Anyone who knows it and captures a device's connection can derive its keys.
      - It prevents the access point from working.
      - It makes the radio signal weaker.
    answer: 1
    why: WPA3's handshake is designed so that knowing the password does not reveal other users' session keys.
  - q: What did the KRACK attack exploit?
    options:
      - Weak default administrator passwords.
      - The 2.4 GHz channel numbers.
      - An error in the DNS.
      - A flaw in how the WPA2 handshake installed keys, which could be replayed.
    answer: 3
    why: Patches to clients and access points closed the flaw without new passwords.
  - q: Why can mobile operators reuse the same frequencies in different places?
    options:
      - Phones use different passwords.
      - Cells far enough apart do not interfere significantly with each other.
      - Radio waves never travel far.
      - Each phone has its own cable.
    answer: 1
    why: Reuse is what lets a limited spectrum serve millions of users.
  - q: A clinic relies on mobile data as a backup link. What should it check?
    options:
      - That the backup is never tested.
      - That both links use the same mast and provider.
      - That the backup uses a different provider and infrastructure from the main link, and has enough data allowance.
      - That the phone is switched off.
    answer: 2
    why: A backup that shares the same failure is no backup.
---

The receptionist at Sanza Clinic types on a wired computer, but the nurses carry tablets, patients wait with their phones and the laboratory's results sometimes arrive over the mobile network. Radio has become the last step to most devices. It is convenient and harder to predict than a cable: the medium is shared, walls absorb signals, neighbours interfere and anyone nearby can hear. This chapter explains how Wi-Fi and mobile networks cope, and what that means for planning and security.

## The Wi-Fi family

Wi-Fi is the set of technologies standardised as IEEE 802.11 and certified by the Wi-Fi Alliance, which tests that products from different makers work together. Successive generations have raised rates and, more importantly, efficiency in crowded places.

| Generation | Standard | Bands | Introduced |
|---|---|---|---|
| Wi-Fi 4 | 802.11n | 2.4 and 5 GHz | 2009 |
| Wi-Fi 5 | 802.11ac | 5 GHz | 2013 |
| Wi-Fi 6 and 6E | 802.11ax | 2.4, 5 and 6 GHz | 2019 to 2021 |
| Wi-Fi 7 | 802.11be | 2.4, 5 and 6 GHz | 2024 |

Devices and access points negotiate the best features both support, so an old phone still works on a new network, at its own speed. A network's name is its **SSID**; the access point announces it in regular beacon messages.

## Bands and channels

The 2.4 GHz band reaches further and passes through walls better, but it is narrow and crowded, shared with Bluetooth devices, cordless equipment and even microwave ovens. The 5 GHz and 6 GHz bands offer many more channels and much wider ones, over shorter ranges. Where the rules of a country permit, the 6 GHz band adds a large block of clean spectrum.

Each band is divided into **channels**. In 2.4 GHz, channel centres are 5 MHz apart, while a transmission occupies about 20 MHz, so neighbouring channel numbers overlap:

```python
def centre_mhz(channel):
    return 2407 + 5 * channel

def overlaps(a, b, width=20):
    return abs(centre_mhz(a) - centre_mhz(b)) < width

for other in (2, 4, 6, 11):
    print(f"channels 1 and {other:>2}: {'overlap' if overlaps(1, other) else 'separate'}")
```

```text
channels 1 and  2: overlap
channels 1 and  4: overlap
channels 1 and  6: separate
channels 1 and 11: separate
```

That is why installations use channels 1, 6 and 11. Two networks on the same channel take turns politely; two on overlapping channels interfere, which is usually worse. A neighbouring access point on channel 3 harms those on both 1 and 6.

## Sharing the air

A radio cannot hear a weak signal while it is shouting itself, so Wi-Fi cannot detect collisions as early Ethernet did. Instead it uses **carrier sense multiple access with collision avoidance**: a station listens before sending, and if the channel is busy it waits until it is free and then counts down a random number of short slots before transmitting. The receiver acknowledges each frame; silence means the sender tries again with a longer random wait. When two stations cannot hear each other but both reach the access point, the **hidden terminal** problem, they may still collide, and an optional exchange of request and permission frames reserves the air first.

The random wait works well with few stations and less well with many. The chance that the next transmission happens without two stations choosing the same earliest slot can be computed exactly:

```python
def clean(stations, window=16):
    # probability that exactly one station picks the smallest slot
    return sum(stations * (1 / window) * ((window - 1 - k) / window) ** (stations - 1)
               for k in range(window))

for n in (2, 5, 15, 40):
    print(f"{n:>2} stations: {clean(n):.0%} chance of a clean transmission")
```

```text
 2 stations: 94% chance of a clean transmission
 5 stations: 85% chance of a clean transmission
15 stations: 60% chance of a clean transmission
40 stations: 22% chance of a clean transmission
```

Real Wi-Fi widens the window after failures, which helps, but the lesson stands: airtime is shared, and each extra active device leaves less for the others. A slow or distant device also takes longer to send each frame, slowing everyone on its channel. Wi-Fi 6 and later divide the channel more finely so that the access point can serve several small transfers at once.

## Planning for a crowd

The headline rate of an access point, such as several gigabits, is the best its radios can do under ideal conditions, with several antennas and a device close by. What users share in practice is far less. Plan from demand: if thirty devices each need 3 Mbit/s for video, that is 90 Mbit/s of useful throughput, which one access point may manage in a quiet room and will not manage in a hall full of distant phones. Capacity grows by adding access points on separate channels, using the 5 and 6 GHz bands where devices support them and connecting heavy, fixed equipment by cable so that it stops competing for air.

## Coverage and placement

Signal strength is measured in decibels relative to a milliwatt, negative numbers where closer to zero is stronger. As a rough guide, around −50 dBm is excellent, −67 dBm is comfortable for voice and video calls, and below −80 dBm connections become unreliable. Walls of brick or concrete, metal cabinets, mirrors and water, including crowds of people, all weaken signals.

Place access points where the users are, high and in the open, rather than hidden in a cupboard at one end of the building. More access points at lower power usually serve better than one shouting from a corner, provided neighbouring ones use different channels and each is connected back to the switch by cable. A **mesh** system, whose units relay to one another by radio, is easier to install where cabling is impossible, but each relay hop uses airtime. Walking the building with a phone app that shows signal strength reveals dead spots before users do.

## Security on the air

Anyone within range can receive radio, so encryption is essential. **Open** networks send traffic unprotected unless higher layers encrypt it. The original **WEP** protection was broken early and must never be used. **WPA2** with a shared password is widely used and reasonably strong with a long, random password, but an attacker who captures a device's connection can try guesses offline, and anyone who knows the password can decrypt others' sessions if they capture them from the start. **WPA3** replaces the password exchange with a method that resists offline guessing and keeps each session's keys private even from others who know the password. For organisations, the **enterprise** mode gives each user their own credentials through 802.1X, so that one departure does not mean changing everyone's password.

Guests should be on a separate network that can reach the Internet and nothing internal, as in chapter 3. A captive portal page that asks for agreement or a code is not encryption.

> [!CASE] KRACK, 2017
> In October 2017 the researcher Mathy Vanhoef published key reinstallation attacks against WPA2. The protocol's four-step handshake, which sets up the encryption keys, allowed an attacker within range to replay one of its messages and make a device install a key it was already using, resetting counters that must never repeat. Depending on the configuration, traffic could then be decrypted and in some cases forged. The flaw was in the standard itself, so it affected products from many makers; the researcher reported that Linux and Android 6.0 or later were especially exposed.
>
> Because the problem lay in how implementations handled repeated messages, software updates fixed it without changing the standard's passwords or replacing hardware. The episode shows why devices that no longer receive updates, common among old phones and cheap access points, are a lasting risk, and why encrypting at higher layers, as HTTPS does, still matters on a protected network.

## Setting up an access point

A new access point arrives with default settings that are not safe or efficient. Change the administrator password, which is different from the network password, and update the firmware. Turn off **Wi-Fi Protected Setup**, a convenience feature whose numeric code can be guessed. Choose WPA3, or WPA2 and WPA3 together while older devices remain, with a long passphrase of several unrelated words. Create the guest network with its own VLAN and isolate guests from one another. Let the equipment choose channels automatically at first, then check the result, and reduce transmit power where neighbouring access points overlap heavily, which encourages devices to move to the nearest one.

Record where each access point is, how it is powered and what it serves. Access points mounted on ceilings are forgotten until they fail, often years after anyone last updated them, and a map with their names makes the difference between a quick fix and a search.

## Mobile networks

A mobile operator covers territory with **cells**, each served by a base station, often with several antennas facing different directions. Frequencies are scarce and licensed, so operators reuse them in cells far enough apart not to interfere, and add smaller cells where demand is heavy. As a phone moves, the network measures signals and performs a **handover** to a better cell, keeping calls and connections alive. The SIM card holds a secret key that lets the network verify the subscriber and set up encryption over the radio.

Generations matter to what the link can do. Second-generation networks carry voice, text messages and **USSD** menus, the short codes on which much mobile money still depends, because they work on any phone without data. Third and especially fourth generation (LTE) made mobile broadband ordinary. Fifth generation adds higher rates, lower delay under good conditions and support for very many devices, though coverage in many places is still partial. A phone moves between them automatically, so the same application may run fast in one street and crawl in the next.

```diagram
type: flow
caption: The path from a phone on mobile data to a server on the Internet.
steps:
  - { label: "Phone", detail: "Authenticated by its SIM" }
  - { label: "Base station", detail: "Radio link in a cell" }
  - { label: "Backhaul", detail: "Fibre or microwave to the core" }
  - { label: "Core network", detail: "Addresses, billing, policy" }
  - { label: "Internet", detail: "Through exchange and transit links" }
```

Mobile operators often give many subscribers a shared public address, a practice explained in chapter 11, which means a phone usually cannot be reached from outside unless it starts the conversation. Latency and speed vary with signal, load and movement, and data allowances make large backups costly.

## Other radio links

Not all wireless is Wi-Fi or mobile. **Bluetooth** connects devices over a few metres, such as headsets and card readers. **Point-to-point** radio links with directional antennas can join two buildings a few kilometres apart where laying fibre is impractical, needing a clear line of sight between them. Low-power wide-area technologies such as **LoRaWAN** carry tiny amounts of data from sensors over long distances on small batteries, useful for water meters or cold-storage temperature monitors. Each trades data rate, range, power and cost differently; choose by the data the application actually needs.

## A second path

For many small organisations, a mobile router is the practical backup when fibre fails, or the only link where no cable reaches. Choose a different provider from the main line, check signal strength at the place the router will sit, move it near a window if needed, and watch the allowance: a single cloud photo backup can consume a month's data in an afternoon. Test the backup by disconnecting the main line on a quiet day. A backup that has never carried traffic is an assumption.

Decide in advance what the backup is for. A mobile link may comfortably carry patient record lookups, payments and messages, and fail entirely under video calls and large file synchronisation. Many routers can switch to the backup automatically and limit which devices or applications may use it, which protects the allowance. When the main line returns, check that traffic moves back; a network left quietly running on mobile data is often discovered only when the bill arrives. The same thinking applies at home: know what you would do, and what it would cost, if your usual connection stopped working for a whole week, and whom you would need to tell. Writing the answer on one page takes a quarter of an hour and saves much confusion when the day comes.

## Exercises

1. Use a Wi-Fi analyser app to list nearby networks and their channels. Which channel would you choose for a new access point, and why?
2. Change the channel overlap program to check 40 MHz wide channels. What happens in the 2.4 GHz band?
3. Extend the backoff calculation to a window of 64 slots. How does the result for 40 stations change?
4. Plan coverage for a two-floor clinic with concrete floors: number and placement of access points, channels and networks.
5. Explain to a café owner why a single printed Wi-Fi password is a weak protection, and what to do instead.

## Summary

Wi-Fi shares radio channels among nearby stations using carrier sensing and random waits, so airtime is the scarce resource. Channels 1, 6 and 11 avoid overlap in 2.4 GHz; higher bands give more room over shorter distances. Use WPA3 where possible, keep guests apart and update devices. Mobile networks reuse frequencies in cells and hand phones between them, and make a valuable independent backup when tested.
