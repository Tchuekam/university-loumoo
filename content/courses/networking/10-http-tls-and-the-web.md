---
title: HTTP, TLS and the Web
summary: What passes between a browser and a server, how TLS keeps it private and authentic and why certificates deserve a calendar.
practice: 150
objectives:
  - Read an HTTP request and response, including methods, status codes and headers.
  - Explain what TLS protects and what it leaves visible.
  - Describe how certificates and certificate authorities establish a server's identity.
  - Diagnose common web failures from status codes and certificate errors.
terms:
  - term: HTTP
    definition: The request and response protocol by which browsers and applications exchange resources with servers.
  - term: Status code
    definition: A three-digit number in an HTTP response that states the result of the request.
  - term: TLS
    definition: Transport Layer Security, which encrypts a connection, protects its integrity and authenticates the server.
  - term: Certificate
    definition: A signed statement binding a public key to the names it may be used for, for a limited period.
  - term: Certificate authority
    definition: An organisation that checks control of names and signs certificates that browsers trust.
  - term: Cookie
    definition: A small value a server asks the browser to store and send back with later requests.
  - term: Cache
    definition: A store of earlier responses that can be reused instead of fetching them again.
sources:
  - peterson-davie
  - rfc9110
  - rfc9113
  - rfc9114
  - rfc9846
  - rfc8555
  - digicert-validity
  - ofcom-o2
  - techcrunch-o2
quiz:
  - q: Which status code says that the requested resource does not exist?
    options:
      - "200"
      - "301"
      - "404"
      - "503"
    answer: 2
    why: Codes beginning with 4 mean the request cannot be fulfilled as made.
  - q: Which three properties does TLS give a connection?
    options:
      - Speed, anonymity and compression.
      - Encryption, integrity and authentication of the server.
      - Routing, addressing and switching.
      - Backup, caching and logging.
    answer: 1
    why: Anonymity is not among them, since addresses remain visible.
  - q: What does a certificate authority check before issuing an ordinary certificate?
    options:
      - That the website's content is truthful.
      - That the applicant controls the names in the certificate.
      - That the server is fast.
      - That the company is profitable.
    answer: 1
    why: A padlock says who you are talking to, not whether they are honest.
  - q: Which of these can an observer on the network still learn about an HTTPS visit?
    options:
      - The passwords typed into forms.
      - Which server address the device is talking to.
      - The cookies sent.
      - The contents of the pages.
    answer: 1
    why: Packets must still be addressed to be delivered.
  - q: What is the main change HTTP/2 brought over HTTP/1.1?
    options:
      - It no longer uses requests.
      - Many requests and responses share one connection at once.
      - It removed status codes.
      - It works only without encryption.
    answer: 1
    why: Requests no longer queue behind one another on a connection.
  - q: Why should certificate renewal be automated?
    options:
      - Permitted lifetimes are short and getting shorter, and forgotten renewals cause outages.
      - Automation makes encryption stronger.
      - Manual certificates are illegal.
      - Browsers require a robot to sign them.
    answer: 0
    why: The maximum for public certificates has been 200 days since March 2026.
  - q: A certificate for *.sanza.example covers which name?
    options:
      - www.sanza.example
      - sanza.example
      - files.records.sanza.example
      - www.sanza.example.org
    answer: 0
    why: A wildcard matches exactly one label.
---

Everything in this course so far meets in the act of opening a web page. The name is resolved, a connection is opened, packets are routed and resent as needed and, at last, the browser asks for a page and the server sends it. The same protocol, HTTP, also carries most of the traffic between applications: a mobile app fetching appointments, a payment service confirming a transfer. This chapter follows such a request and explains the protection around it.

## A request from end to end

```diagram
type: flow
caption: What happens when a browser opens a page over HTTPS.
steps:
  - { label: "Find the address", detail: "DNS, chapter 9" }
  - { label: "Connect", detail: "TCP handshake, chapter 7" }
  - { label: "Secure", detail: "TLS handshake and certificate check" }
  - { label: "Ask", detail: "An HTTP request" }
  - { label: "Answer", detail: "An HTTP response with the content" }
```

The address of a resource is its **URL**. In `https://records.sanza.example/patients/1042?view=summary`, `https` says which protocol and that it is encrypted, `records.sanza.example` names the server, `/patients/1042` is the path to the resource and `view=summary` is a query that refines the request. The port is implied: 443 for HTTPS, 80 for plain HTTP.

## Requests and responses

HTTP, defined in RFC 9110, is a conversation of requests and responses. A request has a **method**, a path, a set of **headers** that carry details such as the host name, accepted formats and credentials, and sometimes a body. `GET` asks for a resource and should change nothing; `POST` submits data to be processed; `PUT` and `PATCH` replace or modify; `DELETE` removes. A response carries a **status code**, headers and usually a body.

| Status | Meaning | Common reason |
|---|---|---|
| 200 | Success | The request worked |
| 301 and 302 | Moved permanently or temporarily | A new address, or a redirect to HTTPS |
| 401 and 403 | Not authenticated, or not allowed | Missing or insufficient credentials |
| 404 | Not found | A wrong path or a removed resource |
| 500 | Server error | A fault in the application |
| 502, 503 and 504 | Bad gateway, unavailable, gateway timeout | A server behind the front one is down or slow |

The first digit is a quick guide: codes beginning with 2 mean success, 3 redirection, 4 that the request cannot be met as made and 5 that the server failed. The program below runs a tiny server and asks it two questions:

```python
import http.client
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        found = self.path == "/patients/1042"
        body = b'{"id": 1042, "name": "test record"}' if found else b"not found"
        self.send_response(200 if found else 404)
        self.send_header("Content-Type", "application/json" if found else "text/plain")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass                                     # keep the output quiet

server = HTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()

for path in ("/patients/1042", "/admin"):
    connection = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=5)
    connection.request("GET", path)
    reply = connection.getresponse()
    print(reply.status, reply.reason, "|", reply.getheader("Content-Type"), "|", reply.read().decode())
    connection.close()

server.shutdown()
server.server_close()
```

```text
200 OK | application/json | {"id": 1042, "name": "test record"}
404 Not Found | text/plain | not found
```

## Headers that matter

Headers are simple name and value lines, and much of the behaviour of the web depends on a few of them. A request and the start of its response might read:

```text
GET /patients/1042 HTTP/1.1
Host: records.sanza.example
Accept: application/json
Cookie: session=...

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store
```

`Host` names the site, so that one server can hold many. `Accept` and `Content-Type` say which formats are wanted and sent. `Authorization` carries credentials, `Set-Cookie` and `Cookie` maintain sessions, `Location` gives the new address in a redirect and `Cache-Control` governs reuse. Headers travel inside the encrypted connection when HTTPS is used, but they are visible to the server and to anything that terminates the encryption on its behalf, so secrets in them deserve care, and logs that record headers should leave out credentials.

## Retrying safely

Networks fail halfway through requests, and a program that does not hear back cannot know whether the server acted. HTTP's methods give some guidance. `GET`, `PUT` and `DELETE` are meant to be **idempotent**: sending them twice has the same effect as sending them once, so they can be retried. `POST` carries no such promise, and repeating it may create a second order or take a payment twice. Services that handle money therefore ask the client to send a unique identifier with each intended operation, often called an idempotency key, and return the original result if the same key arrives again. Any application that retries should also wait a little longer between attempts, and give up after a few, so that a struggling server is not buried under repeats.

## Versions, cookies and caches

HTTP has been reshaped to reduce delay without changing its meaning.

| Version | Runs over | Main change |
|---|---|---|
| HTTP/1.1 | TCP | Connections kept open, but one request at a time on each |
| HTTP/2 | TCP | Many requests share one connection at once |
| HTTP/3 | QUIC over UDP | Independent streams, so one loss delays only its own request |

HTTP itself remembers nothing between requests. A **cookie** is how a site does: the server sends a value, and the browser returns it with later requests, which lets it keep a user signed in. A cookie that identifies a session is as good as a password while it lasts, so it should be sent only over HTTPS and hidden from page scripts, using the `Secure` and `HttpOnly` attributes.

A **cache** keeps copies of responses, in the browser, in a proxy or at a content delivery network near users. Headers such as `Cache-Control` say what may be stored and for how long. Caching static files saves time and data; caching a patient's record on a shared computer would be a serious mistake, so private responses say `no-store`.

## What TLS protects

Plain HTTP can be read and altered by anyone on the path, including anyone on the same open Wi-Fi. **HTTPS** is HTTP carried inside **TLS**, Transport Layer Security. TLS gives three properties: the contents are **encrypted**, any alteration is **detected** and the server is **authenticated**, so the browser knows it is talking to the holder of the name. The current version, TLS 1.3, specified in RFC 9846, completes its handshake in one round trip, and can resume an earlier session even faster.

TLS does not hide everything. An observer still sees which addresses are exchanging data, how much and when, and usually the server's name, which the browser states at the start of the handshake. Nor does it vouch for the server's honesty: a fraudulent site can have a perfectly valid certificate for its own look-alike name.

## The handshake in outline

A TLS handshake does two jobs at once. The client and server each contribute a fresh, temporary key share, and from the two they compute a shared secret that an eavesdropper who sees both shares cannot derive. Then the server proves its identity by signing the conversation so far with the private key matching its certificate. Everything after that is encrypted with keys derived from the shared secret, using fast symmetric ciphers. Because the temporary keys are thrown away, someone who records today's traffic and steals the server's private key next year still cannot decrypt it, a property called **forward secrecy**. TLS 1.3 removed the older key exchange methods that lacked it, along with a number of weak algorithms, which is one reason to disable old protocol versions on servers.

## Certificates and trust

The server proves its identity with a **certificate**, which binds its public key to one or more names for a limited period, signed by a **certificate authority**. Browsers and operating systems hold a list of trusted authorities' root certificates, and accept a certificate whose chain of signatures leads back to one of them, whose dates are current and whose names match the one requested. Before issuing, the authority checks that the applicant controls the name, usually by asking it to publish a value in the DNS or on the website. This is why an attacker who seizes a domain's DNS can obtain valid certificates, as the Sea Turtle case showed.

A wildcard certificate covers one level of names. The rule is easy to state in code:

```python
def covers(pattern, host):
    want, have = pattern.split("."), host.split(".")
    return len(want) == len(have) and all(w in ("*", h) for w, h in zip(want, have))

for host in ("www.sanza.example", "sanza.example", "files.records.sanza.example"):
    print(f"{host:28}{covers('*.sanza.example', host)}")
```

```text
www.sanza.example           True
sanza.example               False
files.records.sanza.example False
```

Programs must check certificates as strictly as browsers do. Python's default context does, and code that switches verification off to silence an error throws away TLS's main protection:

```python
import ssl

context = ssl.create_default_context()
print("certificate required:", context.verify_mode == ssl.CERT_REQUIRED)
print("host name checked:", context.check_hostname)
```

```text
certificate required: True
host name checked: True
```

## What stands between browser and server

A request rarely goes straight to the program that answers it. A **reverse proxy** or load balancer in front receives the connection, often ends the TLS encryption, and passes the request to one of several application servers, which can be added, removed and updated without visitors noticing. A **content delivery network** places such front servers in many cities, caching files near users and absorbing floods of requests. On the client side, an organisation's **forward proxy** may filter outgoing requests. Each layer is another place where a request can fail, which explains the gateway errors: 502 means the front server received a nonsensical or no reply from behind it, 503 that no server is available and 504 that the one behind took too long.

A site should answer plain HTTP only with a redirect to HTTPS, and send a `Strict-Transport-Security` header, which tells browsers to use HTTPS for the site from then on, so that an attacker cannot quietly hold a visitor on the unencrypted version. Pages served over HTTPS should not load scripts or images over plain HTTP, and server software needs updates like any other.

## Expiry and renewal

Certificates expire by design, and the permitted lifetime of public certificates is shrinking. Under rules agreed by the CA/Browser Forum, the maximum fell to 200 days on 15 March 2026 and is due to fall to 100 days in March 2027 and 47 days in March 2029. Renewing by hand will not keep up. Automated issuance, using the ACME protocol of RFC 8555 that services such as Let's Encrypt provide, renews and installs certificates without a person. Automation still needs watching: keep an inventory of certificates, including those inside appliances and software, and raise an alarm well before any expires.

```python
from datetime import date

expiry = {"records.sanza.example": date(2027, 6, 30), "www.sanza.example": date(2027, 1, 20)}
today = date(2026, 12, 30)
for name, ends in sorted(expiry.items(), key=lambda item: item[1]):
    days = (ends - today).days
    print(f"{name:23}{days:>4} days{'   RENEW NOW' if days < 30 else ''}")
```

```text
www.sanza.example        21 days   RENEW NOW
records.sanza.example   182 days
```

> [!CASE] The expired certificate that stopped mobile data, 2018
> On 6 December 2018 mobile data failed for customers of several operators, among them O2 in the United Kingdom and SoftBank in Japan. The cause was a certificate in software from the equipment maker Ericsson, part of the core network that manages data connections, which had expired. Ofcom's account records that the certificate expired at 4.30 that morning, that operators in eleven countries used the software and that O2's second, third and fourth generation data services were affected until about 9.30 that evening. Services that depended on those connections, such as live bus arrival boards, stopped with them.
>
> Nothing was attacked and no cable was cut. A date passed. The case is a reminder that certificates hide in places people do not think to look, inside equipment and software as well as websites, and that knowing where they are, and when they end, is part of running a network.

## When a page will not load

Work through the stages in the diagram. If the name does not resolve, look at the DNS. If the connection times out, look at routing and firewalls. A certificate warning names the problem: an expired certificate, a name that does not match or an issuer that is not trusted, which on a public website should never be clicked past. A status code means the server was reached; a 5xx code points to the application or what stands behind it. The command `curl -v https://example.org` shows each stage, including the certificate and headers, and the developer tools built into browsers show every request a page makes and how long each took. When asking for help, give the exact address, the time, the full error text and whether other people and other networks see the same thing. A screenshot of the certificate details or of the failing request in the developer tools usually answers in a minute what a description takes several messages to establish, so capture it before restarting anything, because a reload may make the evidence disappear.

## Exercises

1. Break down a URL you use into its parts. What does each tell the server?
2. Add a `POST` method to the handler that reads the body and returns its length with status 201.
3. Run `curl -v` against a website and identify the TLS version, the certificate's issuer and expiry and the status code.
4. Change the wildcard function so that it rejects `*.example` as too broad. What rule would you apply?
5. Make an inventory of every certificate your organisation depends on. Who is responsible for each, and how would they know it was about to expire?

## Summary

HTTP exchanges requests and responses with methods, headers and status codes, carried today mostly over HTTP/2 and HTTP/3. Cookies give sessions and caches save time. TLS encrypts, protects integrity and authenticates the server, while leaving addresses and usually server names visible. Trust rests on certificates signed by authorities, which expire, so their renewal must be automated and watched.
