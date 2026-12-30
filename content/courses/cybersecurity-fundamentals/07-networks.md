---
title: Networks and Their Defences
summary: How data moves between machines, where it can be watched or blocked and how firewalls, separation and verification limit what an intruder can reach.
practice: 120
objectives:
  - Explain addresses, ports, TCP, UDP and DNS well enough to reason about network access.
  - Read and write simple firewall rules that refuse by default.
  - Divide a small network so that a problem in one part does not spread.
  - State what a VPN and a zero trust approach do and do not provide.
terms:
  - term: IP address
    definition: A number that identifies a device on a network so that data can be delivered to it.
  - term: Port
    definition: A number that identifies a particular service or program on a device.
  - term: Domain Name System
    definition: The distributed directory that translates names into IP addresses and other records.
  - term: Firewall
    definition: A device or program that permits or blocks network traffic according to rules.
  - term: Network segmentation
    definition: Dividing a network into parts so that traffic between them is controlled.
  - term: Virtual private network
    definition: An encrypted connection that carries a device's traffic to a gateway on another network.
  - term: Zero trust
    definition: An approach that grants no access merely because of where a request comes from, and checks each request.
  - term: Denial of service
    definition: An attack that makes a service unusable, often by overwhelming it with traffic.
  - term: Botnet
    definition: A large group of compromised devices controlled together.
sources:
  - nist-800-207
  - cisa-mirai
  - dyn-statement
  - wpa3
quiz:
  - q: A firewall's last rule refuses anything that no earlier rule allowed. Which principle is this?
    options:
      - Open design
      - Fail-safe defaults
      - Availability
      - Non-repudiation
    answer: 1
    why: Access is refused unless it has been deliberately granted.
  - q: Students' phones and the bursar's laptop share one Wi-Fi network. Which change reduces risk most?
    options:
      - Hide the network's name
      - Give the network a longer name
      - Put students on a separate guest network that can reach only the internet
      - Switch off the Wi-Fi at lunchtime
    answer: 2
    why: Separation stops a compromised or curious student device from reaching office machines.
  - q: What does the Domain Name System do?
    options:
      - Translates names such as booking.meridian.example into IP addresses
      - Encrypts the content of web pages
      - Issues passwords to new users
      - Removes malware from downloads
    answer: 0
    why: DNS is the directory that turns names into the addresses machines use.
  - q: What does a VPN protect?
    options:
      - A device against malware it already carries
      - The user against every fraudulent website
      - Files stored on a memory stick
      - Traffic travelling between the device and the VPN gateway
    answer: 3
    why: The tunnel protects traffic in transit to the gateway, not the device or the user's judgement.
  - q: In a zero trust design, what does being connected to the office network grant?
    options:
      - Full access to every office system
      - Nothing automatically, since each request is still checked
      - Access to shared files without a password
      - Administrator rights for the session
    answer: 1
    why: Network location is not treated as evidence of permission.
  - q: What allowed the Mirai malware to take over so many devices?
    options:
      - A flaw in the AES encryption standard
      - Expired web certificates
      - Default usernames and passwords that had never been changed
      - Incorrect DNS records
    answer: 2
    why: Mirai tried a short list of factory credentials against devices exposed to the internet.
---

Almost every attack from outside arrives over a network, and many attacks from inside spread across one. Nobody needs to become a network engineer to defend a small organisation, but a few ideas make it possible to ask the right questions: which machines can reach which others, which services are listening, who can see the traffic and what happens when something goes wrong.

## How data travels

Networks are usually described in layers, each doing one job and relying on the layer below.

```diagram
type: layers
title: Four layers of an internet connection
caption: Each layer adds its own information to the data, and each has its own kinds of attack and defence.
layers:
  - label: Application
    detail: HTTPS, email, DNS, what programs say to each other
  - label: Transport
    detail: TCP and UDP, which program on a machine
  - label: Internet
    detail: IP addresses and routing between networks
  - label: Link
    detail: Wi-Fi and Ethernet, the local hop
```

Data is cut into **packets**, each carrying the address it comes from and the address it is going to. An **IP address** in the older IPv4 form looks like 192.168.1.20; the newer IPv6 form is far longer, with room for vastly more devices. Some ranges, including those beginning 10 and 192.168, are reserved for private networks. A home or office router sits between those private addresses and the internet, sharing one public address among many devices.

**TCP** sets up a connection and ensures that data arrives complete and in order, which suits web pages and files. **UDP** sends without such guarantees, which suits voice, video and quick lookups where a late packet is worthless.

## Ports and services

A single computer can run many services at once, and **ports** keep them apart. A program that waits for connections on a port is "listening", and every listening service is a door that must be either needed and protected, or closed.

| Port | Usual service | Reachable from the internet? |
|---|---|---|
| 22 | Secure Shell, for remote administration | Rarely, and only with strict controls |
| 53 | Domain Name System | Only on DNS servers |
| 80 | Web, unencrypted | Only to redirect to the encrypted site |
| 443 | Web, encrypted | Yes, for public websites |
| 445 | Windows file sharing | No |
| 3389 | Windows Remote Desktop | No |

To see what "listening" means, the program below opens a service on your own computer, checks whether a connection succeeds, closes the service and checks again. The address 127.0.0.1 always means the machine you are using, so nothing leaves it.

```python
import socket

server = socket.socket()
server.bind(("127.0.0.1", 0))   # port 0 asks for any free port
server.listen()
port = server.getsockname()[1]


def is_open(number):
    with socket.socket() as probe:
        probe.settimeout(1)
        return probe.connect_ex(("127.0.0.1", number)) == 0


print("while listening:", is_open(port))
server.close()
print("after closing:", is_open(port))
```

```text
while listening: True
after closing: False
```

The free tool Nmap can list the services listening on machines you are responsible for, which is a useful check that nothing unexpected is open. Scanning machines that you do not own and have no permission to test may be against the law and against your provider's rules.

## Names and the Domain Name System

People remember names; machines use addresses. The **Domain Name System** translates one into the other through a hierarchy of servers. Because a false answer would send a visitor to the wrong machine, records can be signed with DNSSEC so that tampering is detected, and newer encrypted forms of DNS stop people on the local network from reading which names you look up.

For an organisation, the most important DNS control is often dull: protect the account at the company where the domain name is registered with multi-factor authentication. Whoever controls that account controls where the website and the email go.

## Following one request

A tutor types the booking site's address into a laptop on the office network. Several things happen in less than a second, and each is a place where trouble can enter and a defence can act.

```diagram
type: sequence
title: Opening the booking page
caption: Name lookup, connection, encryption and request each depend on the step before.
messages:
  - from: Laptop
    to: DNS resolver
    label: What is the address of booking.meridian.example?
  - from: DNS resolver
    to: Laptop
    label: It is 203.0.113.20
  - from: Laptop
    to: Web server
    label: Open a connection on port 443
  - from: Web server
    to: Laptop
    label: Accepted, then TLS handshake
  - from: Laptop
    to: Web server
    label: Encrypted request for the page
  - from: Web server
    to: Laptop
    label: Encrypted page
```

If the DNS answer is forged, the laptop may connect to the wrong machine, which the certificate check in the handshake should then expose. If the Wi-Fi is hostile, an observer learns which server is contacted but not what is said. If the router's rules allow the laptop to connect out, the request goes through; if the server's firewall allows only port 443 from outside, other services on it stay unreachable. The address 203.0.113.20 comes from a range reserved for documentation, so it does not belong to anyone.

## Firewalls

A **firewall** decides which traffic may pass. Rules name a source, a destination or service and an action, and many firewalls apply the first rule that matches. A well-designed rule set permits what is needed and refuses the rest. This small program shows the logic.

```python
rules = [
    ("allow", "any", 443),      # booking site, from anywhere
    ("allow", "office", 445),   # file sharing, office only
    ("allow", "office", 22),    # remote administration, office only
]


def decide(source, port):
    for action, allowed_source, allowed_port in rules:
        if allowed_source in ("any", source) and allowed_port == port:
            return action
    return "deny"   # nothing matched, so refuse


for source, port in [("internet", 443), ("guest-wifi", 445),
                     ("office", 445), ("internet", 22)]:
    print(f"{source:<10} port {port:<3} {decide(source, port)}")
```

```text
internet   port 443 allow
guest-wifi port 445 deny
office     port 445 allow
internet   port 22  deny
```

Most firewalls are **stateful**: they remember the connections started from inside and let the replies back in, so that users can browse without opening doors for strangers to start connections. A router usually provides a firewall at the edge of the network, and each computer should also run its own, so that a compromised neighbour cannot reach every service. A **web application firewall** examines web requests and can block some attacks, but it is a safety net, not a repair for the faults Chapter 9 describes.

## Segmentation

A flat network, in which every device can reach every other, lets one compromised machine reach them all. **Segmentation** divides the network so that traffic between parts must pass rules.

```diagram
type: columns
title: Three networks for Meridian
caption: Guests reach only the internet, tutors reach shared lesson files and only office devices reach the fee records.
columns:
  - title: Office
    items:
      - Front-desk computer
      - Bursar's laptop
      - Printer
  - title: Staff
    items:
      - Tutors' laptops
      - Tutors' phones
  - title: Guest
    items:
      - Students' phones
      - Visitors' devices
```

Many ordinary routers offer a separate guest network, and more capable ones can create several networks with rules between them. Guest networks should also isolate clients from one another. Cameras, smart screens and other connected devices, which are often poorly maintained, deserve their own segment too.

## Rules between the networks

Segmentation is only as good as the rules between the parts. Writing them as a short table before touching any equipment makes gaps and excesses visible.

| From | To | Allowed? | Reason |
|---|---|---|---|
| Guest | Internet | Yes | Students need the web |
| Guest | Office or staff | No | No lesson requires it |
| Staff | Shared lesson files | Yes, that service only | Tutors prepare material |
| Staff | Fee records | No | Tutors have no role in payments |
| Office | Printer | Yes | Receipts and timetables |
| Internet | Anything inside | No | Services are hosted outside, not in the office |

Two habits keep such rules honest. Allow specific services rather than whole networks, and record why each permission exists, so that a rule added for a one-off job can be removed when the job ends. Test the result from a device on each network: try to reach something that should be refused and confirm that it is.

## Wi-Fi and the router

Radio signals pass through walls, so the wireless network's own protection matters. **WPA3** uses a method of agreeing keys that stops an eavesdropper from testing password guesses offline against a captured connection. Where only the older WPA2 is available, a long random passphrase is essential. A network that offers both modes with one password is only as strong as the older one.

The router itself is a computer that faces the internet. Change its administrator password, install its updates, switch off remote administration and the push-button setup feature called WPS unless you truly need them, and replace a router that no longer receives updates. On public Wi-Fi, HTTPS protects the content of most connections, but be wary of networks with look-alike names, and use mobile data for anything sensitive if you have doubts.

## Remote access and VPNs

A **virtual private network** creates an encrypted tunnel from a device to a gateway, so that a tutor working from home can reach office systems as though present, and people on the local network cannot read the traffic. Its limits are important. A VPN does not make an infected laptop safe; it may carry the infection into the office. Anyone holding the credentials gets the same access as the owner, which is why multi-factor authentication matters, as the Colonial Pipeline incident showed. Commercial VPN services hide your traffic from the local network and hand it to their own, which neither makes you anonymous nor protects you from fraud. And remote desktop services should never be exposed directly to the internet.

## When the network belongs to someone else

Meridian's email, booking system and website run on other companies' computers. The three office networks say nothing about those services, and the responsibility for them is shared. A cloud provider protects its buildings, hardware and much of the software. The customer remains responsible for who may sign in, which files are shared with whom, how the service is configured and what data is put into it. Many cloud incidents involve no clever intrusion at all: a folder shared with anyone who has the link, an administrator account without a second factor or a test copy of a database left reachable from the internet.

A short, regular review catches most of these. For each service, list who can administer it and confirm that each of those people uses multi-factor authentication. Look for public links and external sharing, and remove what is no longer needed. Turn on the provider's sign-in and activity records, and check how long they are kept. Find out how to restore data that is deleted by mistake or on purpose, and try it once. The answers belong in the asset inventory, beside the service they describe, with the date of the last check and the name of the person who made it.

## Zero trust

Older designs treated the internal network as a safe zone behind a strong wall. Once inside, a visitor or a piece of malware could go almost anywhere. The **zero trust** approach, described by the US National Institute of Standards and Technology in 2020, assumes no implicit trust from location. Each request for a resource is authenticated and authorised, taking into account who is asking, the state of the device and other signals. For a small organisation that uses cloud services, the practical steps are familiar: individual accounts, multi-factor authentication, permissions matched to roles, up-to-date devices and monitoring. Segmentation still helps, but being on the office Wi-Fi should open nothing by itself.

## Denial of service

Not every attack steals. A **denial-of-service** attack makes a service unusable, and a distributed version uses thousands of devices at once, often a **botnet** of compromised machines. Some floods exhaust network capacity, some exhaust the server's ability to manage connections and some send requests that are expensive to answer. Small organisations rarely withstand a large flood alone; the realistic defences are a hosting provider or content delivery network with protection built in, limits on how often one source can make requests and a plan to tell people what is happening through another channel. Decide in advance who will contact the provider and how families will be reached if the booking page is down, for example by a text message list that does not depend on the website.

> [!CASE] Mirai, 2016
> In September 2016 a botnet of poorly secured internet-connected devices, chiefly cameras and home routers, attacked the website of the security journalist Brian Krebs with traffic exceeding 620 gigabits per second. The malware, called Mirai, found its recruits by scanning the internet and trying a short list of 62 common factory usernames and passwords. Its source code was then released publicly. On 21 October, the DNS provider Dyn was attacked in waves, and because many large services relied on Dyn to turn their names into addresses, Twitter, Netflix, Reddit and others were unreachable for many users. Dyn confirmed that devices infected with Mirai were a source of the traffic. The owners of those devices were not targets; their unchanged passwords made their property a weapon against others.

## Exercises

1. Open your router's administration page, list every connected device and identify each one. Investigate any you do not recognise.
2. Add a rule that allows any source on every port to the top of the firewall program, run it and explain what went wrong. Then write a rule set for a home with a printer and a shared folder.
3. Draw a three-network plan for a small café or clinic, listing which parts may talk to which and why.
4. Check a router you control: has the administrator password been changed, is it updated, is remote administration off and is there a guest network? Record what you fix.
5. Write a short reply to a manager who says, "We have a VPN, so remote working is secure."

## Summary

Networks move packets between addresses, with ports identifying services and DNS turning names into addresses. Firewalls should refuse by default, segmentation limits how far trouble spreads, and Wi-Fi and routers need modern protection, changed passwords and updates. VPNs protect traffic in transit but not devices or judgement, zero trust checks every request rather than trusting location and denial-of-service attacks are best absorbed with help from providers and a plan.
