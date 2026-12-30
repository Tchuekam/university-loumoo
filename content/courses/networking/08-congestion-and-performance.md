---
title: Congestion and Performance
summary: Why a working network can still feel broken, how senders share capacity without central control and how to measure and improve what users experience.
practice: 120
objectives:
  - Distinguish latency, throughput, loss and jitter and say which applications each affects.
  - Calculate a bandwidth-delay product and explain how queueing delay grows with load.
  - Describe slow start, congestion avoidance and the reaction to loss in TCP.
  - Diagnose bufferbloat and choose a remedy at the bottleneck.
terms:
  - term: Latency
    definition: The time data takes to travel, usually measured as the round trip there and back.
  - term: Throughput
    definition: The rate at which data is actually delivered end to end.
  - term: Jitter
    definition: The variation in delay from one packet to the next.
  - term: Congestion window
    definition: The sender's own limit on data in flight, adjusted according to signs of congestion.
  - term: Slow start
    definition: The opening phase of a TCP connection, in which the congestion window doubles each round trip.
  - term: Bandwidth-delay product
    definition: A link's capacity multiplied by its round-trip time, the data needed in flight to keep it full.
  - term: Bufferbloat
    definition: Long delays caused by oversized buffers that stay full.
sources:
  - peterson-davie
  - jacobson-1988
  - rfc5681
  - rfc9438
  - bbr-draft
  - gettys-2011
  - rfc3168
  - rfc8290
quiz:
  - q: What is jitter?
    options:
      - The share of packets lost on a path.
      - The variation in delay between packets.
      - The maximum rate of a cable.
      - The time taken to open a connection.
    answer: 1
    why: Live voice and video suffer when packets arrive unevenly.
  - q: What does the bandwidth-delay product tell a sender?
    options:
      - How many users a link can serve.
      - How much a month of data costs.
      - How much data must be in flight to keep the path full.
      - How long a packet may live.
    answer: 2
    why: A window smaller than this leaves capacity unused.
  - q: What happens to queueing delay as a link approaches full use?
    options:
      - It grows sharply, far faster than the load.
      - It stays constant.
      - It falls, because the link is busy.
      - It grows in exact proportion to the load.
    answer: 0
    why: Packets arrive unevenly, and a nearly busy link has little spare time to clear bursts.
  - q: After a loss detected by duplicate acknowledgements, loss-based TCP
    options:
      - doubles its window to recover the lost time.
      - closes the connection.
      - ignores it and keeps the same rate.
      - reduces its window substantially and then probes upwards again.
    answer: 3
    why: Loss is taken as a sign that a queue on the path has overflowed.
  - q: What made the 1986 congestion collapse so severe?
    options:
      - All the cables failed at once.
      - Hosts kept resending into a full network, so capacity was spent on duplicates.
      - The routers ran out of addresses.
      - A virus flooded the network.
    answer: 1
    why: Retransmissions added load exactly when the network could carry none.
  - q: A call breaks up whenever someone uploads a large file. Which remedy addresses the cause?
    options:
      - A longer cable to the computer.
      - A newer web browser.
      - Queue management or priority at the router where the upload meets the slow line.
      - Turning off encryption on the call.
    answer: 2
    why: The delay builds up in the queue at the bottleneck.
  - q: Why can prioritising voice traffic not solve every problem?
    options:
      - Priority shares out capacity but does not create any.
      - Voice packets cannot be marked.
      - Routers ignore all markings everywhere.
      - Priority makes packets larger.
    answer: 0
    why: If the link is too small for everything that matters, something will still wait.
---

The network works: pages load, mail arrives, the doctor can see a patient's record. Yet video calls stutter every afternoon and the records system "hangs" for several seconds at a time. Nothing is broken in the sense of a cut cable. The trouble lies in performance, in how long data takes, how much arrives and how evenly, and above all in how the capacity of shared links is divided among everyone who wants it. No central authority does that dividing. The computers at the ends of connections do it themselves, by rules built into TCP and its successors.

## Four measures of performance

Speed tests report one number, usually download throughput, and users call any problem "slowness". Four different measures lie behind that word.

| Measure | What it is | What suffers when it is poor |
|---|---|---|
| Latency | Time to get there and back | Calls, remote desktops and anything with many exchanges |
| Throughput | Useful data delivered per second | Downloads, backups and video quality |
| Loss | Share of packets that never arrive | Everything, through resending; sound drops out |
| Jitter | Variation in delay | Live voice and video |

They are not interchangeable. A web page that fetches forty small resources one after another is limited by latency: a faster line barely helps. A nightly backup cares about throughput and hardly at all about delay. A call needs modest capacity but low latency, little jitter and little loss. Before changing anything, find out which of these is poor, and when.

## Where the delay comes from

Chapter 1 divided delay into the time to push bits onto a link, the time for signals to travel, processing in devices and waiting in queues. The first two follow from the link; the last depends on everyone else. Together, the capacity of a path and its round-trip time determine how much data must be on the way at once to use it fully, the **bandwidth-delay product**:

```python
paths = [("office LAN", 1000, 1), ("city fibre", 100, 20),
         ("to Europe", 50, 150), ("satellite", 50, 600)]
for name, mbit, rtt_ms in paths:
    in_flight = mbit * 1_000_000 * (rtt_ms / 1000) / 8      # bytes
    print(f"{name:11}{mbit:>5} Mbit/s x {rtt_ms:>3} ms = {in_flight / 1000:>7.1f} KB")
```

```text
office LAN  1000 Mbit/s x   1 ms =   125.0 KB
city fibre   100 Mbit/s x  20 ms =   250.0 KB
to Europe     50 Mbit/s x 150 ms =   937.5 KB
satellite     50 Mbit/s x 600 ms =  3750.0 KB
```

A single connection to Europe needs nearly a megabyte in flight to fill a 50 Mbit/s path, far more than the unscaled window of chapter 7 allows. Long paths therefore feel much slower than their advertised capacity unless windows are large, and recover slowly after losses.

## Queues and utilisation

Where traffic from several links converges on a slower one, such as the office's connection to its provider, packets wait in a queue. Because arrivals are uneven, delays grow much faster than the load. A simple model with random arrivals shows the shape, for full-sized packets on a 10 Mbit/s line:

```python
service_ms = 1500 * 8 / 10_000_000 * 1000        # time to send one packet
for load in (0.1, 0.5, 0.8, 0.9, 0.99):
    print(f"link {load:.0%} busy: about {service_ms / (1 - load):6.1f} ms per packet")
```

```text
link 10% busy: about    1.3 ms per packet
link 50% busy: about    2.4 ms per packet
link 80% busy: about    6.0 ms per packet
link 90% busy: about   12.0 ms per packet
link 99% busy: about  120.0 ms per packet
```

Real traffic is burstier than the model assumes, which makes matters worse. The practical lesson is that a link should not be planned to run full: the last few per cent of capacity are bought with long waits. If the queue fills completely, arriving packets are discarded.

## Congestion and collapse

A network is **congested** when more traffic arrives at some link than it can carry. A little congestion is normal and self-correcting. The danger is what senders do about loss. If they respond to missing acknowledgements by sending more, or sooner, the queues fill with copies, useful throughput falls and the problem feeds itself.

> [!CASE] The congestion collapse of 1986
> In October 1986 the early Internet suffered the first of a series of **congestion collapses**. By Van Jacobson's account, throughput between Lawrence Berkeley Laboratory and the University of California at Berkeley, sites a few hundred metres apart, fell from 32 kbit/s to 40 bit/s, roughly a thousandth of the usual rate. Among the causes were retransmission timers that fired too soon, so that hosts resent packets that were merely delayed, adding load to a network that was already full.
>
> Jacobson, working with Michael Karels, changed the TCP in Berkeley Unix: better estimates of round-trip time and its variation, longer waits after each failure, a gentle start for new connections and a smaller window when congestion appears. Their 1988 paper, "Congestion Avoidance and Control", remains the basis of how the Internet shares capacity. The fix was made entirely in the software of the computers at the ends; the routers between them did not change.

## Slow start and congestion avoidance

Besides the receiver's window of chapter 7, a sender keeps its own **congestion window**, a guess at what the path can bear, and uses the smaller of the two. It cannot know the path's capacity, so it probes. In **slow start**, beginning with a few segments, commonly ten today, the window doubles each round trip. Past a threshold, in **congestion avoidance**, it grows by about one segment per round trip. A loss signalled by duplicate acknowledgements cuts the window sharply; a timeout, a graver sign, returns it to the start. A much simplified simulation, with a bottleneck that overflows above forty segments, shows the result:

```python
def window_over_time(rounds, capacity=40):
    window, threshold, history = 1, 64, []
    for _ in range(rounds):
        history.append(window)
        if window > capacity:                      # the queue overflows: a loss
            threshold = max(window // 2, 2)
            window = threshold
        elif window < threshold:
            window = min(window * 2, threshold)    # slow start
        else:
            window += 1                            # congestion avoidance
    return history

print(window_over_time(28))
```

```text
[1, 2, 4, 8, 16, 32, 64, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]
```

The sawtooth is the signature of loss-based congestion control: climb, lose, back off, climb again. Because every well-behaved sender follows the same rule, connections sharing a bottleneck tend towards comparable shares, although those with shorter round trips grow faster and get more.

```diagram
type: cycle
caption: The rhythm of loss-based congestion control.
steps:
  - { label: "Start", detail: "The window doubles each round trip" }
  - { label: "Probe", detail: "About one more segment each round trip" }
  - { label: "Loss", detail: "A queue on the path overflows" }
  - { label: "Back off", detail: "The window is cut and probing resumes" }
```

## Newer approaches

The classic rule recovers slowly on long, fast paths, where adding one segment per round trip takes an age to refill the pipe after a loss. **CUBIC**, specified in RFC 9438 and the default in Linux, Windows and Apple systems, grows the window as a cubic curve of the time since the last loss: quickly when far below the previous maximum, cautiously near it and then boldly beyond. **BBR**, developed at Google and still an IETF draft in 2026, takes a different approach: it estimates the rate at which data is being delivered and the minimum round-trip time, and paces its sending to match, instead of filling queues until something is lost.

Radio links complicate matters, because a packet lost to interference looks to the sender like a sign of congestion. Wi-Fi and mobile networks therefore resend lost frames on the radio link itself to hide such losses, at the cost of extra delay. Routers can also warn of congestion without dropping anything, by marking packets with **Explicit Congestion Notification**, RFC 3168; the receiver reports the mark and the sender slows down.

## Bufferbloat and queue management

Memory is cheap, and many devices were built with very large buffers so that they would rarely drop packets. Loss-based senders keep increasing their rate until something is dropped, so they fill whatever buffer exists. The result is **bufferbloat**: a full queue that adds hundreds of milliseconds, sometimes seconds, to every packet behind it. It is why a single upload can ruin a call, and why a connection that tests fast can feel painfully slow when in use. Jim Gettys and Kathleen Nichols drew wide attention to it in 2011.

The cure is **active queue management**, which acts before the queue is full. CoDel drops or marks packets when they have been waiting too long, and **FQ-CoDel**, described in RFC 8290, also gives different connections their own queues, so that a small call is not stuck behind a large download. Many routers offer this as "smart queue management". It works only where the queue actually forms, so the router's sending rate is usually set slightly below the true speed of the line, which moves the queue from the modem, which cannot manage it, into the router, which can.

## Priorities and limits

Within a network one controls, traffic can be marked by importance, and routers can give some classes preference. The standard method, differentiated services, sets a few bits in the IP header; voice is commonly given priority, backups the lowest. Limits can also cap a guest network's share of the line, so that visitors cannot starve the clinical systems. Priority divides capacity; it does not create any. If the traffic that matters exceeds the link, the answer is more capacity or less traffic, for instance by running large synchronisations at night. The public Internet generally ignores such markings once traffic leaves one's own network.

## Designing around delay

Capacity can usually be bought; the speed of light cannot be changed. When distance dominates, the remedy is to need fewer round trips. Reusing connections avoids repeating handshakes. Fetching things in parallel, as HTTP/2 and HTTP/3 allow, stops one request waiting behind another. Keeping copies close to users, in a browser cache, a local server or a content delivery network with a site in the region, turns a journey to another continent into one across town. Sending less helps everywhere, but most of all on slow links: compressed text, images sized for the screen and software that transfers only what has changed.

For places where connectivity is poor or intermittent, the strongest design keeps working without it. A point-of-sale or patient records application that stores entries locally and synchronises when the link returns feels instant to its user and survives outages, at the price of handling conflicts when two copies change the same record. Deciding how those conflicts are resolved is part of the design, not something to discover later. A network engineer cannot make a distant server near, but can tell the people choosing software what the distance will cost, preferably before they choose.

## Planning capacity

A single measurement says little about whether a link is large enough. Record how much traffic passes over it through the day and week; most routers and managed switches report byte counts that monitoring software can collect. Look at the busy periods, not the daily average, since a line that averages 20 per cent may be full every weekday afternoon. Note growth over months, because video, cloud backups and new staff all arrive gradually. Before buying a larger line, find out what fills the current one: a single misconfigured backup, running every hour instead of every night, has made many organisations believe they had outgrown their connection. When an upgrade is justified, the record shows the provider and the person paying for it exactly why. Agree in advance what level of busy-hour use will trigger a review, so that the decision is made before users start to complain rather than after. Write the threshold down beside the network diagram.

## Measuring a link

`ping` measures round-trip time and loss; run it for a few minutes rather than a few seconds and look at the spread, not only the average:

```python
import statistics

samples = [31, 29, 33, 30, 140, 31, 32, 30]       # round trips in milliseconds
changes = [abs(a - b) for a, b in zip(samples, samples[1:])]
print(f"min {min(samples)}, median {statistics.median(samples)}, "
      f"mean {statistics.mean(samples):.1f}, max {max(samples)}")
print(f"mean change between samples {statistics.mean(changes):.1f} ms")
```

```text
min 29, median 31.0, mean 44.5, max 140
mean change between samples 33.0 ms
```

One spike pulls the average far from the typical value; the median and maximum describe the experience better. `traceroute` shows where on the path delay enters. A tool such as `iperf3` measures throughput between two machines one controls. Two habits make measurements useful. Test when the network is idle and again while it is busy: a round trip that jumps from 30 to 600 ms during a download is bufferbloat, plain to see. And test at the times when users complain, recording the results so that changes can be compared.

## Exercises

1. For each complaint, name the likely measure: "the call sounds like a robot", "the backup never finishes", "every click takes two seconds".
2. Change the simulation so that the capacity is 100 segments. How many round trips pass before the first loss, and how long to return to that level?
3. Compute the bandwidth-delay product of your own connection from a speed test and a ping to a distant server.
4. Ping a server while uploading a large file and while idle. Compare the results and explain any difference.
5. A clinic's 20 Mbit/s line carries records, calls, guest phones and nightly backups. Propose rules for sharing it, and say what rules alone cannot fix.

## Summary

Latency, throughput, loss and jitter are separate measures that affect different applications. Queueing delay rises steeply as links fill. TCP protects the network by probing for capacity with its congestion window and backing off when it sees congestion, a design born from the collapse of 1986 and refined by CUBIC and BBR. Oversized buffers cause bufferbloat, which queue management cures at the bottleneck. Priority shares capacity but cannot create it, and measurements under load reveal problems that idle tests hide.
