---
title: Finding Faults
summary: A method for diagnosing network problems, the tools that provide evidence and the habits that make failures shorter and less likely to repeat.
practice: 180
objectives:
  - Diagnose a fault systematically, testing one layer at a time.
  - Choose and interpret common diagnostic tools.
  - Investigate intermittent faults with records and timing.
  - Write an incident account that helps prevent the next failure.
terms:
  - term: Hypothesis
    definition: A specific, testable explanation of a fault, to be confirmed or ruled out by evidence.
  - term: Baseline
    definition: Measurements taken while a network works normally, against which faults can be compared.
  - term: Packet capture
    definition: A recording of the packets passing an interface, for detailed analysis.
  - term: ICMP
    definition: The Internet Control Message Protocol, which carries error reports and the echo messages used by ping.
  - term: Out-of-band access
    definition: A way to reach equipment that does not depend on the network being repaired.
  - term: Root cause
    definition: The underlying condition that, once corrected, stops the fault from recurring.
  - term: Post-incident review
    definition: A written account of an outage that records what happened and what will change, without seeking blame.
sources:
  - peterson-davie
  - rfc792
  - wireshark-guide
  - sre-troubleshooting
  - sre-postmortem
  - meta-outage
quiz:
  - q: What is the first step when someone reports that "the network is down"?
    options:
      - Find out exactly what fails, for whom, since when and what changed.
      - Restart every device.
      - Replace the router.
      - Call the provider at once.
    answer: 0
    why: A precise problem statement rules out most causes before any test.
  - q: A laptop can ping 8.8.8.8 but cannot open any website by name. Where should you look first?
    options:
      - Name resolution.
      - The switch ports.
      - The network cable.
      - The laptop's screen.
    answer: 0
    why: The path to the Internet works, so the failing step is the lookup.
  - q: What does a successful ping prove?
    options:
      - That every service on the machine works.
      - That no firewall exists.
      - That the path will stay fast.
      - That the machine answered ICMP echo at that moment.
    answer: 3
    why: A machine may answer ping while its web server is down, or ignore ping while it works.
  - q: Why record measurements while the network is healthy?
    options:
      - To avoid documenting the network.
      - To use up spare disk space.
      - Because tools stop working during faults.
      - So that faults can be compared with normal behaviour.
    answer: 3
    why: Without a baseline, you cannot tell which numbers are unusual.
  - q: What should be true before you capture packets on a network?
    options:
      - The network is broken.
      - You have the latest laptop.
      - You have permission, and you handle the capture as sensitive data.
      - All users are asleep.
    answer: 2
    why: Captures can contain personal information and credentials.
  - q: Why is out-of-band access valuable?
    options:
      - It makes the network faster.
      - It encrypts all traffic.
      - It lets you repair equipment when the normal network path to it has failed.
      - It replaces backups.
    answer: 2
    why: Management that depends on the broken network is lost when it is needed most.
  - q: What is the aim of a blameless post-incident review?
    options:
      - To understand how the system allowed the failure and change it.
      - To keep the outage secret.
      - To find the person at fault and penalise them.
      - To prove that nothing could have been done.
    answer: 0
    why: People report honestly, and fixes address causes rather than individuals.
---

"The internet is down" is the most common fault report and one of the least informative. It may mean that one laptop has lost its Wi-Fi, that a printer is unreachable, that a website is slow, that the provider has failed or that a password has expired. Good fault finding is not a matter of knowing every answer. It is a method for asking the right questions in the right order, gathering evidence and changing one thing at a time until the cause is found and proven.

## A method

Begin with the problem, stated precisely. What exactly fails? For whom: one person, one room, everyone? Since when? Does it ever work? What changed shortly before, in equipment, software, cabling or the weather? These questions often settle the matter before a single test: a fault affecting one device points at that device; one affecting a whole floor points at its switch; one that began on Monday morning points at whatever was done at the weekend.

Then form a **hypothesis**, a specific explanation that a test can confirm or rule out, and test it. If it fails, form another, using what the test taught. Change one thing at a time; changing three leaves you not knowing which mattered, and may add new faults. When the fault is fixed, confirm it with the person who reported it, then write down what it was.

```diagram
type: cycle
caption: Diagnosis is a loop, narrowing the possibilities with each test.
steps:
  - { label: "Describe", detail: "What fails, for whom, since when" }
  - { label: "Suppose", detail: "A testable explanation" }
  - { label: "Test", detail: "One change or measurement at a time" }
  - { label: "Fix and verify", detail: "Confirm with the user and record it" }
```

## Working through the layers

The layers of chapter 1 give an order. Checking from the bottom up, or starting in the middle and moving whichever way the result points, avoids chasing an application fault that is really an unplugged cable.

| Question | Tool | If the answer is no, suspect |
|---|---|---|
| Is there a link? | Link lights, interface status | Cable, port, radio or power |
| Are the settings sensible? | `ipconfig`, `ip address` | DHCP, VLAN or manual settings |
| Does the gateway answer? | `ping` | Local switching or addressing |
| Does an outside address answer? | `ping`, `traceroute` | Router, firewall or provider |
| Do names resolve? | `nslookup`, `dig` | Resolver or DNS records |
| Does the service respond? | Browser, `curl` | The service or a firewall rule |

The same order can be written as a small program, which is a useful way to check that the logic has no gaps:

```python
CHECKS = ["link", "address", "gateway", "outside", "names", "service"]
ADVICE = {
    "link": "check cable, port or Wi-Fi",
    "address": "look at DHCP and the VLAN",
    "gateway": "local switching or addressing",
    "outside": "the router's uplink or the provider",
    "names": "check the DNS resolver",
    "service": "the service itself or a firewall rule",
}

def diagnose(passed):
    for check in CHECKS:
        if check not in passed:
            return f"{check} fails: {ADVICE[check]}"
    return "path works: look at the application or its performance"

print(diagnose({"link"}))
print(diagnose({"link", "address", "gateway", "outside"}))
print(diagnose(set(CHECKS)))
```

```text
address fails: look at DHCP and the VLAN
names fails: check the DNS resolver
path works: look at the application or its performance
```

## Narrowing the search

Three moves cut the number of suspects quickly. **Split** the path: test from the middle, and the result tells you which half holds the fault. If a laptop cannot reach the records server, can it reach the switch's other devices? Can another computer on the server's segment reach it? **Swap** a suspect part for one known to work: another cable, another port, another device. If the fault follows the part, you have found it; if it stays, you have ruled the part out. **Compare** a working case with a failing one: two laptops side by side, one online and one not, usually differ in one setting, such as a manually entered address, an old saved network password or a proxy left over from somewhere else. Each move is cheap, and each should be reversed if it did not help, so that the next test starts from a known state.

## The tools and what they prove

`ping` sends an echo request using **ICMP** and waits for the reply, reporting time and loss. A reply proves that a path works in both directions at that moment. No reply proves less, because many devices and firewalls ignore echo requests. `traceroute` lists the routers on the way, showing where packets stop or delay rises; routers that decline to answer appear as gaps that do not necessarily mean failure. A tool such as `mtr` combines the two over time.

On the machine itself, `ip route` or `route print` shows the routing table, `arp -a` or `ip neigh` shows which hardware addresses have been learned, and `ss` or `netstat` shows which ports are listening and which connections exist. A service that is running but listening only on the loopback address cannot be reached from elsewhere, a common surprise. `curl -v` shows each step of a web request. Vendors' switch and router commands show port errors, address tables and logs.

A **packet capture**, with `tcpdump` or Wireshark, records what actually crosses an interface, which settles arguments that other tools cannot: whether a request left, whether a reply came, what a reset or an error said. Captures contain whatever people send, including personal information and sometimes passwords. Capture only on networks you are responsible for and have permission to examine, collect no more than you need, protect the files and delete them when the work is done.

## Familiar faults and their signs

Experience is largely a memory of signatures. Two devices with the same address produce connections that work for a while, then fail as the neighbours' tables switch between them. A DHCP pool that is too small leaves the latest arrivals with self-assigned 169.254 addresses, often only at busy times. A port in the wrong VLAN gives a device an address from an unexpected range. A clock that is badly wrong makes every certificate look expired or not yet valid. A problem where small requests work but large transfers stall often points to a **maximum transmission unit** mismatch, usually on a tunnel or VPN, where packets too large for some link are silently dropped; testing with large pings that forbid fragmentation reveals it. And when everything fails at once, look at what everything shares: power, the main switch, the router or the line to the provider.

## Intermittent faults

The hardest faults come and go. Record them, with times. A log of a simple check run every minute turns a vague "it drops sometimes" into evidence:

```python
log = """09:00 ok
09:01 ok
09:02 timeout
09:03 timeout
09:04 ok
09:05 ok
09:06 timeout
"""
lines = log.splitlines()
lost = [line.split()[0] for line in lines if line.endswith("timeout")]
print(f"{len(lost)} of {len(lines)} checks failed, at {', '.join(lost)}")
```

```text
3 of 7 checks failed, at 09:02, 09:03, 09:06
```

Run checks towards several targets at once, such as the gateway, the provider and a distant server, to see where along the path the loss begins. Then line the times up against other events: the lift running, the backup starting, the afternoon heat, the neighbour's microwave. Faults that follow a schedule usually have a scheduled cause.

A **baseline**, measurements taken while everything works, tells you what normal looks like: typical round-trip times, how busy the links are, which devices are usually present. Without it, every number looks suspicious or every number looks fine.

## Working with a provider

When the evidence points beyond your own equipment, the provider needs more than "the internet is slow". Give the account or circuit reference, the times the fault occurred, what was affected, what you have already tested and the results, such as ping loss figures and a traceroute showing where delay or loss begins. Say whether it affects all destinations or only some, and whether the backup link behaves differently. Ask for a ticket number, note who you spoke to and when they will respond, and keep your own record of every contact. A clear report reaches someone able to act on it sooner, and a history of dated incidents is the evidence that justifies asking for a credit, an upgrade or a different provider when the service repeatedly falls short of what was promised.

## When the network you need is the broken one

Remote management, monitoring, documentation and even telephones often run over the network itself. If it fails, they fail with it. Keep a copy of the network diagram, configurations and provider contacts somewhere that does not depend on the network, such as a printed folder or a device kept offline. Arrange **out-of-band access** where the stakes justify it: a console cable, a separate mobile connection to the management port or simply a plan for who can reach the building and unlock the cabinet at night.

> [!CASE] The Facebook outage of 4 October 2021
> For about six hours on 4 October 2021, Facebook, Instagram and WhatsApp were unreachable. Meta's engineers explained that a command issued during routine maintenance, meant to assess the capacity of the company's backbone network, instead took down all of the backbone's connections. A tool meant to catch dangerous commands had a fault and did not stop it. The company's DNS servers, designed to withdraw their BGP announcements when they could not reach the data centres, did so, and the rest of the Internet could no longer find Facebook's addresses at all.
>
> Recovery was slow partly because the outage also broke internal tools that engineers would normally use, and remote access to the data centres was gone, so people had to go in person. Each safeguard made sense on its own; together, under a failure nobody had rehearsed, they lengthened it. Testing what happens when a whole system fails, and keeping a way in that does not depend on it, would have helped.

## Communicating and learning

During an outage, tell people what is known, what is being done and when the next update will come, even if nothing has changed. A clinic needs to know whether to switch to paper records. Afterwards, write a short **post-incident review**: a timeline, the impact, the **root cause** and contributing conditions, what worked, what did not and the changes to be made, each with an owner and a date. Ask how the system allowed a reasonable action to cause harm, rather than who made the mistake. Reviews written without blame are honest, and honest reviews are the ones that prevent the next outage.

## Preventing the next one

Most outages in small networks follow a change, an ageing part or a resource running out. Keep a change log, so that the question "what changed?" has an answer. Watch the few measures that give warning: disk space on servers, addresses left in DHCP pools, certificate expiry dates, link use, temperature in the cabinet and the age of the batteries in the uninterruptible power supply. Keep a spare of the parts whose failure would stop work, and the configuration to load onto it. Rehearse the recovery occasionally, for instance by restoring a configuration to the spare switch, because a backup nobody has restored is only a hope. The effort is small compared with a morning in which nobody can see a patient's record.

Finally, keep notes as you diagnose, not afterwards. Write down the time, each test and its result, and each change made, even the ones that did not help. The notes stop you repeating a test, let a colleague take over without starting again and supply the timeline for the review. They also guard against a common trap, in which a fix is applied, something else changes at the same moment and the wrong cause gets the credit. If you cannot make a fault return by undoing the fix, say that the cause is suspected rather than proven, and keep watching. A fault that stops without explanation usually comes back, and the notes made the first time are what make the second search short. Share them with whoever supports the network, so that knowledge of one fault is not lost when the person who solved it is away or moves on to other work. A short shared record beats a long memory.

## Exercises

1. Turn "the printer does not work" into five precise questions, and say what each answer would rule out.
2. Extend the diagnosis program to report a performance fault when all checks pass but the round trip is above a threshold.
3. Capture your own computer's traffic while loading a web page, on your own network. Identify the DNS lookup, the TCP handshake and the TLS handshake.
4. A clinic loses its connection every afternoon around two. List three hypotheses and the measurement that would test each.
5. Write a post-incident review for a fault you have experienced, with at least two changes that would shorten or prevent it.

## Summary

State the problem precisely, then test hypotheses one at a time, moving through the layers. Know what each tool can and cannot prove, and capture packets only with permission. Record intermittent faults with times and compare them with a baseline. Keep documentation and access that survive a failure of the network itself, communicate during outages and review them without blame.
