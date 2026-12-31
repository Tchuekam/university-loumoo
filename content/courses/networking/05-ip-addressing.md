---
title: IP Addresses and Subnets
summary: How IPv4 and IPv6 addresses work, how to divide a network into subnets and how devices obtain addresses and find their neighbours.
practice: 150
objectives:
  - Read IPv4 addresses with prefix lengths and calculate network ranges and host counts.
  - Divide an address block into subnets that match a plan.
  - Explain private addresses, DHCP and ARP and how a host decides where to send a packet.
  - Read IPv6 addresses and describe the main differences from IPv4.
terms:
  - term: Prefix length
    definition: The number of leading bits of an address that identify the network, written after a slash.
  - term: Subnet
    definition: A block of addresses that share a prefix and belong to one local network.
  - term: Default gateway
    definition: The router a host sends packets to when the destination is outside its own subnet.
  - term: DHCP
    definition: The protocol by which a device obtains an address and settings automatically when it joins a network.
  - term: ARP
    definition: The protocol that finds the MAC address belonging to an IPv4 address on the local network.
  - term: Private address
    definition: An address from a range reserved for use inside networks and not routed on the public Internet.
sources:
  - peterson-davie
  - rfc791
  - rfc1918
  - rfc4632
  - rfc2131
  - rfc826
  - rfc8200
  - python-ipaddress
  - nro-2011
  - afrinic-2020
quiz:
  - q: How many usable host addresses does a /24 IPv4 subnet have?
    options:
      - "256"
      - "254"
      - "255"
      - "24"
    answer: 1
    why: The first address names the network and the last is the broadcast address.
  - q: Which address is private?
    options:
      - 8.8.8.8
      - 41.202.0.1
      - 192.168.10.5
      - 1.1.1.1
    answer: 2
    why: 192.168.0.0/16 is one of the three ranges reserved for private networks.
  - q: A host at 192.168.10.20/26 wants to reach 192.168.10.90. What does it do?
    options:
      - Sends to its default gateway, since 90 is in a different /26.
      - Sends directly with ARP, since they share a /24.
      - Broadcasts the packet to the whole Internet.
      - Drops the packet.
    answer: 0
    why: The /26 containing .20 runs from .0 to .63, so .90 is outside it.
  - q: What does a device use if DHCP gets no answer on an IPv4 network?
    options:
      - Its MAC address as the IP address.
      - The router's address.
      - 127.0.0.1 for all traffic.
      - A self-assigned link-local address in 169.254.0.0/16.
    answer: 3
    why: Seeing a 169.254 address is a sign that no DHCP server replied.
  - q: What does ARP do?
    options:
      - Encrypts packets.
      - Assigns IP addresses.
      - Finds the MAC address for an IPv4 address on the local network.
      - Finds the route to another continent.
    answer: 2
    why: Frames need a hardware address even when packets carry an IP address.
  - q: How long is an IPv6 address?
    options:
      - 32 bits
      - 48 bits
      - 128 bits
      - 256 bits
    answer: 2
    why: The much larger space removes the scarcity that shaped IPv4.
  - q: What happened to AFRINIC's supply of IPv4 addresses in January 2020?
    options:
      - It ran out completely.
      - It doubled.
      - It was replaced by IPv6.
      - It entered the final phase of its exhaustion policy, with only small blocks available.
    answer: 3
    why: Networks could then obtain only limited amounts of new IPv4 space.
---

A MAC address identifies a piece of equipment. It does not say where that equipment is, any more than a serial number says where a phone is. To deliver data across the world, networks need addresses that are organised by location, so that a router can tell from the first part of an address which direction to send it. These are **IP addresses**, assigned according to where a device is connected. This chapter covers how they are written and divided, how devices obtain them and how a host decides where to send each packet.

## IPv4 addresses

An **IPv4** address is 32 bits, written for people as four numbers from 0 to 255 separated by dots, each representing eight bits. The address of the clinic's records server might be 192.168.20.10:

```python
import ipaddress

address = ipaddress.ip_address("192.168.20.10")
print(".".join(f"{int(part):08b}" for part in str(address).split(".")))
print(int(address))
```

```text
11000000.10101000.00010100.00001010
3232240650
```

Addresses are organised hierarchically. The leading bits identify a network and the remaining bits a host within it. How many bits belong to the network is given by the **prefix length**, written after a slash: in 192.168.20.0/24 the first 24 bits are the network, leaving 8 for hosts. The older **subnet mask** notation expresses the same thing: /24 is 255.255.255.0. This flexible scheme is called classless inter-domain routing, or **CIDR**, and it lets blocks be any power of two in size and combined into larger blocks in routing tables.

## Ranges and host counts

Within a subnet, the first address, with all host bits zero, names the network, and the last, with all host bits one, is the **broadcast address** that reaches every host on it. The addresses between are available to devices, including one for the router.

```python
import ipaddress

for text in ("192.168.20.0/24", "192.168.20.64/26", "10.4.0.0/22"):
    net = ipaddress.ip_network(text)
    hosts = net.num_addresses - 2
    print(f"{text:18} mask {str(net.netmask):15} range {net[1]} - {net[-2]}  ({hosts} hosts)")
```

```text
192.168.20.0/24    mask 255.255.255.0   range 192.168.20.1 - 192.168.20.254  (254 hosts)
192.168.20.64/26   mask 255.255.255.192 range 192.168.20.65 - 192.168.20.126  (62 hosts)
10.4.0.0/22        mask 255.255.252.0   range 10.4.0.1 - 10.4.3.254  (1022 hosts)
```

Each bit added to the prefix halves the block. Knowing a few sizes by heart makes planning quick:

| Prefix | Addresses | Usable hosts | Typical use |
|---|---|---|---|
| /30 | 4 | 2 | A link between two routers |
| /28 | 16 | 14 | A few servers or printers |
| /26 | 64 | 62 | A small department |
| /24 | 256 | 254 | A typical office network |
| /22 | 1,024 | 1,022 | A large guest Wi-Fi |

## Planning subnets

A block can be divided into smaller ones by lengthening the prefix. To give each of the clinic's four VLANs its own subnet inside 192.168.20.0/24, split it into four /26 blocks:

```python
import ipaddress

block = ipaddress.ip_network("192.168.20.0/24")
names = ["staff", "clinical", "devices", "guest"]
for name, subnet in zip(names, block.subnets(new_prefix=26)):
    print(f"{name:9} {str(subnet):18} gateway {subnet[1]}")
```

```text
staff     192.168.20.0/26    gateway 192.168.20.1
clinical  192.168.20.64/26   gateway 192.168.20.65
devices   192.168.20.128/26  gateway 192.168.20.129
guest     192.168.20.192/26  gateway 192.168.20.193
```

Good plans leave room to grow and follow a pattern that people can remember. Private space is plentiful, so many designers give each VLAN a whole /24 and match the third number to the VLAN, such as 10.20.10.0/24 for VLAN 10, which makes addresses self-explanatory. Guest networks may need far more addresses than the number of chairs suggests, because phones that have left still hold addresses until their leases expire.

## Why hierarchy helps routers

Because addresses are grouped by location, a router far away need not know about every subnet. Neighbouring blocks can be announced as one shorter prefix, called **aggregation** or supernetting:

```python
import ipaddress

floors = [ipaddress.ip_network(f"10.8.{n}.0/24") for n in range(4)]
print(list(ipaddress.collapse_addresses(floors)))
```

```text
[IPv4Network('10.8.0.0/22')]
```

Four office subnets become one route, 10.8.0.0/22. Providers do the same with thousands of customer blocks, which keeps the routing tables of the Internet far smaller than they would otherwise be. It works only when blocks are allocated in an orderly way, which is why planners reserve neighbouring ranges for sites that sit behind the same router, even before they all exist.

## Variable-length subnets

Subnets need not be equal. A clinic might need sixty addresses for staff devices, twenty for clinical equipment, ten for printers and cameras and two hundred for guests. Allocate the largest first, so that each block starts on a boundary of its own size: a /24 for guests, then a /26 for staff, a /27 for clinical equipment and a /28 for printers and cameras. This technique, **variable-length subnet masking**, wastes far less than giving every group the same size. Write the plan as a table with each block's purpose, VLAN number, gateway, address range for automatic assignment and range for fixed addresses, and keep it with the network diagram. A plan that exists only in one person's memory will be broken by the first change that person does not make.

## Private and special addresses

Some ranges are reserved. Three are for **private** networks, defined in RFC 1918: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Anyone may use them inside their own network, and routers on the public Internet do not carry them, so millions of homes use 192.168.1.0/24 without conflict. Other special ranges include 127.0.0.0/8, the **loopback** by which a machine talks to itself; 169.254.0.0/16, **link-local** addresses a device gives itself when nothing else answers; and 100.64.0.0/10, used by providers that share public addresses among customers.

```python
import ipaddress

for text in ("10.20.0.5", "172.31.255.1", "192.168.1.1", "127.0.0.1", "169.254.7.9", "41.202.0.1"):
    a = ipaddress.ip_address(text)
    kind = ("loopback" if a.is_loopback else "link-local" if a.is_link_local
            else "private" if a.is_private else "public")
    print(f"{text:14} {kind}")
```

```text
10.20.0.5      private
172.31.255.1   private
192.168.1.1    private
127.0.0.1      loopback
169.254.7.9    link-local
41.202.0.1     public
```

## Getting an address: DHCP

A phone joining the waiting room Wi-Fi has no address. It asks for one with the **Dynamic Host Configuration Protocol**. The exchange has four messages:

```diagram
type: sequence
caption: A device obtains an address and settings from the DHCP server, often the router.
messages:
  - { from: "Phone", to: "Everyone", label: "Discover: is there a DHCP server?" }
  - { from: "Server", to: "Phone", label: "Offer: you may use 192.168.20.200" }
  - { from: "Phone", to: "Everyone", label: "Request: I accept that offer" }
  - { from: "Server", to: "Phone", label: "Acknowledge: yours for 8 hours, with gateway and DNS server" }
```

The reply gives more than an address: the prefix length, the default gateway, the name servers and the **lease**, how long the address may be used before it must be renewed. Servers, printers and routers usually need fixed addresses, set on the device or, better, reserved in the DHCP server against the device's MAC address, so that all settings are kept in one place.

A device tries to renew its lease when half of it has passed, asking the same server, and only if that fails does it ask any server, later still. This is why a short outage of the DHCP server goes unnoticed, while a long one causes devices to lose addresses one by one over hours. Because discovery messages are broadcasts, which routers do not forward, a network with several subnets needs a DHCP server in each, or a **relay** on the router that passes requests to a central server and says which subnet they came from.

Two DHCP servers on one network, for instance when someone plugs in a home router by its LAN port, hand out conflicting settings and make devices fail at random. Two devices configured by hand with the same address cause a similar confusion, with connections that work for one of them and then the other. Recording fixed addresses in one place, and reserving them in the DHCP server rather than typing them into devices, prevents most of this.

## Finding the neighbour: ARP

To send a packet on an Ethernet or Wi-Fi network, a host must put it in a frame addressed to a MAC address. If it knows only the IPv4 address of the next hop, it broadcasts an **ARP** request asking who has that address; the owner replies with its MAC address, which the sender remembers for a while. ARP is simple and trusting, which is the weakness that spoofing exploits, as chapter 3 described.

## Reading your own settings

Every operating system can show these settings. On Windows, `ipconfig /all` lists each interface with its address, mask, gateway, name servers and whether DHCP supplied them. On Linux, `ip address` shows addresses with prefix lengths and `ip route` shows the default gateway. On phones, the details of the connected Wi-Fi network show the same information. When something fails, read these first: a missing gateway, an unexpected subnet or a self-assigned address often explains the fault before any other test.

## Same network or not?

Before sending, a host compares the destination with its own address and prefix. If the destination is in the same subnet, it sends directly, using ARP to find it. If not, it sends the packet to the **default gateway**, again in a frame addressed to the gateway's MAC address, while the IP destination stays that of the final host.

```python
import ipaddress

def next_hop(interface, gateway, destination):
    network = ipaddress.ip_interface(interface).network
    if ipaddress.ip_address(destination) in network:
        return f"{destination} directly"
    return f"{destination} via gateway {gateway}"

me, gw = "192.168.20.20/26", "192.168.20.1"
for destination in ("192.168.20.45", "192.168.20.90", "8.8.8.8"):
    print(next_hop(me, gw, destination))
```

```text
192.168.20.45 directly
192.168.20.90 via gateway 192.168.20.1
8.8.8.8 via gateway 192.168.20.1
```

The second case surprises beginners: 192.168.20.90 looks close to 192.168.20.20, but with a /26 prefix it belongs to the next block. A wrong prefix length produces exactly this kind of fault, where some neighbours can be reached and others cannot.

## IPv6

IPv4 has about 4.3 billion addresses, far too few for a world of phones and devices. **IPv6**, standardised in RFC 8200, uses 128 bits, written as eight groups of four hexadecimal digits, with leading zeros dropped and one run of zero groups replaced by `::`.

```python
import ipaddress

a = ipaddress.ip_address("2001:0db8:0000:0000:0000:ff00:0042:8329")
print(a.compressed)
print(ipaddress.ip_network("2001:db8:20::/48").num_addresses)
```

```text
2001:db8::ff00:42:8329
1208925819614629174706176
```

The range 2001:db8::/32 is reserved for documentation, which is why examples use it. In IPv6, a local subnet is normally a /64, leaving plenty of room for devices to choose their own addresses. Devices can configure themselves from announcements by the router, each interface also has a link-local address beginning `fe80`, and there is no broadcast; specific multicast groups take its place, including in the neighbour discovery that replaces ARP. Many networks now run both versions side by side, and a device uses IPv6 to reach services that offer it.

An IPv6 interface usually holds several addresses at once: a link-local one for the neighbourhood, one or more **global** addresses reachable across the Internet and sometimes a **unique local** address from the range fd00::/8, the IPv6 counterpart of private space. So that a device cannot be followed by the fixed part of its address, operating systems also create temporary addresses that change regularly and use them for outgoing connections. An organisation usually receives a block of /48 or /56 from its provider, from which it assigns a /64 to each VLAN. Because every device can have a public address, the firewall rather than address translation must decide which connections from outside are allowed, which chapter 11 takes up.

> [!CASE] Running out of IPv4
> On 3 February 2011 the organisation that hands out address blocks at the top level, IANA, distributed its last free IPv4 blocks, one to each of the five regional registries. Each region then rationed what it had. AFRINIC, the registry for Africa, was the last to approach the end of its supply: on 13 January 2020 it entered the second phase of its exhaustion policy, under which a network could receive at most a /22, about a thousand addresses, at a time.
>
> Scarcity shapes how networks are built today. Providers share one public address among many customers, addresses are bought and sold, and IPv6 has moved from an experiment to a necessity. For a new organisation the practical consequences are modest but real: expect private addresses inside, one public address or a shared one outside, and check that any service you must offer to the outside world can be reached that way.

## Working with addresses in practice

A few habits save much time. Give infrastructure, such as routers, switches, servers and printers, addresses at the start of each subnet, and let DHCP assign from a range in the middle or end, so that a glance at an address says what kind of thing it is. Avoid the very common 192.168.0.0/24 and 192.168.1.0/24 for offices whose staff connect from home through a virtual private network, because a home network using the same range makes office addresses unreachable. And when reporting a fault, give the addresses involved: "the laptop at 192.168.20.14 cannot reach 192.168.20.70" tells a technician far more than "the printer does not work". Address plans change as organisations grow, so review them once a year.

## Exercises

1. Without a computer, give the network address, broadcast address and usable range of 172.16.5.130/27. Check with `ipaddress`.
2. A school needs subnets for 100 students, 20 staff and 10 devices from 192.168.50.0/24. Choose prefix lengths that fit and leave space to grow.
3. On your own device, find your IP address, prefix or mask, gateway and name servers. Is the address private?
4. Explain why a phone shows an address beginning 169.254 and what you would check.
5. Compress `2001:0db8:0000:0000:0001:0000:0000:0001` by hand, then check with Python. Why can only one run of zeros be replaced by `::`?

## Summary

IPv4 addresses are 32 bits with a prefix that separates network from host; subnets divide blocks by lengthening the prefix. Private ranges are used inside networks. DHCP hands out addresses and settings, and ARP finds hardware addresses on the local link. A host sends directly within its subnet and through the gateway otherwise. IPv6's 128-bit addresses end the scarcity that IPv4 exhaustion made unavoidable.
