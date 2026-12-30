---
title: Routing Between Networks
summary: How routers choose where to send each packet, how they learn paths inside and between organisations and how one wrong announcement can redirect the world's traffic.
practice: 120
objectives:
  - Apply longest prefix matching to a forwarding table.
  - Compute shortest paths as link-state protocols do, and explain distance-vector routing.
  - Describe autonomous systems, BGP and the role of internet exchange points.
  - Explain how route hijacks and leaks happen and which defences reduce them.
terms:
  - term: Forwarding table
    definition: A router's list of destination prefixes and where to send packets for each.
  - term: Longest prefix match
    definition: Choosing the most specific matching entry, the one with the longest prefix.
  - term: Autonomous system
    definition: A network under one administration with its own routing policy, identified by a number.
  - term: BGP
    definition: The Border Gateway Protocol, by which autonomous systems announce to each other which addresses they can reach.
  - term: Time to live
    definition: A field in the IP header decreased by each router, so that lost packets eventually die.
  - term: Route hijack
    definition: An announcement of addresses by a network that should not be carrying them, which draws their traffic.
sources:
  - peterson-davie
  - rfc2328
  - rfc4271
  - ripe-youtube
  - isoc-ixp
  - manrs
quiz:
  - q: A router has routes for 10.0.0.0/8 and 10.20.0.0/16. Where does it send a packet for 10.20.5.9?
    options:
      - To the /8 route, because it was added first.
      - To the /16 route, because it is more specific.
      - To both.
      - It drops the packet.
    answer: 1
    why: The longest matching prefix wins.
  - q: What is the default route?
    options:
      - The route to the router itself.
      - The fastest link.
      - The route used when no more specific entry matches, written 0.0.0.0/0.
      - A route that never changes.
    answer: 2
    why: It matches everything, so it is used only as a last resort.
  - q: How does a link-state protocol such as OSPF choose paths?
    options:
      - Each router builds a map of the network and computes shortest paths on it.
      - Each router asks the destination for directions.
      - Routers pick a random neighbour.
      - A central server chooses each packet's path.
    answer: 0
    why: Routers flood the state of their links, and each runs the same shortest-path computation.
  - q: What do autonomous systems use to exchange reachability information?
    options:
      - ARP
      - DHCP
      - Spanning tree
      - BGP
    answer: 3
    why: BGP is the protocol between networks of different organisations.
  - q: Why did Pakistan Telecom's 2008 announcement capture YouTube's traffic worldwide?
    options:
      - It was faster than YouTube's servers.
      - It announced a more specific prefix, and its provider passed it on without checking.
      - It broke YouTube's passwords.
      - It cut the submarine cables.
    answer: 1
    why: Routers prefer the more specific prefix, and nothing verified who was entitled to announce it.
  - q: What happens to a packet whose time to live reaches zero?
    options:
      - It is sent back to the start and tried again.
      - It is stored until a route appears.
      - The router discards it and usually sends an error message to the source.
      - Its lifetime is reset.
    answer: 2
    why: This stops packets circling forever in a routing loop.
  - q: What is a benefit of exchanging traffic at a local exchange point?
    options:
      - Local traffic stays local, with lower delay and cost and less dependence on international links.
      - It removes the need for routers.
      - It encrypts all traffic.
      - It replaces the providers.
    answer: 0
    why: Without it, traffic between neighbours may travel abroad and back.
---

A switch moves frames within one local network. A **router** moves packets between networks, and the Internet is, above all, routers passing packets from one to the next until they reach their destination. Each router decides only the next step. No router holds the whole path, yet the decisions, taken together, carry a request from Bafoussam across several companies and perhaps several continents in a fraction of a second. This chapter explains how routers decide and how they learn what they know.

## Forwarding and longest prefix match

Two activities are often confused. **Forwarding** is what a router does with each packet: look up the destination address in its **forwarding table** and send the packet out of the right interface, after decreasing its time to live. **Routing** is how the table is filled: by hand, by protocols that exchange information or both.

Entries in the table are prefixes. Several may match one destination, and the router uses the **longest prefix match**, the most specific entry:

```python
import ipaddress

table = {
    "0.0.0.0/0": "provider",
    "10.0.0.0/8": "head office tunnel",
    "10.20.0.0/16": "regional link",
    "10.20.5.0/24": "clinic LAN",
}

def lookup(destination):
    address = ipaddress.ip_address(destination)
    matches = [ipaddress.ip_network(p) for p in table if address in ipaddress.ip_network(p)]
    best = max(matches, key=lambda net: net.prefixlen)
    return f"{destination:12} matches {str(best):14} -> {table[str(best)]}"

for d in ("10.20.5.9", "10.20.7.1", "10.99.1.1", "102.244.10.3"):
    print(lookup(d))
```

```text
10.20.5.9    matches 10.20.5.0/24   -> clinic LAN
10.20.7.1    matches 10.20.0.0/16   -> regional link
10.99.1.1    matches 10.0.0.0/8     -> head office tunnel
102.244.10.3 matches 0.0.0.0/0      -> provider
```

The entry 0.0.0.0/0 matches every address and therefore wins only when nothing else does: the **default route**. Real routers perform this lookup millions of times a second using specialised data structures and hardware.

## Static routes and protocols

A small network needs little routing. The clinic's router knows its own subnets because it is connected to them, and sends everything else to the provider by a default route. A route typed in by hand is a **static route**. It is simple and predictable, and it does not notice when something fails.

Larger networks have many routers and several paths, and need protocols that discover the topology and react to failures. Within one organisation these are called **interior** routing protocols.

## Reading a routing table

On a Linux machine the command `ip route` prints the table. A laptop on the clinic's staff VLAN might show:

```text
default via 192.168.20.1 dev wlan0 proto dhcp metric 600
192.168.20.0/26 dev wlan0 proto kernel scope link src 192.168.20.14 metric 600
```

Read the second line first: addresses in 192.168.20.0/26 are reached directly through the wireless interface, using the laptop's own address, 192.168.20.14. Everything else goes to the gateway at 192.168.20.1, an address learned by DHCP. A laptop connected by both cable and Wi-Fi has two default routes, and the one with the lower **metric** is used, which is why plugging in a cable usually takes over from the radio. Router vendors apply a similar ranking to sources of information: typically a directly connected network beats a route typed by hand, which beats one learned from a protocol. Cisco calls this ranking **administrative distance**.

## Link-state routing

In **link-state** protocols, of which **OSPF** is the most widely used, each router tells all the others which neighbours it has and what each link costs. Every router thus builds the same map and computes the shortest paths from itself, using Dijkstra's algorithm:

```python
import heapq

links = {"A": {"B": 4, "C": 1}, "B": {"A": 4, "C": 2, "D": 5},
         "C": {"A": 1, "B": 2, "D": 8}, "D": {"B": 5, "C": 8}}

def shortest(start):
    queue, best = [(0, start, [start])], {}
    while queue:
        cost, node, path = heapq.heappop(queue)
        if node in best:
            continue
        best[node] = (cost, path)
        for neighbour, weight in links[node].items():
            if neighbour not in best:
                heapq.heappush(queue, (cost + weight, neighbour, path + [neighbour]))
    return best

for node, (cost, path) in sorted(shortest("A").items()):
    print(f"to {node}: cost {cost} via {' -> '.join(path)}")
```

```text
to A: cost 0 via A
to B: cost 3 via A -> C -> B
to C: cost 1 via A -> C
to D: cost 8 via A -> C -> B -> D
```

The direct link from A to B costs 4, yet the path through C costs only 3. Costs usually reflect link speed, so that faster links are preferred. When a link fails, the router that notices floods the news, and everyone recomputes, typically within seconds.

## Distance-vector routing

The other classic approach, **distance vector**, has each router tell its neighbours how far it is from every destination. A router adds the cost of the link to a neighbour and keeps the best option. No one holds a map; the knowledge spreads hop by hop. This is simple and cheap, but slow to notice bad news: after a failure, routers can keep pointing at one another, each believing the other still has a path, and count upwards until a maximum declares the destination unreachable. The **RIP** protocol, with its limit of fifteen hops, is the classic example.

## Keeping large networks manageable

Running one map across hundreds of routers would mean that every flickering link forced all of them to recompute. OSPF therefore divides a large network into **areas**. Routers inside an area hold its detailed map; between areas they exchange only summaries of which prefixes can be reached and at what cost. All areas attach to a central one, numbered zero. Summaries work best when each area's subnets come from one contiguous block, another reason to plan addresses as chapter 5 described.

Where two paths have exactly equal cost, routers can use both, spreading traffic across them while keeping the packets of any one connection on the same path so that they arrive in order. This **equal-cost multipath** is heavily used in data centres, where many parallel links provide both capacity and resilience.

## Time to live and traceroute

Mistakes and changes can produce temporary **routing loops**. To stop a packet circling for ever, the IP header carries a **time to live**, set by the sender, commonly to 64, and decreased by each router. When it reaches zero the router discards the packet and sends back an error message. The tool `traceroute` uses this cleverly: it sends packets with time to live 1, then 2, and so on, and each router that discards one reveals itself, tracing the path to a destination one hop at a time. Some routers do not answer, and the path back may differ from the path out, so read the results with care.

## Autonomous systems and BGP

Between organisations, the problem is not finding the shortest path but respecting **policy**. Each independently run network is an **autonomous system**, or AS, with a number. Autonomous systems tell one another which address blocks they can reach using the **Border Gateway Protocol**, BGP. Each announcement carries the list of autonomous systems it has passed through, which lets routers avoid loops and lets operators prefer some paths over others.

Policy follows money and agreements. A network carries traffic for its **customers**, who pay it. With **peers**, it exchanges only traffic between their own customers. It pays **providers** for transit. So a network will usually prefer a route through a customer, then through a peer and only then through a provider, even if the latter is shorter. It announces to peers and providers only its own and its customers' routes, so that it does not carry others' traffic for free.

```diagram
type: tree
caption: Typical business relationships between autonomous systems; money flows up, routes are shared according to the relationship.
root:
  label: Large transit provider
  detail: "Sells reach to the whole Internet"
  children:
    - label: National provider A
      detail: "Peers with B at an exchange point"
      children:
        - label: Business customers
    - label: National provider B
      detail: "Peers with A at an exchange point"
      children:
        - label: Home subscribers
```

## How BGP picks one route

A router often hears several routes to the same prefix and must choose one to use and to pass on. The standard sets an order of tests, and each test is applied only to routes still tied after the ones before it.

| Order | Preference | What it expresses |
|---|---|---|
| 1 | Highest local preference | The operator's policy, such as customers before peers |
| 2 | Shortest list of autonomous systems | Fewer networks to cross, as a rough guide |
| 3 | Lowest origin type | How the route first entered BGP |
| 4 | Lowest multi-exit discriminator | A neighbour's hint about which of its entrances to use |
| 5 | External rather than internal session | Hand the traffic to the neighbour directly |
| 6 | Lowest cost to the next hop | The nearest exit from one's own network |
| 7 | Lowest router identifier or address | A final tie-break |

Manufacturers add steps of their own, but the first two explain most choices. In a simplified form:

```python
routes = [
    {"via": "customer", "local_pref": 200, "path": [65010, 65020, 65030]},
    {"via": "peer",     "local_pref": 150, "path": [65040, 65030]},
    {"via": "provider", "local_pref": 100, "path": [65050, 65030]},
]

def best(candidates):
    return min(candidates, key=lambda r: (-r["local_pref"], len(r["path"])))

print("chosen:", best(routes)["via"])
print("if the customer route is withdrawn:", best(routes[1:])["via"])
```

```text
chosen: customer
if the customer route is withdrawn: peer
```

The customer's route wins although it crosses more networks, because money outranks distance. The numbers beginning 65 are reserved for private use, like private IP addresses.

## One address in many places

BGP also allows the same prefix to be announced from several locations at once. Each router forwards toward whichever announcement its policy prefers, often a nearby one, so users in different countries reach different machines behind one address. This is **anycast**. The root servers of the domain name system and many content delivery networks use it: it shortens delays, spreads load and lets one site fail without the address disappearing, because the others keep announcing it. It is simplest for short exchanges such as name lookups. In a long connection, a change of route midway can deliver later packets to a different machine that knows nothing of the earlier ones, which operators must allow for.

## Exchange points in Cameroon

When two providers in the same country do not exchange traffic locally, a message between their customers may travel to Europe and back, adding delay, cost and dependence on international cables. **Internet exchange points** solve this by letting many networks connect to a shared switch and exchange local traffic directly. The Internet Society's tracker reported three active exchange points in Cameroon in mid-2026: two operated by CAMIX, in Douala and Yaoundé, and the community exchange Douala-IX. An exchange helps only if the major providers connect and announce their routes there; measuring the path with `traceroute` shows whether a local destination is really reached locally.

> [!CASE] Pakistan Telecom and YouTube, 2008
> On 24 February 2008 Pakistan Telecom, intending to block YouTube within Pakistan, announced by BGP that it could reach a block of YouTube's addresses, using a more specific prefix than YouTube's own. Its upstream provider passed the announcement on to the rest of the Internet without checking it. Because routers prefer the most specific match, much of the world's traffic for those addresses began to flow to Pakistan, where it was discarded. The RIPE NCC's analysis records the events: YouTube first announced the same prefix, then two still more specific ones, and the incorrect announcements were finally withdrawn when the upstream provider stopped accepting them, about two hours after the incident began.
>
> Nothing was broken into. BGP simply believed what it was told. Such errors, some accidental and some not, continue to happen, and the Internet's defences rest on networks checking what their neighbours announce.

## Securing the routes

Operators now have tools to check announcements. They record in public registries which prefixes they intend to originate, and filter their customers' announcements against them. With **RPKI**, the holder of an address block signs a statement saying which autonomous system may originate it, and routers can reject announcements that contradict the statement. The **MANRS** initiative, supported by the Internet Society, asks operators to commit to filtering, preventing spoofed source addresses, keeping contact details current and publishing their routing information. None of these measures is complete, but each makes a mistake like 2008's less likely to spread.

## Two connections at the edge

For an organisation with a main link and a backup, the simplest design is two default routes of different priority: the router uses the better one and falls back when it disappears. The catch is that a link can look healthy while nothing beyond it works, for instance when the provider's own network has failed. Good routers therefore test a destination beyond the provider through each link and switch when the test fails. Each provider hands out different public addresses, so after a switch the organisation appears to the world at a new address: calls and downloads in progress break and must be restarted. Most small organisations can accept that. Keeping the same addresses across two providers requires one's own address block and autonomous system number, obtained in Africa from AFRINIC, and running BGP with both providers, which only larger organisations can justify. Whatever the design, test the failover on purpose, not by waiting for an outage.

## Exercises

1. Add a route 10.20.5.128/25 to the lookup table and predict where 10.20.5.200 and 10.20.5.9 go before running the program.
2. Change the cost of the link between C and B to 6 and compute the new shortest paths by hand, then check.
3. Run `traceroute` (or `tracert` on Windows) to a site hosted locally and one abroad. Where do the paths leave the country?
4. Explain why a provider would prefer a longer path through a customer over a shorter one through its own provider.
5. What would have limited the damage in 2008: a check at Pakistan Telecom, at its provider or elsewhere? Which is most realistic to require?

## Summary

Routers forward each packet by longest prefix match, sending everything unknown along the default route. Link-state protocols build a map and compute shortest paths; distance-vector protocols share distances. A time to live stops loops. Between autonomous systems, BGP shares reachability according to business policy, and exchange points keep local traffic local. Because BGP trusts announcements, filtering and RPKI are needed to limit hijacks.
