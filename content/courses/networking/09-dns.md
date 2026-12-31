---
title: Names and the DNS
summary: How names are organised and resolved, which records make websites and mail work and why control of a domain name is one of an organisation's most valuable assets.
practice: 120
objectives:
  - Explain the hierarchy of domain names and the roles of registries, registrars and name servers.
  - Trace how a name is resolved and why caching delays changes.
  - Choose the records needed for a website and for email.
  - Protect a domain name against hijacking and recognise the limits of DNSSEC.
terms:
  - term: Domain name
    definition: A hierarchical name such as records.sanza.example, read from the most specific part on the left to the root on the right.
  - term: Zone
    definition: A part of the name hierarchy whose records are managed together on particular name servers.
  - term: Authoritative name server
    definition: A server that holds the official records for a zone and answers for it.
  - term: Recursive resolver
    definition: A server that finds answers on behalf of clients, asking other servers and caching what it learns.
  - term: Resource record
    definition: One entry in a zone, giving a name, a type, a value and how long it may be cached.
  - term: Registrar
    definition: A company through which a domain name is registered and its delegation managed.
  - term: DNSSEC
    definition: Extensions that sign DNS records so that resolvers can check that answers are authentic.
sources:
  - peterson-davie
  - rfc1034
  - rfc1035
  - rfc4033
  - rfc7858
  - rfc8484
  - root-servers
  - iana-cm
  - talos-seaturtle
quiz:
  - q: What does an A record hold?
    options:
      - The name of the mail server.
      - A password.
      - An IPv4 address.
      - The owner's telephone number.
    answer: 2
    why: AAAA records hold IPv6 addresses.
  - q: Which server does a laptop usually ask, expecting it to find the whole answer?
    options:
      - A recursive resolver.
      - The website's own server.
      - A root server.
      - A switch.
    answer: 0
    why: The resolver does the walking from the root and remembers the results.
  - q: Why can a changed DNS record take a while to be seen everywhere?
    options:
      - The root servers update once a month.
      - Resolvers keep old answers until their time to live expires.
      - Records travel by post.
      - Browsers ignore new records.
    answer: 1
    why: Lowering the time to live before a planned change shortens the wait.
  - q: What does an MX record specify?
    options:
      - The maximum size of a file.
      - The address of the website.
      - Which server receives email for the domain.
      - The name of the registrar.
    answer: 2
    why: A priority number allows backup mail servers.
  - q: Who do you normally deal with to register a name and set its name servers?
    options:
      - A root server operator.
      - A browser maker.
      - An internet exchange point.
      - A registrar.
    answer: 3
    why: The registrar passes the registration to the registry that runs the top-level domain.
  - q: What does DNSSEC protect?
    options:
      - The secrecy of which names you look up.
      - That answers are authentic and unaltered.
      - Your web passwords.
      - The speed of lookups.
    answer: 1
    why: Privacy needs encrypted transport, such as DNS over HTTPS or TLS.
  - q: In the Sea Turtle campaign, why did browsers trust the attackers' servers?
    options:
      - The attackers cut the victims' cables.
      - The browsers were very old.
      - Certificates are never checked.
      - Controlling the DNS let the attackers obtain valid certificates for the victims' domains.
    answer: 3
    why: Certificate authorities check control of a domain, which the attackers had gained.
---

The clinic's receptionist types `records.sanza.example` into a browser, not an address. Names are easier to remember than numbers, and they stay the same when a server moves to new hardware or a new provider. Turning names into addresses, and into other information, is the job of the **Domain Name System**, DNS, a database spread across millions of servers that answers billions of questions a day. When it fails or is tampered with, everything that depends on names appears to fail with it.

## A hierarchy of names

A domain name is read from right to left. At the top is the **root**, written as a final dot that is usually left off; below it are top-level domains such as `org`, `com` and the country code `cm`; below those, names that organisations register, and below them, whatever their owners choose. Each level can **delegate** responsibility for the level below to other name servers, so that no one party keeps the whole database.

```diagram
type: tree
caption: Each level of the hierarchy delegates authority for the names beneath it.
root:
  label: Root
  detail: "The starting point of every lookup"
  children:
    - label: cm
      detail: "Cameroon's country code"
    - label: org
    - label: example
      detail: "Reserved for documentation"
      children:
        - label: sanza.example
          detail: "The clinic's zone: www, records, mail"
```

A **zone** is the part of the tree managed together. The clinic's zone holds the records for `sanza.example`, `www.sanza.example` and `records.sanza.example`, kept on its **authoritative name servers**, which are usually run by its registrar or hosting provider.

## Who runs what

The root and the top-level domains are coordinated internationally, with the Internet Assigned Numbers Authority keeping the list of which organisation is responsible for each top-level domain. A **registry** operates each one and keeps the authoritative list of names registered under it. For Cameroon's `.cm`, IANA's record names ANTIC, the national agency for information and communication technologies, which took over from Camtel in 2024. **Registrars** sell registrations to the public and pass them to registries; the organisation or person holding a name is the **registrant**. Renewing on time matters: a lapsed name stops resolving, taking the website and email with it, and may be registered by someone else.

The root itself is served by thirteen named root server identities, lettered A to M, run by a dozen organisations. Each name stands for many machines around the world answering on the same address by anycast, as chapter 6 described, more than a thousand in all.

## How a name is resolved

A laptop does not search the hierarchy itself. Its small **stub resolver** asks a **recursive resolver**, often run by the provider or the organisation, or a public service, to find the answer. If the resolver does not already know it, it asks a root server, which refers it to the servers for the top-level domain; those refer it to the zone's authoritative servers, which give the answer. The following simulation shows the walk, using names and addresses reserved for documentation:

```python
servers = {
    "root":        {"example.": ("refer", "example-tld")},
    "example-tld": {"sanza.example.": ("refer", "ns1.sanza")},
    "ns1.sanza":   {"www.sanza.example.": ("answer", "192.0.2.80")},
}

def resolve(name):
    server = "root"
    while True:
        for suffix, (kind, value) in servers[server].items():
            if name.endswith(suffix):
                break
        else:
            return "no such name"
        print(f"ask {server:12} -> {kind} {value}")
        if kind == "answer":
            return value
        server = value

resolve("www.sanza.example.")
```

```text
ask root         -> refer example-tld
ask example-tld  -> refer ns1.sanza
ask ns1.sanza    -> answer 192.0.2.80
```

In reality each referral names several servers, so that one failing does not stop the lookup.

## Caching and time to live

Repeating that walk for every request would be slow and would overwhelm the servers at the top. Every record therefore carries a **time to live**, in seconds, for which others may keep and reuse it. Resolvers, operating systems and browsers all cache:

```python
records = {"www.sanza.example.": ("192.0.2.80", 300)}      # address, seconds to live
cache = {}

def lookup(name, now):
    address, expires = cache.get(name, (None, 0))
    if now < expires:
        return f"{address} from cache"
    address, ttl = records[name]
    cache[name] = (address, now + ttl)
    return f"{address} from the authoritative server"

print("  0 s:", lookup("www.sanza.example.", 0))
print("100 s:", lookup("www.sanza.example.", 100))
records["www.sanza.example."] = ("198.51.100.9", 300)      # the site moves
print("200 s:", lookup("www.sanza.example.", 200))
print("301 s:", lookup("www.sanza.example.", 301))
```

```text
  0 s: 192.0.2.80 from the authoritative server
100 s: 192.0.2.80 from cache
200 s: 192.0.2.80 from cache
301 s: 198.51.100.9 from the authoritative server
```

At 200 seconds the old address is still served, although the record has changed. People say that a change "is propagating"; in fact old copies are simply expiring. Before moving a service, lower its time to live a day or so in advance, so that caches hold the old address only briefly, then raise it again once the move has worked. Failed lookups are cached too, so creating a record shortly after someone has asked for it may take a while to show.

## Kinds of records

| Type | Holds | Example use |
|---|---|---|
| A | An IPv4 address | Pointing a name at a server |
| AAAA | An IPv6 address | The same over IPv6 |
| CNAME | Another name to look up instead | Pointing `www` at a hosting service |
| MX | Mail server names with priorities | Receiving email for the domain |
| NS | Authoritative server names | Delegating a zone |
| TXT | Text | Proving ownership and mail policies |
| PTR | The name belonging to an address | Reverse lookups in logs and mail checks |

A CNAME cannot sit beside other records for the same name, which is why it is not used at the top of a zone, where the NS and MX records live; providers offer their own equivalents for that case.

## Reading a zone file

The records of a zone are often written in a plain text format. Hosting providers show forms instead, but the form edits the same information:

```text
$ORIGIN sanza.example.
$TTL 3600
@      IN  SOA   ns1.host.example. admin.sanza.example. (2026123001 7200 900 1209600 300)
@      IN  NS    ns1.host.example.
@      IN  NS    ns2.host.example.
@      IN  A     192.0.2.80
@      IN  MX    10 mail.sanza.example.
@      IN  TXT   "v=spf1 mx -all"
www    IN  CNAME sanza.example.
mail   IN  A     192.0.2.25
```

The `@` stands for the zone's own name, and names without a final dot have it appended. The **SOA** record holds the zone's administrative details, including a serial number that secondary servers use to notice changes, and, as its last figure, how long a failed lookup may be cached. The two name servers give resilience. The SPF record here says that only the machines named in the MX records may send mail for the domain, and that messages from anywhere else should fail. A missing final dot is the classic mistake: `mail.sanza.example` without it would be read as `mail.sanza.example.sanza.example`.

The internal address of the records server does not appear. Publishing private addresses tells strangers about the inside of a network and helps no one outside it, so such names belong only on the internal resolver.

## Names for mail

Email depends heavily on the DNS. **MX** records say where mail for a domain should be delivered. Because anyone can write any sender address into a message, three further mechanisms, published as TXT records, help receivers judge authenticity. **SPF** lists the servers allowed to send mail for the domain; **DKIM** publishes a public key with which receivers check a signature added by the sender; and **DMARC** tells receivers what to do when those checks fail and where to send reports. An organisation that sends invoices or results by email should set up all three, or messages may be rejected and forgeries accepted.

## Looking up names yourself

Operating systems include tools that ask the DNS directly, which is invaluable when a fault may involve names:

```bash
nslookup www.sanza.example
dig sanza.example MX
dig +trace www.sanza.example
```

The last command, on systems with `dig`, follows the referrals from the root itself. Reverse lookups use a special branch of the tree, and Python shows the name that is queried:

```python
import ipaddress

print(ipaddress.ip_address("192.0.2.80").reverse_pointer)
```

```text
80.2.0.192.in-addr.arpa
```

## When names stop working

Many faults that look like "the Internet is down" are name faults. If a connection to an IP address works but the same service by name does not, look at the DNS. Check which resolver the device is using, ask it and a second resolver the same question and compare the answers. Ask the authoritative server directly to see the current record, without any cache. Remember that the device, the browser and the resolver may each hold an old answer. Then check the dull causes: a domain registration that has expired, a name server changed during a migration, or a record that was typed into the wrong zone.

Names can also share out work. A zone may list several addresses for one name, and clients will spread across them, or an authoritative server may give different answers in different regions to send users to a nearby site, as content delivery networks do. Because answers are cached, this is a coarse tool: removing a failed server from the DNS does not remove it from clients that already hold its address until their caches expire.

## Transport and privacy

DNS traditionally runs over UDP on port 53, switching to TCP for large answers. The questions and answers travel in clear text, so anyone on the path can see which names are being looked up, and can sometimes alter the replies. **DNS over TLS**, RFC 7858, and **DNS over HTTPS**, RFC 8484, encrypt the exchange between the client and the resolver. They hide lookups from the local network, but the resolver still sees every name, so the choice of resolver is itself a matter of trust. An organisation that filters malicious names through its own resolver should know that some browsers can be set to bypass it with their own encrypted service.

## Attacks and protection

Attackers who control the answers control where traffic goes. One approach tries to plant false answers in a resolver's cache; modern resolvers make this hard by using unpredictable query identifiers and source ports. **DNSSEC** goes further: zones sign their records, and resolvers check a chain of signatures starting at the root, so forged answers are rejected. It protects authenticity, not secrecy, and it helps only if the domain is signed and the resolver validates.

A simpler route is to take over the account that controls the domain. Then every record, including the ones that DNSSEC depends on, can be changed with apparent authority.

> [!CASE] The Sea Turtle DNS hijacking campaign
> In April 2019 researchers at Cisco Talos described a campaign, which they attributed to a state-sponsored actor, that had compromised at least forty organisations in thirteen countries, mainly in the Middle East and North Africa, since early 2017. Rather than attacking their targets directly, the actors gained control of DNS records, through stolen registrar credentials and by compromising registrars, providers and registries. They pointed the targets' names at servers of their own, which relayed traffic to the real services while collecting passwords as users logged in.
>
> Because they controlled the names, they could obtain valid certificates for them, so browsers showed an ordinary padlock. Victims might notice nothing more than a short delay. The case shows that the security of a system depends on everyone who can change its DNS, and that domain accounts deserve the strongest protection an organisation has.

Protect the registrar account with a long unique password and strong multi-factor authentication, preferably a security key; restrict who can change records; ask whether the registry offers a **lock** that requires extra verification before changes; and watch for unexpected changes to name servers and certificates, using monitoring services or the public certificate transparency logs.

## Names inside the organisation

Many organisations run their own resolver that knows internal names, such as `records.sanza.example` pointing to a private address, while forwarding everything else. Use a subdomain of a domain you own for internal names, or `home.arpa` at home, rather than inventing a top-level name that may one day exist in public. Record which internal names exist and why, and remove those of retired equipment, which otherwise mislead whoever troubleshoots next. Devices such as printers also advertise themselves on the local network using multicast DNS, under names ending in `.local`, which is why a laptop can find a printer without any server. That discovery stays within one broadcast domain, so a printer in another VLAN does not appear without a relay or a configured address.

Treat the domain itself as an asset in its own right. Record which registrar holds it, which email address receives renewal notices, when it expires and who is allowed to change it. Renew for several years where possible, keep the contact address on a mailbox that does not depend on the domain itself, and make sure that more than one trusted person can reach the account, so that an absence or a departure never leaves the organisation locked out of its own name.

## Exercises

1. Draw the path of a lookup for `www.sanza.example` when the resolver has the referral for `example` cached but nothing else.
2. A website is moving to a new server on Friday with a current time to live of 86,400 seconds. Plan the changes and their timing.
3. Use `nslookup` or `dig` to find the MX, NS and TXT records of an organisation you know, and explain what each tells you.
4. Change the cache program so that failed lookups are cached for 60 seconds.
5. List who could change the DNS of your organisation's domain today, and what would happen if each account were stolen.

## Summary

The DNS is a hierarchy of delegated zones, resolved by recursive resolvers that walk from the root and cache answers for their time to live. Records of several types serve websites and mail, and mail authentication depends on TXT records. Lookups can be encrypted between client and resolver, and DNSSEC authenticates answers, but the account that controls a domain remains its weakest point unless strongly protected.
