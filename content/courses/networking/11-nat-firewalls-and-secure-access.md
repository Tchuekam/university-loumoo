---
title: NAT, Firewalls and Secure Access
summary: How private networks share public addresses, how firewalls decide what may pass and how to let the right people in without letting everyone in.
practice: 150
objectives:
  - Explain how network address translation shares a public address and what it prevents.
  - Write firewall rules that deny by default and evaluate them in order.
  - Divide a network into zones with only the access each needs.
  - Choose a safe way to reach systems remotely.
terms:
  - term: Network address translation
    definition: Rewriting addresses and ports as packets cross a router, so that many private devices can share a public address.
  - term: Port forwarding
    definition: A rule that sends connections arriving on a public port to a chosen device inside the network.
  - term: Firewall
    definition: A device or program that permits or blocks traffic according to rules.
  - term: Stateful inspection
    definition: Tracking connections so that replies to permitted traffic are allowed automatically.
  - term: Demilitarised zone
    definition: A separate segment for services that outsiders may reach, kept apart from the internal network.
  - term: VPN
    definition: A virtual private network, an encrypted tunnel that joins a device or network to another across an untrusted one.
  - term: Least privilege
    definition: Giving each user, device and program only the access its work requires.
sources:
  - peterson-davie
  - rfc3022
  - rfc6598
  - nist-800-41
  - nist-800-207
  - wireguard
  - krebs-capitalone
  - certeu-capitalone
  - occ-capitalone
quiz:
  - q: How does a router let many devices share one public address?
    options:
      - By giving every device the same private address.
      - By rewriting source addresses and ports and keeping a table of the translations.
      - By switching devices off in turn.
      - By sending all traffic as broadcasts.
    answer: 1
    why: The table lets replies be returned to the right device.
  - q: Why does an incoming connection from outside usually fail behind translation?
    options:
      - No table entry says which internal device should receive it.
      - Public addresses cannot receive packets.
      - The server uses the wrong language.
      - Incoming packets are always encrypted.
    answer: 0
    why: Only traffic that devices started, or explicit forwarding rules, has an entry.
  - q: What does a default deny policy mean?
    options:
      - Every packet is blocked for ever.
      - Only guests are blocked.
      - Anything not explicitly permitted is blocked.
      - Blocking is switched off by default.
    answer: 2
    why: Forgetting a rule then fails safe.
  - q: In a first-match rule list, what happens if a broad allow comes before a specific deny?
    options:
      - Both apply, so traffic is halved.
      - The deny wins because it is more specific.
      - The firewall restarts.
      - The deny never takes effect for traffic the allow matches.
    answer: 3
    why: Order matters, so specific restrictions go first.
  - q: Why can a stateful firewall permit web replies without a rule for incoming traffic?
    options:
      - It allows everything from port 443.
      - It remembers the connections it allowed out and matches the replies to them.
      - Replies are not packets.
      - Servers send replies by email.
    answer: 1
    why: The state table records each permitted connection.
  - q: What is a safe way for an administrator to manage the router from home?
    options:
      - Expose the management page to the whole Internet.
      - Share the administrator password with all staff.
      - Connect through a VPN with strong authentication, then open the management page.
      - Disable the firewall while working.
    answer: 2
    why: Management interfaces should never be open to everyone.
  - q: Which principle limits the damage when one component is taken over?
    options:
      - Least privilege.
      - Plug and play.
      - Longest prefix match.
      - Slow start.
    answer: 0
    why: A compromised part can then reach only what it needed for its own work.
---

The clinic's provider gives it one public address. Behind the router are twenty or so computers, printers and cameras, and on a busy morning a waiting room full of phones. Two questions follow. How do all these devices share one address? And which of them, and which strangers, should be allowed to talk to which? The first is answered by address translation, the second by firewalls, segmentation and careful remote access. Together they form the boundary between a network and the rest of the world, and the walls inside it.

## Network address translation

Private addresses, as chapter 5 explained, are not routed on the public Internet. When a laptop sends a packet out, the router replaces the private source address with its own public one and usually changes the source port too, and it records the substitution. When a reply arrives, the record shows where to send it. This is **network address translation**, strictly network address and port translation:

```python
class Nat:
    def __init__(self, public):
        self.public, self.table, self.next_port = public, {}, 40000

    def outbound(self, inside, server):
        if (inside, server) not in self.table:
            self.table[(inside, server)] = self.next_port
            self.next_port += 1
        print(f"{inside} -> {server} leaves as {self.public}:{self.table[(inside, server)]}")

    def inbound(self, server, port):
        for (inside, peer), mapped in self.table.items():
            if (mapped, peer) == (port, server):
                print(f"reply from {server} to port {port} -> {inside}")
                return
        print(f"unsolicited from {server} to port {port}: dropped")

nat = Nat("203.0.113.5")
nat.outbound("192.168.20.14:51000", "198.51.100.9:443")
nat.outbound("192.168.20.15:51000", "198.51.100.9:443")
nat.inbound("198.51.100.9:443", 40001)
nat.inbound("198.51.100.77:443", 40001)
```

```text
192.168.20.14:51000 -> 198.51.100.9:443 leaves as 203.0.113.5:40000
192.168.20.15:51000 -> 198.51.100.9:443 leaves as 203.0.113.5:40001
reply from 198.51.100.9:443 to port 40001 -> 192.168.20.15:51000
unsolicited from 198.51.100.77:443 to port 40001: dropped
```

Two devices used the same source port, and the router kept them apart by giving each a different public port.

A side effect is that connections started from outside find no entry and go nowhere. To offer a service from inside, such as a camera viewed from home, an administrator adds **port forwarding**, sending a public port to an internal device. Each forwarded port exposes that device to the whole Internet, where scanners find it within hours, so it should be a last resort. Many routers also allow devices to open ports by themselves through a feature called UPnP, which is best switched off. Providers that have too few public addresses translate again in their own networks, often using the shared range 100.64.0.0/10 of RFC 6598, and then forwarding from the home router does not work at all.

Translation blocks some traffic, but it is not a security policy. It does nothing about what inside devices connect to, and IPv6 networks usually do without it, relying instead on a firewall.

## Working around translation

Many applications need two devices, both behind translating routers, to talk directly, as in a video call or a game. Neither can simply connect to the other. Such applications first contact a server on the public Internet, which tells each one how it appears from outside (the technique is called STUN), and then they try to send to each other at once, so that each router sees an outgoing connection and admits the replies. When that fails, as it often does behind a provider's translation or a strict firewall, the traffic is relayed through a server (TURN), which costs the service capacity and adds delay. Cameras, door entry systems and remote support tools usually avoid the problem by keeping an outgoing connection open to a cloud service, which then passes messages in. That is convenient, and it also means trusting that service with access to the device, a decision worth making deliberately rather than by default when the box is first plugged in.

## Firewalls

A **firewall** compares traffic with rules and permits or blocks it. The simplest rules look at source and destination addresses, ports and protocol. A **stateful** firewall also remembers the connections it has permitted, so that their replies are accepted without separate rules. Good policy starts from **default deny**: block everything, then permit what is needed. Rules are usually tried in order, and the first that matches decides:

```python
import ipaddress

rules = [  # action, source, destination, port (None means any)
    ("allow", "192.168.20.0/26",   "192.168.20.66/32", 443),   # staff to records server
    ("deny",  "192.168.20.192/26", "192.168.20.0/24",  None),  # guests to anything inside
    ("allow", "192.168.20.192/26", "0.0.0.0/0",        None),  # guests to the Internet
    ("allow", "192.168.20.0/26",   "0.0.0.0/0",        443),   # staff to secure websites
]

def inside(address, network):
    return ipaddress.ip_address(address) in ipaddress.ip_network(network)

def decide(source, destination, port):
    for action, src, dst, rule_port in rules:
        if inside(source, src) and inside(destination, dst) and rule_port in (None, port):
            return action
    return "deny by default"

for flow in [("192.168.20.14", "192.168.20.66", 443), ("192.168.20.200", "192.168.20.66", 443),
             ("192.168.20.200", "198.51.100.9", 443), ("192.168.20.14", "198.51.100.9", 25)]:
    print(f"{flow[0]:15} -> {flow[1]:15} port {flow[2]:<4} {decide(*flow)}")
```

```text
192.168.20.14   -> 192.168.20.66   port 443  allow
192.168.20.200  -> 192.168.20.66   port 443  deny
192.168.20.200  -> 198.51.100.9    port 443  allow
192.168.20.14   -> 198.51.100.9    port 25   deny by default
```

If the third rule came before the second, guests could reach the records server, because the address range 0.0.0.0/0 includes the inside. Outgoing traffic deserves rules too: a compromised camera that can reach only its recorder cannot send footage to a stranger, and denied connections logged on the way out are often the first sign that something is wrong.

## Zones

Chapter 3 divided the clinic's network into VLANs. A firewall or router between them turns that division into protection by stating who may reach whom.

| Zone | Holds | May reach |
|---|---|---|
| Staff | Reception and consulting room computers | The records server and the web |
| Clinical | Records server and laboratory machine | Updates and backups only |
| Devices | Printers and cameras | Nothing beyond what each needs |
| Guest | Patients' phones | The Internet only |
| Management | Router, switches and access points | Reachable only by the administrator |

Services that outsiders must reach, such as a public booking page hosted on site, belong in a **demilitarised zone** of their own, so that if one is broken into, the attacker does not land among internal systems. Often the wiser choice is to host such services with a provider and keep them out of the building altogether.

## Controlling who may join

Rules between zones assume that a device is in the right zone. A wired socket in a waiting room that gives access to the staff network undoes them. Disable unused switch ports and place those in public areas in the guest network. Stronger control asks each device or user to prove who they are before the port or wireless network admits them, using 802.1X and, on Wi-Fi, the enterprise mode of WPA3 or WPA2. Restricting access by MAC address is sometimes suggested; it keeps out the merely curious and nobody else, because an address is easy to copy from the air and imitate. For guests, a portal that shows terms of use is reasonable, but it is not security: what protects the organisation is that the guest network reaches nothing internal at all.

## Protecting the equipment itself

The router and switches that enforce the rules are computers, and often neglected ones. Change default passwords before connecting them to anything, and use a different strong password for each. Turn off management from the Internet side, along with old protocols such as Telnet and early versions of SNMP, which send credentials in clear text; manage over SSH or HTTPS from the management zone only. Install firmware updates, especially security fixes, and replace equipment that no longer receives them. Save a copy of each configuration after every change, protected as carefully as a password list, since it may contain keys. A locked cabinet prevents the simplest attack of all, a reset button pressed by someone who should not be there.

## Reaching in from outside

Staff and administrators sometimes need access from home. Exposing a remote desktop service or a router's management page directly to the Internet invites password guessing and exploitation of any flaw. A **virtual private network** instead creates an encrypted tunnel: the device authenticates to a VPN server and then reaches internal systems as if it were present. IPsec is widely built into equipment; WireGuard is a newer, much smaller design that is simple to configure. Administrators of servers commonly use SSH with keys rather than passwords. Whatever the method, require a second factor for sign-in, and give each person their own account so that access can be removed when they leave.

A VPN can also be too generous. Once inside, a stolen laptop or password reaches everything the network allows. The approach described as **zero trust**, set out in NIST's Special Publication 800-207, treats location as no proof of trustworthiness: every request to an application is authenticated and authorised on its own, considering who is asking, from what device and for what.

## Layers of defence

No single control is enough, because each can be misconfigured.

```diagram
type: layers
caption: Independent controls, so that one mistake does not expose everything.
layers:
  - { label: "Edge firewall", detail: "Nothing from outside unless published" }
  - { label: "Segmentation", detail: "Rules between zones inside" }
  - { label: "Host protection", detail: "Updates, host firewalls, no unused services" }
  - { label: "Identity", detail: "Strong sign-in and least privilege" }
  - { label: "Monitoring", detail: "Logs that someone reads" }
```

A **web application firewall** adds a layer in front of a website, inspecting requests for patterns of attack, and filtering resolvers can refuse to look up known malicious names. Both are useful and neither replaces secure software. A firewall's own permissions and settings are part of what must be protected.

> [!CASE] Capital One, 2019
> In 2019 an intruder obtained information about roughly 100 million people in the United States and 6 million in Canada who had applied to Capital One, whose data was stored in Amazon's cloud. The company attributed the entry to a misconfigured web application firewall, and a former employee of Amazon's cloud business was arrested. Security reporting described how the misconfiguration let the attacker make the firewall obtain credentials and then use them to read stored data. In 2020 the US Office of the Comptroller of the Currency fined the bank 80 million dollars for failures in assessing risk before moving to the cloud.
>
> The device meant to protect the application became the way in, and the permissions it held reached far more data than it needed. Least privilege would have limited what stolen credentials could do, and monitoring of unusual reads might have noticed it sooner.

## Watching for trouble

Rules block what they were written to block; logs reveal what was not foreseen. Keep the logs of the firewall, the VPN and the sign-in system, send them somewhere the device that produced them cannot erase and keep the clocks of all equipment synchronised so that events from different sources can be put in order. Useful things to watch include repeated failed sign-ins, connections to unfamiliar places at odd hours, a sudden large upload, a device that appears on the network and is not on any list, and rules that are suddenly blocking far more than usual. A small organisation need not collect everything: a few alerts that someone actually reads are worth more than a mountain of records that no one ever opens.

## Keeping rules honest

Rule lists grow. Someone opens a port "for a few days" to test something, and years later nobody remembers why it is open. Record for every rule its purpose, who asked for it and when it should be reviewed; remove temporary rules on the date; and check the whole list at least once a year, and after any incident. Keep the firewall's software up to date and back up its configuration, so that a failed device can be replaced with the same rules rather than rebuilt from memory. Finally, test from outside: a scan of one's own public address, with permission from whoever owns the equipment and line, shows what strangers can actually reach, which is not always what the rule list suggests.

Change rules carefully. Make one change at a time and write down what it was. Test both that the traffic meant to pass now does and that what should still be blocked is still blocked, since a rule written too broadly passes the first test perfectly. Keep a way back that does not depend on the network being changed, such as access to the device's console or a saved configuration that can be restored, because a single wrong line can lock out the person who typed it. Make risky changes at a quiet hour, with someone available who knows how to undo them, and confirm the result with a user rather than assuming that silence means success. A change that nobody has verified from the user's side has not really been completed, however confident the person who made it may feel. Record the outcome with the rule, so that the next person knows it worked and why.

## Exercises

1. Explain why two laptops can both use source port 51000 at the same moment behind one router.
2. Add rules to the program so that the laboratory machine at 192.168.20.70 may send results to the records server on port 443 and nothing else.
3. A manager wants to view the clinic's cameras from home. Compare port forwarding, a cloud camera service and a VPN.
4. List the firewall rules on a router you administer. Can you explain each one? Which would you remove?
5. For the Capital One case, name one control from each layer in the diagram that could have reduced the harm.

## Summary

Translation lets private devices share a public address and, as a side effect, refuses unsolicited connections unless ports are forwarded. Firewalls apply ordered rules, ideally denying by default and tracking connections. Zones limit what each group of devices can reach. Remote access should use a VPN or per-application authentication with a second factor, never exposed management pages. Layers, least privilege and reviewed rules keep one mistake from becoming a breach.
