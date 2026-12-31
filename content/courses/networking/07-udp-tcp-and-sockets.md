---
title: UDP, TCP and Sockets
summary: How data reaches the right program, how TCP builds a reliable stream on an unreliable network and how programs use both through sockets.
practice: 150
objectives:
  - Explain how port numbers and sockets direct data to the right program.
  - Compare UDP and TCP and choose between them for a given application.
  - Describe how TCP uses sequence numbers, acknowledgements, retransmission and windows.
  - Write a small client and server and frame messages correctly over a byte stream.
terms:
  - term: Port
    definition: A 16-bit number that identifies which program or service on a host the data is for.
  - term: Socket
    definition: The interface through which a program sends and receives data over the network.
  - term: Datagram
    definition: A self-contained message sent without any connection or guarantee of arrival, as in UDP.
  - term: Three-way handshake
    definition: The exchange of three segments by which TCP opens a connection and agrees starting sequence numbers.
  - term: Acknowledgement
    definition: The receiver's statement of the next byte it expects, which confirms everything before it.
  - term: Flow control
    definition: Keeping a fast sender from overrunning a slow receiver, in TCP by a window that the receiver advertises.
sources:
  - peterson-davie
  - rfc768
  - rfc9293
  - rfc7323
  - rfc9000
  - rfc4987
  - time-panix
  - panix-rosen
  - bernstein-syncookies
quiz:
  - q: What does a port number identify?
    options:
      - A socket in the wall of the building.
      - A program or service on a host.
      - The router that forwards the packet.
      - The person using the computer.
    answer: 1
    why: The IP address finds the machine; the port finds the program on it.
  - q: What identifies one particular TCP connection?
    options:
      - The server's port number alone.
      - The domain name of the server.
      - The source and destination addresses and ports.
      - The MAC address of the client.
    answer: 2
    why: Thousands of clients can use port 443 at once because their addresses and ports differ.
  - q: What does UDP promise about a datagram?
    options:
      - That it arrives in order.
      - That it arrives, though perhaps out of order.
      - Neither that it arrives nor that it arrives in order.
      - That it arrives encrypted.
    answer: 2
    why: An application that needs reliability on top of UDP must add it itself.
  - q: A receiver sends the acknowledgement number 8001. What does it mean?
    options:
      - It has received 8,001 segments.
      - Byte 8001 has been lost for good.
      - The connection will close after 8,001 bytes.
      - Every byte before 8001 has arrived, and 8001 is expected next.
    answer: 3
    why: Acknowledgements are cumulative.
  - q: Why does a long round-trip time limit throughput when the window is small?
    options:
      - Long paths always lose more packets.
      - The receiver encrypts each byte.
      - Bits travel more slowly over long distances.
      - The sender must stop after a window of data and wait for acknowledgements to return.
    answer: 3
    why: At most one window can be in flight during each round trip.
  - q: Why must a program using TCP mark where each message ends?
    options:
      - TCP delivers a stream of bytes, which may split or join what was sent.
      - TCP delivers each message twice.
      - TCP discards messages it cannot understand.
      - Ports change between messages.
    answer: 0
    why: The boundaries of the sending calls are not preserved.
  - q: What do SYN cookies let a server do?
    options:
      - Answer a connection request without storing anything until the client proves it received the reply.
      - Remember returning visitors in the browser.
      - Encrypt the contents of every segment.
      - Block all traffic from other countries.
    answer: 0
    why: The details are encoded in the server's starting sequence number.
---

A packet that reaches the right machine is only halfway home. The clinic's server runs a patient database, a web application and a backup program; a laptop runs a browser with dozens of tabs, a mail program and a video call. Something must hand each arriving piece of data to the right program and, for most programs, must make sure that nothing is lost or scrambled on the way. That is the work of the **transport layer**, which operates only in the hosts at the two ends. Its two long-established protocols, UDP and TCP, offer very different bargains, and almost every application rests on one of them.

## Ports and sockets

IP delivers a packet to a network interface. To take it further, to a program, the transport layer adds two **port** numbers between 0 and 65,535 to everything it sends: a source port and a destination port. A server waits, or **listens**, on a known port so that clients know where to find it. A client is usually given a temporary, high-numbered port by its operating system for each connection. The two addresses, the two ports and the protocol together identify one conversation, which is how a single server can hold thousands of connections on port 443 at once.

| Port | Protocol | Service |
|---|---|---|
| 22 | TCP | Secure shell, for remote administration |
| 25 | TCP | Mail between servers |
| 53 | UDP and TCP | The domain name system |
| 67 and 68 | UDP | DHCP, which chapter 5 described |
| 123 | UDP | Time synchronisation |
| 443 | TCP and UDP | HTTPS, including HTTP/3 over QUIC |

Numbers below 1,024 are assigned to established services, and on many systems only an administrator may listen on them. Programs reach the network through **sockets**, an interface that spread from the Berkeley version of Unix and that every operating system now offers with small variations. A program creates a socket, attaches it to an address and port if it needs a particular one and then uses it to send and receive.

## UDP: a message and nothing more

The **User Datagram Protocol** adds very little to IP: a header of eight bytes holding the source port, destination port, length and checksum. Each send produces one **datagram**, which arrives whole or not at all. UDP opens no connection, resends nothing, does not put datagrams back in order and does not slow down when the network is busy. An application that needs any of those must provide it.

```python
import socket

server = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
server.bind(("127.0.0.1", 0))              # 0 asks the system for any free port
server.settimeout(5)

client = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
for reading in (b"fridge=4.2", b"fridge=4.4"):
    client.sendto(reading, server.getsockname())

for _ in range(2):
    data, sender = server.recvfrom(1024)
    print("received", data.decode())

client.close()
server.close()
```

```text
received fridge=4.2
received fridge=4.4
```

Within one machine the loopback interface delivers reliably, so the example behaves well. Across a real network either reading might never arrive, and without the timeout the program would wait for ever.

This bareness suits some work. A name lookup is one question and one answer, each fitting in a datagram, so setting up a connection first would only add delay; if no answer comes, the client asks again. Live voice and video would rather lose a fragment of sound than receive it late, since a resent packet arrives after its moment has passed. Time synchronisation and network discovery also use UDP. Keep datagrams small, around 1,200 bytes or less, so that they are not broken into fragments on the way, which raises the chance that the whole message is lost.

## TCP: a reliable stream

The **Transmission Control Protocol**, specified today in RFC 9293, offers far more: a stream of bytes delivered complete, in order and without duplicates, or else an error. To manage that, the two ends first open a **connection** and keep track of what has been sent and received.

```diagram
type: sequence
caption: The three-way handshake, after which data can flow in both directions.
messages:
  - { from: "Client", to: "Server", label: "SYN: my numbering starts at 1000" }
  - { from: "Server", to: "Client", label: "SYN and ACK 1001: mine starts at 5000" }
  - { from: "Client", to: "Server", label: "ACK 5001" }
  - { from: "Client", to: "Server", label: "Data: bytes from 1001 onwards" }
```

The **three-way handshake** lets each side choose a starting sequence number and confirm that the other received it. Real starting numbers are chosen to be hard to guess, unlike the round ones shown. The handshake costs a full round trip before the client's first byte, which is why applications that open many short connections feel distance keenly, and why protocols such as HTTP keep connections open for reuse.

## Sequence numbers and acknowledgements

TCP numbers every byte. The sender cuts the stream into **segments**, each labelled with the number of its first byte, and the receiver replies with an **acknowledgement** number, the next byte it expects. If a segment goes missing, the receiver keeps whatever arrives after it but goes on acknowledging the same number until the gap is filled.

```python
def receiver(arrivals):
    held, expected = {}, 0
    for start, data in arrivals:
        held[start] = data
        while expected in held:
            expected += len(held[expected])
        print(f"bytes {start:>2}-{start + len(data) - 1:<2} arrive, ACK {expected}")
    return "".join(held[start] for start in sorted(held))

words = ["The ", "resu", "lts ", "are ", "here", " now"]
segments = [(4 * i, word) for i, word in enumerate(words)]
late = [segments[i] for i in (0, 1, 3, 4, 5, 2)]       # the third segment is delayed
print(repr(receiver(late)))
```

```text
bytes  0-3  arrive, ACK 4
bytes  4-7  arrive, ACK 8
bytes 12-15 arrive, ACK 8
bytes 16-19 arrive, ACK 8
bytes 20-23 arrive, ACK 8
bytes  8-11 arrive, ACK 24
'The results are here now'
```

The repeated acknowledgements are a signal in themselves. When a sender receives the same acknowledgement three more times, it concludes that a segment has been lost and sends it again at once, which is called **fast retransmit**. If no acknowledgements arrive at all, a retransmission timer, set from measured round-trip times, expires; the sender resends and waits longer after each further failure. **Selective acknowledgement**, widely supported, also reports which later blocks have arrived, so that only the gaps need to be sent again.

## The window and flow control

A receiver has only so much buffer space. In every segment it sends, it advertises how many more bytes it can take, the **receive window**, and the sender never has more unacknowledged data in flight than that. This is **flow control**. If an application stops reading, the window closes to zero and the sender pauses, probing from time to time until space appears. The window also caps the speed, since at most one windowful can be sent per round trip:

```python
window = 65_535                                  # bytes, the largest without scaling
for rtt_ms in (2, 40, 150, 600):
    limit = window * 8 / (rtt_ms / 1000) / 1_000_000
    print(f"round trip {rtt_ms:>3} ms: at most {limit:6.1f} Mbit/s")
```

```text
round trip   2 ms: at most  262.1 Mbit/s
round trip  40 ms: at most   13.1 Mbit/s
round trip 150 ms: at most    3.5 Mbit/s
round trip 600 ms: at most    0.9 Mbit/s
```

The original header field cannot describe a window larger than 65,535 bytes, which on a long, fast path would leave most of the link idle. The **window scale** option in RFC 7323, agreed during the handshake, multiplies it, so modern systems can keep many megabytes in flight. Flow control protects the receiver. Protecting the network between the two ends is a separate mechanism, congestion control, the subject of the next chapter.

## Closing and aborting

Each direction of a TCP connection closes separately. A side with nothing more to send transmits a segment flagged FIN; the other acknowledges it and, once it too has finished, sends its own. The side that closed first then waits a short while, in a state called **TIME-WAIT**, so that a delayed segment from the old connection cannot be mistaken for part of a new one, and so that the last acknowledgement can be resent if it was lost.

A segment flagged RST, for reset, aborts at once. It is the usual reply to a connection request for a port on which nothing is listening. The difference between two common errors follows. "Connection refused" generally means that a reset came back: the machine is reachable, but the service is not listening, or something is rejecting it actively. A connection that hangs and then times out generally means that packets are vanishing without any answer, often dropped by a firewall or sent to an address where nothing exists. That distinction is one of the most useful clues in troubleshooting.

## A stream has no message boundaries

TCP guarantees the order of bytes, not the shape of the calls that sent them. Two messages sent separately may arrive joined in one read, and one long message may arrive in several pieces. A program that assumes each read returns exactly one message works on a quiet test network and fails in real use. The remedy is **framing**: the application marks where each message ends, with a delimiter such as a new line, or by sending the length first.

```python
def encode(text):
    data = text.encode()
    return len(data).to_bytes(2, "big") + data       # two bytes of length, then the message

def frames(chunks):
    buffer = b""
    for chunk in chunks:
        buffer += chunk
        while len(buffer) >= 2:
            size = int.from_bytes(buffer[:2], "big")
            if len(buffer) < 2 + size:
                break                                 # wait for the rest
            yield buffer[2:2 + size].decode()
            buffer = buffer[2 + size:]

stream = encode("register 1042") + encode("pay 5000")
chunks = [stream[:1], stream[1:9], stream[9:20], stream[20:]]
print([len(chunk) for chunk in chunks])
print(list(frames(chunks)))
```

```text
[1, 8, 11, 5]
['register 1042', 'pay 5000']
```

The stream arrives in awkward pieces, one of them a single byte, and both messages are still recovered exactly. A real program should also refuse any length larger than it is prepared to accept, or a faulty or hostile sender could make it wait for, or reserve, far more than it should.

## A small server and client

The server below accepts one connection, reads a line and answers it. The client connects, sends a request and prints the reply. Both run in one program, the server in its own thread.

```python
import threading

def serve(listener):
    connection, _ = listener.accept()
    with connection:
        connection.settimeout(5)
        request = connection.makefile("rb").readline()
        connection.sendall(b"OK " + request)

listener = socket.create_server(("127.0.0.1", 0))
thread = threading.Thread(target=serve, args=(listener,))
thread.start()

with socket.create_connection(listener.getsockname(), timeout=5) as client:
    client.sendall(b"GET patient 1042\n")
    print(client.makefile("rb").readline().decode().strip())

thread.join()
listener.close()
```

```text
OK GET patient 1042
```

Three habits make such programs dependable. Set a **timeout** on every network operation, because the other side can vanish without saying goodbye, when its power fails or it walks out of radio range, leaving a connection that looks open for a very long time. Use `sendall`, since a plain `send` may transmit only part of the data. And treat everything received as untrusted input, to be checked before it is used. Real servers handle many connections at once, using threads, processes or asynchronous input and output, and encrypt connections that carry anything that matters, as chapter 10 describes.

## Choosing a transport

| Property | UDP | TCP |
|---|---|---|
| Setting up | No connection | Three-way handshake |
| Delivery | May be lost, repeated or reordered | Complete and in order, or an error |
| Message boundaries | Preserved | Not preserved |
| Congestion control | Left to the application | Built in |
| Typical uses | Name lookups, live voice and video, discovery | Web pages, mail, file transfer, databases |

A third choice has become important. **QUIC**, standardised in 2021 as RFC 9000, runs over UDP and provides its own reliable, encrypted streams. It combines setting up the connection and the encryption into fewer round trips; a lost packet delays only the stream it belongs to, not every stream sharing the connection; and a connection can survive a change of network, as when a phone moves from Wi-Fi to mobile data. HTTP/3 is built on it. Because UDP adds so little, it serves as a base on which new transport designs can be deployed in applications, without waiting for every operating system and network device to change.

## Connections that are never completed

The handshake asks a server to remember a stranger before the stranger has proved anything. For each connection request it replies and keeps a record of the half-open connection, in a queue of limited size, while it waits for the final acknowledgement. An attacker who sends a stream of requests with forged source addresses receives no replies and completes nothing, yet fills the queue, so that genuine clients are turned away. This is a **SYN flood**.

> [!CASE] Panix, September 1996
> Panix, one of the first Internet service providers in New York, came under this attack from 6 September 1996, by the account of its co-founder Alexis Rosen. Its mail servers could no longer accept mail, and other services were targeted afterwards. The source addresses were random and false, which made the flood hard to trace and hard to block with a simple rule. After Panix spoke publicly, other organisations reported that they had been attacked in the same way, as Time magazine described at the time.
>
> Engineers answered within weeks with larger queues, shorter waits for half-open connections and a more radical idea from Daniel J. Bernstein and Eric Schenk, **SYN cookies**. The episode left a design lesson that reaches far beyond TCP: a server should commit as little as possible to a request until the sender has shown that it can receive the answer.

With SYN cookies the server stores nothing when a request arrives. It encodes the essential details, mixed with a secret, into the starting sequence number of its reply. Only a client that actually received the reply can acknowledge the right number, and only then does the server set up the connection, recovering the details from the number. Some optional features of the handshake cannot be fully carried this way, so many systems use cookies only when the queue is filling. RFC 4987 describes this and other defences, and notes that the weakness itself had been recognised as early as 1994.

## Exercises

1. Choose UDP or TCP for each and justify the choice: transferring a payroll file, a sensor reporting a temperature every ten seconds, a video consultation and a software update.
2. Change the receiver program so that the third segment never arrives. What would a real sender eventually do, and what would the application see in the meantime?
3. Rewrite the framing example to use new lines as delimiters. What must the program do if a message can itself contain a new line?
4. Use the window calculation to find the window needed to fill a 100 Mbit/s link with a round trip of 150 ms.
5. Run the server and client as two separate programs, then start the client while the server is not running. Which error appears, and which segment produced it?

## Summary

Ports and sockets deliver data to programs. UDP sends separate datagrams with no guarantees, which suits short questions and live media. TCP opens a connection with a three-way handshake, numbers every byte, retransmits what is lost and limits the data in flight to the receiver's window. Because it delivers a stream, applications must mark message boundaries. QUIC builds encrypted, reliable streams on UDP. A server that commits resources before a client proves it can hear is open to flooding.
