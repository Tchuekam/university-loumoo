---
title: Ethernet, Switches and VLANs
summary: How devices on a local network find each other, how switches learn where to send frames, why loops are dangerous and how one network is divided into several.
practice: 100
objectives:
  - Read the fields of an Ethernet frame and recognise the kinds of MAC address.
  - Explain how a switch learns addresses, forwards frames and floods unknown destinations.
  - Explain why loops cause broadcast storms and how spanning tree prevents them.
  - Plan VLANs that separate groups of devices on shared equipment.
terms:
  - term: MAC address
    definition: A 48-bit address built into a network interface, used to deliver frames on a local network.
  - term: Frame
    definition: The unit of data at the link layer, with source and destination addresses and an error check.
  - term: Switch
    definition: A device that forwards frames between its ports according to their destination MAC addresses.
  - term: Broadcast domain
    definition: The set of devices that receive each other's broadcast frames.
  - term: VLAN
    definition: A virtual local network, a separate broadcast domain sharing physical equipment with others.
  - term: Spanning tree
    definition: A protocol that blocks redundant links so that a switched network has no loops.
sources:
  - peterson-davie
  - ieee-8021q
  - berinato-2003
quiz:
  - q: A switch receives a frame for a MAC address it has never seen. What does it do?
    options:
      - Drops it.
      - Sends it to the router only.
      - Floods it out of every other port in the same VLAN.
      - Returns it to the sender.
    answer: 2
    why: The reply will teach the switch where that address is.
  - q: How does a switch learn which port leads to a device?
    options:
      - From the source address of frames arriving on that port.
      - From the destination address.
      - From a list typed by the administrator only.
      - By asking the internet provider.
    answer: 0
    why: Every frame received shows where its sender can be reached.
  - q: Which destination address reaches every device on the local network?
    options:
      - 00:00:00:00:00:00
      - 127.0.0.1
      - 192.168.1.1
      - ff:ff:ff:ff:ff:ff
    answer: 3
    why: This is the Ethernet broadcast address.
  - q: Why is a loop between switches so destructive?
    options:
      - It halves the link speed.
      - Frames have no hop limit, so broadcasts can circulate and multiply indefinitely.
      - MAC addresses change.
      - It only affects printers.
    answer: 1
    why: Without spanning tree, a single broadcast can saturate the network.
  - q: What must connect two VLANs so that their devices can communicate?
    options:
      - A second cable between the same switches.
      - A router or a switch with routing.
      - A longer MAC address.
      - Nothing, since VLANs share frames.
    answer: 1
    why: A VLAN is a separate network, so traffic between VLANs is routed.
  - q: What does the frame check sequence allow a receiver to do?
    options:
      - Decrypt the frame.
      - Find the sender's name.
      - Detect that a frame was damaged and discard it.
      - Route the frame across the Internet.
    answer: 2
    why: Damaged frames are dropped, and higher layers arrange retransmission if needed.
  - q: Why do recent phones often use a different, random MAC address on each network?
    options:
      - To make it harder to track the owner across places.
      - Because the standard forbids fixed addresses.
      - To increase the speed.
      - To avoid needing IP addresses.
    answer: 0
    why: A fixed hardware address could identify a device wherever it goes.
---

The clinic's reception laptop, its printer and its records server are connected to the same switch. When the receptionist prints a form, the data never leaves the building: it travels across the **local area network**, or LAN, in small units called frames, directed by hardware addresses. The dominant technology for wired local networks is **Ethernet**, devised at Xerox's research centre in the 1970s, standardised by the IEEE as 802.3 and since developed from 10 Mbit/s over a shared cable to many gigabits over dedicated links. Its frames and addresses are also the basis of Wi-Fi.

## Hardware addresses

Every network interface has a **MAC address**, short for media access control, 48 bits long and usually written as six pairs of hexadecimal digits, such as `3c:22:fb:4a:91:d7`. Manufacturers buy blocks of addresses, so the first half of a factory-assigned address identifies the maker. Two bits of the first byte carry meaning: one marks group addresses, sent to many devices at once, and another marks addresses chosen locally rather than by the manufacturer.

```python
def describe(mac):
    first = int(mac.split(":")[0], 16)
    if mac == "ff:ff:ff:ff:ff:ff":
        return "broadcast: every device on the LAN"
    if first & 0b01:
        return "multicast: a group of devices"
    if first & 0b10:
        return "locally administered, possibly randomised"
    return "unicast, assigned by the manufacturer"

for mac in ["3c:22:fb:4a:91:d7", "ff:ff:ff:ff:ff:ff", "01:00:5e:00:00:fb", "da:a1:19:3b:02:11"]:
    print(f"{mac}  {describe(mac)}")
```

```text
3c:22:fb:4a:91:d7  unicast, assigned by the manufacturer
ff:ff:ff:ff:ff:ff  broadcast: every device on the LAN
01:00:5e:00:00:fb  multicast: a group of devices
da:a1:19:3b:02:11  locally administered, possibly randomised
```

The last kind matters for privacy. Because a factory address is permanent, a shop or a transport network that records the addresses of passing phones could follow a person from place to place. Modern phones therefore often present a random, locally administered address, typically a different one for each wireless network.

## The frame

An Ethernet frame begins with a short synchronisation pattern, then carries the destination address, the source address, a two-byte **EtherType** saying what is inside, the payload of 46 to 1,500 bytes and a four-byte **frame check sequence** computed from the contents.

| Field | Bytes | Purpose |
|---|---|---|
| Destination MAC | 6 | Who should receive the frame |
| Source MAC | 6 | Who sent it, which switches learn from |
| EtherType | 2 | The protocol inside, such as IPv4, ARP or IPv6 |
| Payload | 46 to 1,500 | The packet being carried |
| Frame check sequence | 4 | Detects damage in transit |

The check is a **cyclic redundancy check**. The receiver recalculates it and discards the frame if the values differ. It catches accidental damage extremely well, though it offers no protection against deliberate tampering, since an attacker can simply recompute it. Python's `zlib` uses the same polynomial, which shows how a single altered character changes the result:

```python
import zlib

payload = b"Pay supplier: 250000 XAF"
damaged = b"Pay supplier: 950000 XAF"
for data in (payload, damaged):
    print(data.decode(), f"-> {zlib.crc32(data):08x}")
```

```text
Pay supplier: 250000 XAF -> 0b32ed7d
Pay supplier: 950000 XAF -> f3d2168a
```

## How a switch learns

A switch has a number of ports, each connected to a device or to another switch. It keeps a table recording, for each MAC address it has seen, the port behind which that address lives. It builds the table by itself, from the **source** address of every frame that arrives. When a frame's destination is in the table, the switch sends it out of that one port. When it is not, or when the frame is a broadcast, the switch **floods** it: sends it out of every port except the one it came in on.

```python
class Switch:
    def __init__(self, ports):
        self.ports = ports
        self.table = {}

    def receive(self, port, source, destination):
        self.table[source] = port                      # learn where the sender is
        if destination in self.table and destination != "broadcast":
            out = [self.table[destination]]
        else:
            out = [p for p in self.ports if p != port]   # flood
        print(f"in {port}: {source} -> {destination}: out {out}")

sw = Switch(ports=[1, 2, 3, 4])
sw.receive(1, "laptop", "server")      # server not yet known
sw.receive(3, "server", "laptop")      # learned from the first frame
sw.receive(1, "laptop", "server")
sw.receive(2, "printer", "broadcast")
```

```text
in 1: laptop -> server: out [2, 3, 4]
in 3: server -> laptop: out [1]
in 1: laptop -> server: out [3]
in 2: printer -> broadcast: out [1, 3, 4]
```

After the first exchange, traffic between the laptop and the server touches only their two ports, leaving the others free. Entries expire after a few minutes of silence, so that a device moved to another port is found again. The table has a limited size; an attacker who floods a switch with frames from invented addresses can fill it and force it to flood ordinary traffic, where others may listen. Managed switches can limit how many addresses each port may use.

## Speed, duplex and forwarding

When two Ethernet interfaces are connected, they **negotiate** the fastest speed both support and whether the link is full duplex. Negotiation normally just works; problems arise when one end is configured by hand and the other is left automatic, which can leave one side full duplex and the other half, producing a link that works badly under load rather than failing outright. A gigabit device that reports a 100 Mbit/s link usually points to a damaged cable or connector, since the faster speed needs all four pairs.

Most switches receive a whole frame, check it and then forward it, which is why a damaged frame goes no further. Some very low latency switches begin forwarding as soon as they have read the destination address, at the cost of passing on damaged frames. Modern switches can usually forward at the full rate of all their ports at once, so within one switch, traffic between one pair of ports rarely slows another pair.

## Broadcasts and their domain

Some messages must reach everyone because the sender does not yet know whom to ask. A device joining the network asks, to all, for an address; a device that knows another's IP address but not its MAC address asks everyone who has it, using the protocol ARP, described in chapter 5. Every device that receives a broadcast must process it. The set of devices that receive each other's broadcasts is a **broadcast domain**, normally bounded by a router. A broadcast domain with hundreds of chatty devices wastes capacity and spreads problems widely.

## Attacks on the local network

The local network trusts its members more than it should. ARP accepts replies that nobody asked for, so a hostile device can claim to be the router and have others send their traffic through it, a technique called **ARP spoofing**. A rogue device can also hand out addresses, pointing victims to a false router or name server. Encryption at higher layers limits the damage, since the attacker then sees little of the content, but it can still block or redirect traffic.

Managed switches offer defences: limiting the addresses allowed on each port, accepting address assignments only from the real server's port, checking ARP messages against those assignments, and requiring devices to authenticate before the port carries any traffic, using the IEEE 802.1X standard. Unused ports should be switched off. None of these replaces keeping the network's cabinets locked and visitors on their own segment.

## Loops and spanning tree

Networks often need spare links, so that a failed cable does not cut off a floor. But two paths between switches form a loop, and Ethernet frames carry no hop count that would eventually stop them. A single broadcast entering a loop is forwarded round and round, copied onto every other port at each pass, while the switches' address tables flap as the same source appears on different ports. Within seconds the links can be saturated: a **broadcast storm**.

The **spanning tree protocol** prevents this. Switches exchange messages, elect one of them as the **root**, work out the best path from each switch to the root and block the ports that would create loops. If an active link fails, a blocked port is opened. The original protocol could take tens of seconds to recover; the rapid version used today is far quicker. The protections work only if they are enabled and configured, and an unmanaged switch plugged into two wall sockets by a helpful visitor can still cause havoc where they are not.

> [!CASE] Beth Israel Deaconess Medical Center, 2002
> On 13 November 2002 the network of a large teaching hospital in Boston began to fail. Over the following four days it crashed repeatedly, and staff went back to paper records and runners carrying results. CIO magazine's account, based on interviews with the chief information officer, John Halamka, traced the problem to spanning tree on a network that had grown far beyond the design it was built for: traffic circulated in loops, and the switches spent their effort recalculating paths instead of forwarding data. Moving large files had pushed an already fragile network over the edge. Turning equipment off and on could not fix a structural fault.
>
> Recovery meant rebuilding the core of the network with routed boundaries, which stop a problem in one part from spreading to the whole. The episode is a standard warning about growth without design: each added switch and link seemed harmless, no one held a current map, and the first sign that the limits had been passed was a failure of the whole system at once.

## Virtual networks

A **virtual LAN**, or VLAN, divides one physical set of switches into several separate networks. Each port belongs to a VLAN, and frames are forwarded and flooded only within it. Devices in different VLANs cannot reach each other except through a router, where rules can be applied. Links that carry several VLANs between switches, called **trunks**, add a four-byte tag, defined in the IEEE 802.1Q standard, to each frame to say which VLAN it belongs to. The tag's identifier field allows a little over four thousand VLANs.

```diagram
type: tree
caption: The clinic's network divided into VLANs on two switches joined by a trunk, with the router connecting them under rules.
root:
  label: Router and firewall
  detail: "Routes between VLANs, applying rules"
  children:
    - label: Staff VLAN 10
      detail: "Reception and consulting room computers"
    - label: Clinical VLAN 20
      detail: "Records server and laboratory machine"
    - label: Devices VLAN 30
      detail: "Printers and cameras"
    - label: Guest VLAN 40
      detail: "Waiting room Wi-Fi, internet only"
```

Patients on the guest network cannot then reach the records server, even though their Wi-Fi access point hangs from the same switch. A camera with a weakness cannot attack the laptops directly. Broadcasts from one group no longer disturb the others. VLANs are a standard, inexpensive way of **segmentation**, returned to in chapter 11.

## Finding faults on a local network

Start at the bottom. Is the link light on at both ends? Is the speed what you expect? Has anything been moved or plugged in recently? A managed switch's statistics show errors on each port, which point to a bad cable or interface, and its address table shows where each device is actually connected, which is often not where the diagram says.

| Symptom | Likely cause at this layer |
|---|---|
| One device has no connection | Cable, port, interface or a disabled port |
| One device is slow | Poor cable negotiating a low speed, or a duplex mismatch |
| Everyone is slow and lights flash constantly | A loop causing a broadcast storm |
| Devices lose and regain connection | Spanning tree changes, or a failing switch or power supply |
| A device cannot reach another in the building | Different VLANs without a route or a rule permitting it |

When a storm is suspected, unplugging links between switches one at a time, starting with the most recently added, finds the loop. Recording what changed and when turns a two-hour search into a two-minute one.

## Choosing equipment

An **unmanaged** switch forwards frames and nothing more, which suits a small office with one group of users. A **managed** switch adds VLANs, spanning tree settings, port limits, traffic statistics and remote administration, at a higher price, and is worth it wherever security or troubleshooting matter. Many switches supply power over Ethernet to access points and cameras. Two ports between switches can be **aggregated** into one faster, redundant link. Whatever the equipment, keep a diagram showing which port leads where and which VLAN it belongs to; without one, every fault begins with guesswork.

Before buying, count the ports needed today and allow room for growth, check how much power the switch can supply to access points and cameras in total rather than per port, and see whether the maker still publishes security updates for the model. Cheap equipment that is never updated becomes a weakness. In a rack or cabinet, keep switches ventilated and labelled, record their configurations somewhere safe and change the default administrator password before anything else is connected. A spare switch already configured can turn a day without a network into a quarter of an hour.

## Exercises

1. Find the MAC addresses of two of your devices. What does the first byte say about each?
2. Extend the switch program so that entries expire after a number of frames without being seen, and show a device that moves from port 1 to port 4.
3. Draw a loop between three switches and follow a single broadcast frame through two rounds. How many copies exist after each?
4. A school has computer labs, an administration office, guest Wi-Fi and security cameras on four switches. Plan the VLANs and the traffic each may send to the others.
5. Why does a broadcast storm affect devices that are not part of the conversation that started it?

## Summary

Devices on a local network exchange frames addressed with 48-bit MAC addresses and checked for damage. Switches learn which port leads to each address and flood what they do not know. Broadcasts reach a whole domain. Loops can cause storms, which spanning tree prevents by blocking spare links. VLANs split one set of equipment into separate networks joined only through a router.
