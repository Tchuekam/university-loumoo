---
title: Public Keys and the Secure Web
summary: How strangers agree a secret over an open network, what signatures and certificates prove and what the padlock in a browser does and does not promise.
practice: 100
objectives:
  - Explain why public-key cryptography lets you communicate securely with someone you have never met.
  - Follow a key agreement with small numbers and say what an eavesdropper can and cannot learn.
  - Describe how digital signatures and certificates tie a key to an identity.
  - State precisely what an HTTPS connection protects.
terms:
  - term: Public key
    definition: The half of a key pair that may be shared with anyone.
  - term: Private key
    definition: The half of a key pair that its owner keeps secret.
  - term: Key agreement
    definition: A method by which two parties compute a shared secret while communicating openly.
  - term: Digital signature
    definition: A value made with a private key that anyone holding the public key can check, showing who approved exactly which data.
  - term: Certificate
    definition: A signed statement that a public key belongs to a named domain or organisation for a limited period.
  - term: Certificate authority
    definition: An organisation trusted by browsers and operating systems to issue certificates after checking the applicant.
  - term: Man-in-the-middle attack
    definition: An attack in which someone relays and alters messages between two parties who believe they are talking directly.
  - term: Forward secrecy
    definition: The property that stealing a long-term key later does not reveal conversations recorded earlier.
sources:
  - rfc8446
  - rfc6797
  - rfc6962
  - rfc6376
  - rfc7208
  - rfc9989
  - nist-pqc
  - diginotar-foxit
  - diginotar-google
  - diginotar-bankrupt
quiz:
  - q: Amara wants to send Brice a file that only Brice can open. Which key protects it?
    options:
      - Brice's public key
      - Amara's public key
      - Brice's private key
      - A key printed on Amara's website
    answer: 0
    why: Only the holder of the matching private key, Brice, can reverse encryption made with his public key.
  - q: A software update carries a valid digital signature from its publisher. What does this establish?
    options:
      - The software contains no bugs
      - The holder of the publisher's private key approved exactly these bytes
      - The update was downloaded over a fast connection
      - The publisher is certain to be honest
    answer: 1
    why: A signature shows origin and integrity, not quality or good intentions.
  - q: In a Diffie-Hellman exchange, what must an eavesdropper work out from the public values to learn the secret?
    options:
      - The length of the first message
      - The names of the two parties
      - One of the private numbers
      - The time at which the exchange happened
    answer: 2
    why: Recovering a private number from a public value is the discrete logarithm problem, infeasible at real sizes with ordinary computers.
  - q: Why does an unauthenticated key agreement not protect against an active attacker?
    options:
      - The numbers are always too small
      - It only works on wired networks
      - It cannot finish when someone is listening
      - The attacker can run a separate exchange with each side and relay messages between them
    answer: 3
    why: Without proof of identity, neither side knows whose public value it received.
  - q: A page at meridian-fees-help.example shows a padlock. What can you safely conclude?
    options:
      - It belongs to Meridian
      - Your connection to that particular domain is encrypted
      - It is safe to pay through it
      - A person has reviewed its content
    answer: 1
    why: A certificate shows control of a domain name, not that the domain belongs to whom you think.
  - q: What does forward secrecy protect?
    options:
      - Previously recorded conversations, if the server's long-term key is stolen later
      - Files on a laptop that is switched off
      - Passwords stored in a database
      - The list of websites a person visits
    answer: 0
    why: Each session uses fresh key-agreement values that are discarded, so the long-term key cannot unlock old traffic.
---

Symmetric encryption has an awkward requirement: both sides must already share a secret key. Two colleagues in the same office can meet and exchange one. A parent paying fees to Meridian's website has never met the server, and any key sent across the internet in the open could be copied on the way. For most of history, the answer was to carry keys by hand. In 1976 Whitfield Diffie and Martin Hellman showed that there is another way, and their idea, together with the RSA system published soon after, underpins secure commerce today.

## The problem of sharing keys

Imagine that every pair of people who need to communicate privately must have their own secret key. The number of keys grows with the square of the number of people:

$$\text{keys} = \frac{n(n-1)}{2}$$

Twelve staff need 66 keys, which is manageable. A thousand people need 499,500. A website with a million visitors cannot deliver a key to each of them in advance by any practical means.

Public-key, or **asymmetric**, cryptography changes the arrangement. Each participant generates a pair of mathematically linked keys. The **public key** can be given to anyone, printed or published. The **private key** never leaves its owner. What one key does, only the other can undo or check, and it is infeasible to work out the private key from the public one.

## Agreeing a secret in the open

The Diffie-Hellman method lets two people compute the same secret while everything they send can be overheard. A common analogy uses paint. Both start with a public colour. Each mixes in a secret colour and sends the mixture across. Each then adds their own secret colour to the mixture they received. Both end with the same final colour, while an onlooker, who saw only the mixtures, cannot easily separate the secrets out of them.

Arithmetic with remainders plays the part of paint. The program below uses deliberately tiny numbers so that you can check them by hand. The function `pow(base, exponent, modulus)` raises the base to a power and keeps the remainder after dividing by the modulus.

```python
p, g = 23, 5   # public values that both sides know
a, b = 6, 15   # private values that never leave their owners

A = pow(g, a, p)   # Amara sends this
B = pow(g, b, p)   # Brice sends this
print("sent in the open:", p, g, A, B)
print("Amara computes:", pow(B, a, p))
print("Brice computes:", pow(A, b, p))
```

```text
sent in the open: 23 5 8 19
Amara computes: 2
Brice computes: 2
```

An eavesdropper sees 23, 5, 8 and 19. To compute the shared value they need one of the private numbers, that is, to find which power of 5 leaves the remainder 8 when divided by 23. With numbers this small they can simply try each one. With a prime modulus of 2048 bits or more, or with the elliptic-curve versions that most connections now use, such as X25519, no known method on an ordinary computer can find the private value in any realistic time. The shared value is then used to derive the symmetric keys that protect the conversation.

## Who is on the other end?

The exchange has a gap. Amara receives a public value, but nothing so far proves that it came from Brice. An attacker who controls the network can stand in the middle and run one exchange with each of them.

```diagram
type: sequence
title: A man-in-the-middle on an unauthenticated exchange
caption: Both sides believe they share a key with each other, but each actually shares one with Mallory, who can read and change everything.
messages:
  - from: Amara
    to: Mallory
    label: My public value, meant for Brice
  - from: Mallory
    to: Brice
    label: A value Mallory chose, claiming to be Amara
  - from: Brice
    to: Mallory
    label: My public value, meant for Amara
  - from: Mallory
    to: Amara
    label: A value Mallory chose, claiming to be Brice
```

Key agreement protects against someone who only listens. Protection against someone who interferes also needs **authentication**: a way to check that a public value really comes from the intended party. That is the job of signatures and certificates.

## Encrypting and signing

A key pair supports two quite different operations, and confusing them causes real mistakes.

| Purpose | Performed with | Checked or reversed with |
|---|---|---|
| Keep a message secret for Brice | Brice's public key | Brice's private key |
| Show that Amara approved a message | Amara's private key | Amara's public key |

RSA, published by Ron Rivest, Adi Shamir and Leonard Adleman, can do both; its security rests on the difficulty of factoring the product of two very large primes, and keys of 2048 bits or more are used in practice. Elliptic-curve methods achieve comparable strength with much shorter keys. Because public-key operations are slow compared with symmetric ones, real systems combine them: public keys authenticate the parties and establish a fresh symmetric key, and the symmetric key does the bulk of the work.

A **digital signature** is usually computed over a hash of the data.

```diagram
type: flow
title: Signing and verifying
caption: The signature travels with the data, and anyone with the public key can check it.
steps:
  - label: Data
    detail: A software update
  - label: Hash
    detail: A fingerprint of the data
  - label: Sign
    detail: With the private key
  - label: Send
    detail: Data and signature together
  - label: Verify
    detail: With the public key, then accept or reject
```

If even one byte of the data changes, verification fails. A valid signature therefore shows that the holder of the private key approved exactly this data. It does not show that the data is true or harmless, and it does not show who holds the key unless something connects the public key to a name. It also matters less if the private key has been stolen, which is why software publishers guard their signing keys closely.

## Certificates and the chain of trust

A **certificate** connects a public key to a name. It states the domain or organisation, the public key, the period of validity and the issuer, and it carries the issuer's digital signature. Your browser or operating system arrives with a list of **root** certificate authorities that it trusts. Roots usually sign **intermediate** authorities, which sign the certificates for websites.

```diagram
type: tree
title: A chain of trust
caption: The browser accepts the site certificate only if each link is signed by the one above and the chain ends at a trusted root.
root:
  label: Root authority
  detail: Trusted by your browser or system
  children:
    - label: Intermediate authority
      detail: Issues certificates day to day
      children:
        - label: booking.meridian.example
          detail: Meridian's public key, valid for a limited period
```

For an ordinary website, the authority checks that the applicant controls the domain name, a step that is now usually automated and often free. Certificates expire, and the longest permitted lifetime has been getting shorter, so renewal should be automated and monitored. An expired certificate can break a service, or silently disable a protection, as the inspection device in the Equifax case showed.

The whole system depends on authorities behaving well. To expose mistakes and abuse, issued certificates are now recorded in public, append-only **Certificate Transparency** logs, and major browsers expect certificates to appear in them. A domain owner can watch the logs for certificates issued in their name that they did not request.

## Inside an HTTPS connection

HTTPS is the ordinary web protocol carried inside **Transport Layer Security**, TLS. Version 1.3, published in 2018, is the current standard and removed many older, weaker options. Its opening handshake, simplified, works like this.

```diagram
type: sequence
title: The TLS 1.3 handshake, simplified
caption: After one round trip both sides have fresh keys, and the browser has checked who it is talking to.
messages:
  - from: Browser
    to: Server
    label: Hello, my supported methods and key share
  - from: Server
    to: Browser
    label: Hello, chosen method and my key share
  - from: Server
    to: Browser
    label: My certificate and a signature over this handshake
  - from: Browser
    to: Server
    label: Checks passed, finished
  - from: Browser
    to: Server
    label: Encrypted request for the booking page
```

The two key shares are a Diffie-Hellman exchange, usually on elliptic curves. The server's signature over the handshake, verified with the public key in its certificate, stops the man-in-the-middle, who cannot produce a valid signature without the server's private key. Data then flows under a symmetric authenticated cipher such as AES in Galois/Counter Mode. Because each connection uses fresh key shares that are then discarded, TLS 1.3 provides **forward secrecy**: a thief who later steals the server's private key cannot decrypt traffic recorded in the past.

A browser may still be asked to visit the plain, unencrypted version of a site, for example through an old bookmark or a link typed without the prefix, giving an attacker a chance to interfere before the redirect to HTTPS. A site can prevent this with **HTTP Strict Transport Security**, a header that tells browsers to use only HTTPS for that domain for a stated period.

## What the padlock does not promise

HTTPS protects the journey between your browser and the server named in the address bar. It does not promise anything about the destination.

| The padlock shows | It does not show |
|---|---|
| The connection is encrypted and unaltered in transit | That the site is honest |
| The server controls the domain in the address bar | That the domain belongs to the organisation you have in mind |
| The certificate chains to a trusted authority | That the server stores your data safely |
| Nothing about your own device | That your computer or phone is free of malware |

Fraudulent sites obtain certificates for their own look-alike domains as easily as honest ones do. People watching the network can still learn which servers you contact, when, and roughly how much data passes. The practical habits are to read the domain name carefully, to reach important services from bookmarks or a password manager, which will not fill a password on the wrong domain, and never to click through a certificate warning on a site where anything sensitive is involved.

> [!KEY]
> Encryption secures a channel. It says nothing about whether the person at the other end deserves your trust.

## Signatures for email

The same ideas protect a channel that fraudsters favour. Ordinary email carries no proof of its origin: a sender can write any address in the "From" line. Three published standards let a domain owner close much of that gap, using records in the domain name system.

| Standard | What the domain publishes | What the receiver checks |
|---|---|---|
| SPF | Which servers may send mail for the domain | Whether the sending server is on the list |
| DKIM | A public key | Whether the message's signature, made with the matching private key, verifies |
| DMARC | What to do when checks fail, and where to send reports | Whether SPF or DKIM passed for the domain the reader actually sees |

If Meridian publishes all three and sets its DMARC policy to reject, receiving services that follow the standards will refuse messages that forge its exact address, and the reports will show who has been trying. Policies are usually tightened in stages, beginning with reporting only, so that genuine mail from a newsletter service or the booking system is not blocked by mistake. Setting them up takes access to the domain settings and some patience.

The limits matter as much as the protection. These standards cannot stop a message from a look-alike domain, which can pass every check for its own name, or from a real account that a criminal has taken over. A request to change payment details still needs independent confirmation, as Chapter 10 describes.

## Preparing for quantum computers

A large, error-corrected quantum computer running Shor's algorithm would be able to break RSA and elliptic-curve cryptography. No such machine exists today, but data intercepted now could be stored and decrypted later if it must stay secret for many years. In August 2024 the US National Institute of Standards and Technology published the first standards for **post-quantum** public-key methods: ML-KEM for establishing keys, and ML-DSA and SLH-DSA for signatures. Browsers and large services have begun to combine an established key agreement with ML-KEM, so that a connection stays secure if either one holds. Symmetric encryption and hashing are far less affected, and long keys keep a comfortable margin. For a small organisation the sensible steps are unremarkable: keep software current, ask important suppliers about their plans and know which data must remain confidential for a long time.

> [!CASE] DigiNotar, 2011
> DigiNotar was a Dutch certificate authority trusted by every major browser, whose certificates also secured Dutch government services. An intruder gained control of its issuing systems and in July 2011 created fraudulent certificates, among them one valid for every address under google.com. The investigating firm, Fox-IT, reported hundreds of rogue certificates and found that the Google certificate had been checked from about 300,000 internet addresses, almost all in Iran, a sign that people's supposedly private connections were being intercepted. DigiNotar had detected problems but had not told the public. The fraud surfaced in late August, when a user in Iran reported that Google's Chrome browser, built to know which authorities issued Google's certificates, had rejected one. Browser and operating system makers then removed DigiNotar from their trusted lists, the Dutch government had to move its services to other authorities and the company was declared bankrupt in September. No encryption was broken. The trust that decided which keys to believe was.

The case explains why certificate transparency was developed, why browsers hold authorities to strict rules and why a single compromised link in a chain of trust matters so much. It also shows the value of monitoring: a false certificate for a domain is evidence that someone intends to impersonate it.

## Exercises

1. Change the private values in the key agreement program and confirm that both sides still agree. Then write a loop that recovers a private value from a public one by trying every possibility, and estimate why this fails for a modulus of 2048 bits.
2. Open a website you use for payments, view its certificate in the browser and record the names it covers, the issuer and the expiry date. Explain what each tells you.
3. A parent says, "The page had a padlock, so I knew it was the school." Write a short, kind reply that gives three better checks.
4. For each of these, say whether it needs encryption, a signature or both: a public notice of examination dates, a counsellor's note to a parent and a software update for the front-desk computer.
5. Draw what the man-in-the-middle would need to do if the server signed its key share and the browser checked the signature, and explain where the attack now fails.

## Summary

Public-key cryptography gives each party a key to publish and a key to keep, so secrets can be agreed with strangers. Diffie-Hellman creates a shared value over an open channel; signatures and certificates prove whose key is whose; and TLS 1.3 combines them to give encrypted, authenticated connections with forward secrecy. The padlock covers the journey, not the honesty of the destination. Trust in certificate authorities is a real dependency, monitored through public logs, and post-quantum standards are preparing the next transition.
