---
title: Packets, Layers and the Internet
summary: What a network is made of, why data travels in packets, where delay comes from and how layers let very different technologies work together.
practice: 90
objectives:
  - Describe the parts of a network and the difference between circuit switching and packet switching.
  - Calculate transmission and propagation delay and say which one limits a given exchange.
  - Explain the layers of the Internet protocol stack and how encapsulation adds headers.
  - Describe how access networks, providers and exchange points together form the Internet.
terms:
  - term: Host
    definition: A device at the edge of a network that sends or receives data, such as a phone, a laptop or a server.
  - term: Packet
    definition: A block of data with addressing information, forwarded independently through a network.
  - term: Protocol
    definition: An agreed set of message formats and rules that lets two parties communicate.
  - term: Latency
    definition: The time it takes for data to travel from sender to receiver.
  - term: Throughput
    definition: The rate at which data actually arrives, often lower than the capacity of the links.
  - term: Encapsulation
    definition: Wrapping data from one layer inside the header, and sometimes trailer, of the layer below.
sources:
  - peterson-davie
  - bonaventure
  - rfc1122
  - chm-arpanet
  - saltzer-1984
quiz:
  - q: Why does the Internet use packet switching rather than reserved circuits?
    options:
      - Packets never get lost.
      - Links are shared on demand, which suits traffic that arrives in bursts.
      - A circuit cannot carry digital data.
      - Packet switching needs no addresses.
    answer: 1
    why: Capacity is not held idle for silent users, at the cost of queues and occasional loss.
  - q: A 1,500-byte packet is sent on a 10 Mbit/s link. About how long does it take to put all its bits on the link?
    options:
      - 1.2 microseconds
      - 1.2 milliseconds
      - 12 milliseconds
      - 1.2 seconds
    answer: 1
    why: Twelve thousand bits divided by ten million bits per second is 0.0012 seconds.
  - q: Which delay depends on the distance between the two ends?
    options:
      - Transmission delay
      - Propagation delay
      - Queueing delay
      - Processing delay
    answer: 1
    why: Signals travel at a finite speed, so longer paths take longer however fast the link.
  - q: Which layer delivers data between programs rather than between machines?
    options:
      - The transport layer
      - The network layer
      - The link layer
      - The physical layer
    answer: 0
    why: Port numbers in the transport header identify the program on each host.
  - q: What happens to a packet's headers as it passes down the stack on the sending host?
    options:
      - Each layer adds its own header around what it received.
      - All layers share one header.
      - Each layer removes the header above.
      - Headers are added only by routers.
    answer: 0
    why: The receiving host removes them in the reverse order.
  - q: A queue at a router's outgoing link is full when another packet arrives. What usually happens?
    options:
      - The sender is told to wait before the packet leaves.
      - The packet is dropped, and a protocol higher up may send it again.
      - The router stores it on disk.
      - The link becomes faster.
    answer: 1
    why: Loss is normal in packet networks, so reliability is built at the ends.
  - q: What is an internet exchange point for?
    options:
      - Selling domain names.
      - Assigning addresses to phones.
      - Letting networks connect to each other and exchange traffic directly.
      - Storing web pages permanently.
    answer: 2
    why: Local exchange keeps local traffic local, which lowers delay and cost.
---

Sanza Clinic, an invented clinic in Bafoussam that runs through this course, has a reception desk, two consulting rooms, a pharmacy, a laboratory and a waiting room. When the receptionist opens a patient's record, a request leaves a laptop, crosses the clinic's own wiring and radio links, and reaches a server, perhaps down the corridor or in a data centre on another continent. The reply comes back in a fraction of a second. This course explains every step of that journey, from the cables and radio waves to the addresses, the protocols and the failures that interrupt them. This chapter gives the overall picture that later chapters fill in.

## What a network is made of

A network is a set of devices that can send data to one another. The devices at its edge, the laptops, phones, printers, cameras and servers that produce and consume data, are called **hosts**. Between them are **links**, which carry signals over copper wire, optical fibre or radio, and **switching devices**, which receive data on one link and send it on another. The two most important switching devices are the **switch**, which moves data within one local network, and the **router**, which moves it between networks. A home "router" usually combines a small switch, a Wi-Fi access point and a router in one box.

Many conversations follow a **client and server** pattern: a client asks, and a server that is always ready answers. A web browser is a client, and the computer holding the clinic's records system is a server. Other applications are **peer to peer**, with participants acting as both, as some file sharing and many video calls do. The words describe roles in a conversation, not kinds of machine; one computer can be a client for one exchange and a server for another.

## Circuits and packets

The old telephone network used **circuit switching**. Before a call began, a path was reserved from one telephone to the other, and a fixed share of each link along it belonged to that call until it ended, whether anyone was speaking or not. The guarantee was excellent and the waste considerable.

The Internet uses **packet switching**. Data is cut into **packets**, each carrying a destination address, and each switching device along the way receives a whole packet and then forwards it on the next link towards its destination. This is called **store and forward**. No capacity is reserved. Packets from many conversations share each link, one at a time.

Sharing on demand works because most traffic is bursty. Someone reading a web page downloads for a moment and then reads for a long time. Suppose thirty-five users share a link of 1 Mbit/s, each needs 100 kbit/s when active, and each is active a tenth of the time. A circuit-switched system could admit only ten of them. With packet switching, all thirty-five can connect, and trouble arises only when more than ten are active at once. How often is that?

```python
from math import comb

users, active, capacity = 35, 0.1, 10
p_more = sum(comb(users, k) * active**k * (1 - active)**(users - k)
             for k in range(capacity + 1, users + 1))
print(f"Chance that more than {capacity} are active: {p_more:.4%}")
```

```text
Chance that more than 10 are active: 0.0424%
```

Fewer than one moment in two thousand. When demand does exceed capacity, packets wait in a **queue** at the router's outgoing link, and if the queue fills, new arrivals are **dropped**. Packet switching trades the guarantee of a circuit for far better use of expensive links, and it relies on protocols at the ends to cope with delay and loss.

## Where delay comes from

The time for a packet to cross one hop has four parts. **Processing delay** is the time a device takes to examine the header and decide where the packet goes, usually a few microseconds. **Queueing delay** is the time spent waiting behind other packets, which can be anything from nothing to many milliseconds. **Transmission delay** is the time to push all the packet's bits onto the link: its length in bits divided by the link's rate. **Propagation delay** is the time the signal takes to travel the length of the link: the distance divided by the speed of the signal, which in copper or fibre is roughly two thirds of the speed of light.

The two that people confuse are transmission and propagation. A faster link reduces transmission delay; it does nothing for propagation delay. Consider a request from Bafoussam to a server in London, taking the path to be about 7,000 kilometres and the access link to be 10 Mbit/s:

```python
packet_bits = 1500 * 8
link_rate = 10_000_000          # bits per second
distance_km = 7_000
signal_km_per_s = 200_000       # roughly two thirds of the speed of light

transmission = packet_bits / link_rate
propagation = distance_km / signal_km_per_s
print(f"transmission {transmission * 1000:.1f} ms")
print(f"propagation  {propagation * 1000:.1f} ms one way")
print(f"round trip   {2 * propagation * 1000:.0f} ms before any processing or queueing")
```

```text
transmission 1.2 ms
propagation  35.0 ms one way
round trip   70 ms before any processing or queueing
```

For one small request, distance dominates: upgrading the clinic's link from 10 to 100 Mbit/s would save about a millisecond of 70. For a large backup, the opposite is true, because transmission time grows with the amount of data while propagation is paid only a few times. The one-way time is often called **latency**, and the time there and back the **round-trip time**, which the tool `ping` measures. The rate at which data actually arrives, the **throughput**, is limited by the slowest link on the path and by the protocols' own behaviour, so it is often well below the advertised speed of the fastest link.

## Protocols

Two devices can exchange data only if they agree on what the bits mean and what to do with them. That agreement is a **protocol**: the format of the messages, the order in which they may be sent and the action to take on receiving each one, including when nothing arrives. When a browser asks for a page, it sends text in the format defined by HTTP; the server answers in the same language, and each knows what a missing answer means.

Internet protocols are written down openly. The Internet Engineering Task Force publishes them as **Requests for Comments**, numbered documents known as RFCs, which anyone can read. The IEEE publishes the standards for Ethernet and Wi-Fi, and other bodies cover mobile networks and the web. Openness is why a phone made by one company can talk to a server running software written by strangers.

## Layers

No single protocol could handle radio signals, find a route across the world and format a web page. Networking is therefore divided into **layers**, each solving one problem and relying on the layer below. The Internet model, described for hosts in RFC 1122 and in most textbooks as five layers, is the one this course uses:

| Layer | Job | Examples | Unit of data |
|---|---|---|---|
| Application | What the programs say to each other | HTTP, DNS, email | Message |
| Transport | Delivery between programs on two hosts | TCP, UDP | Segment or datagram |
| Network | Delivery between hosts across many networks | IP, ICMP | Packet |
| Link | Delivery across one local network or link | Ethernet, Wi-Fi | Frame |
| Physical | Signals on a medium | Copper, fibre, radio | Bits |

An older reference model, OSI, has seven layers, adding session and presentation layers between application and transport. Its numbering survives in speech: network engineers call switches "layer 2" devices and routers "layer 3" devices.

The strength of layering is that a layer can change without the others noticing. The same web page travels over Wi-Fi in the waiting room, over fibre under the sea and over copper in a server rack, because the layers above do not care how the bits move.

## Encapsulation

On the sending host, data passes down the layers, and each adds its own **header**, information the matching layer at the other end will need. The link layer usually adds a trailer too, a checksum that detects damage. The receiver removes them in reverse order.

```diagram
type: layers
caption: A web request wrapped on its way down the stack. Each layer's data contains everything from the layers above.
layers:
  - { label: "Application message", detail: "The HTTP request itself" }
  - { label: "TCP segment", detail: "Ports, sequence numbers", items: ["TCP header", "HTTP request"] }
  - { label: "IP packet", detail: "Source and destination addresses", items: ["IP header", "TCP segment"] }
  - { label: "Ethernet frame", detail: "Local hardware addresses and a checksum", items: ["Frame header", "IP packet", "Checksum"] }
```

Headers cost capacity. A common Ethernet frame carries at most 1,500 bytes of IP packet. With typical headers, the share of bytes that is your actual data is high for large transfers and poor for tiny ones:

```python
def efficiency(data_bytes):
    tcp, ip, ethernet = 20, 20, 18      # 18 = frame header 14 + checksum 4
    return data_bytes / (data_bytes + tcp + ip + ethernet)

for size in (1, 100, 1460):
    print(f"{size:>5} bytes of data: {efficiency(size):.0%} of the frame")
```

```text
    1 bytes of data: 2% of the frame
  100 bytes of data: 63% of the frame
 1460 bytes of data: 96% of the frame
```

Routers along the path look only as far up as the IP header. Switches look only at the frame header. The end hosts alone open everything, a design choice that keeps the middle of the network simple and lets new applications appear without anyone's permission.

## Where reliability belongs

If links can damage data and queues can drop it, who should make sure it arrives? One could try to make every link and router perfectly reliable. The designers of the Internet mostly chose otherwise, following what Jerome Saltzer, David Reed and David Clark later called the **end-to-end argument**: a function such as checking that a file arrived intact can be completely carried out only by the two ends, which know what a correct result looks like, so building it into every step in between cannot replace their check and often is not worth its cost.

A file can be corrupted on a disk, in memory or by a fault in a router, not only on a link. If the receiving program compares a checksum of the whole file with the sender's, it catches all of these. Link-level checks, such as the checksum on each Ethernet frame, are still useful as optimisations, because repairing damage early is cheaper than resending a whole file, but they are not the guarantee. The argument explains much of what follows: IP makes no promise to deliver, TCP adds reliability at the hosts and applications check what matters to them.

## A network of networks

The Internet is not one network. It is tens of thousands of separately run networks that agree to carry each other's traffic. A home or an office connects through an **access network**: mobile data, fibre to the building, a telephone line or a satellite. The access provider connects to larger providers, which sell **transit**, the right to reach the rest of the Internet through them. Networks of similar size often **peer**, exchanging traffic between their own customers without paying each other, frequently at an **internet exchange point**, a shared facility where many networks meet. Large content companies also place servers close to users, so that popular pages and videos need not cross oceans every time.

Geography matters. When two customers of different providers in the same city exchange data through a local exchange point, the packets stay in the country: faster, cheaper and independent of international cables. When there is no local path, they may travel to Europe and back to reach a building down the road. Later chapters return to this, because it shapes both the performance and the resilience of networks in Cameroon and elsewhere.

> [!CASE] "LO": the first message on the ARPANET
> On the evening of 29 October 1969, a student programmer at the University of California, Los Angeles, Charley Kline, tried to log in to a computer at the Stanford Research Institute over the new ARPANET, the research network that preceded the Internet. Bill Duvall, at the other end, was on a telephone line with him to confirm each character. Kline typed L, then O, and the receiving system crashed. The connection was working properly later the same night.
>
> The episode is small, but it holds two lessons that recur throughout networking. The first message failed not in the cables but in the software at one end, which is where many faults still lie. And the engineers had a second channel, the telephone, to see what was happening. Diagnosing a network is far harder when the only way to check it runs through the network itself, a mistake later chapters will meet at a much larger scale.

## The road ahead

The chapters that follow climb the layers. They begin with the physical links and the local networks built from them, then turn to IP addresses and the routing that connects networks into the Internet, to transport protocols and performance, to the names and the web protocols that applications use, and finally to security, troubleshooting and design. Each rests on the picture drawn here: hosts at the edges, packets in the middle and layers that let each part change without breaking the rest.

## Exercises

1. Draw the network you use at home or work: every host, switch, access point and router you can identify, and the link between each pair.
2. Calculate the transmission delay of a 5-megabyte photograph on links of 2 Mbit/s and 50 Mbit/s. Which matters more for this file, the link rate or a distance of 5,000 kilometres?
3. Run `ping` to a website hosted nearby and to one hosted on another continent. Compare the round-trip times with the propagation delay you would expect.
4. For an online video call, say which is worse, occasional packet loss or a long delay, and why.
5. Using the binomial program, find how many users the 1 Mbit/s link could support if more than ten are active less than 1% of the time.

## Summary

A network joins hosts through links and switching devices. The Internet uses packet switching, which shares links on demand at the price of queueing and loss. Delay comes from processing, queueing, transmission and propagation; faster links shorten only transmission. Protocols are open agreements arranged in layers, each wrapping the data of the layer above in its own header. The Internet itself is a network of independently run networks joined by transit, peering and exchange points.
