---
title: "Cryptography: Secrecy and Integrity"
summary: What encryption, hashing and message authentication each do, how modern ciphers are used safely and why keys are the hardest part.
practice: 130
objectives:
  - Distinguish encoding, encryption, hashing and message authentication.
  - Explain how symmetric encryption works and why key length matters.
  - Use a hash function to check that data has not changed.
  - Recognise common mistakes, such as inventing ciphers or reusing patterns.
terms:
  - term: Plaintext
    definition: Information in its readable form, before encryption.
  - term: Ciphertext
    definition: The scrambled output of encryption, unreadable without the key.
  - term: Key
    definition: A secret value that controls how a cryptographic algorithm transforms data.
  - term: Symmetric encryption
    definition: Encryption in which the same secret key encrypts and decrypts.
  - term: Cryptographic hash
    definition: A function that turns data of any size into a short fixed-size fingerprint that is practically impossible to reverse or forge.
  - term: Collision
    definition: Two different inputs that produce the same hash value.
  - term: Message authentication code
    definition: A tag computed from a message and a secret key that shows the message is genuine and unchanged.
  - term: Authenticated encryption
    definition: Encryption that also detects any change to the ciphertext.
sources:
  - fips-197
  - owasp-password
  - adobe-passwords
  - anderson
quiz:
  - q: Data is converted to Base64 before being sent. What protection does this give?
    options:
      - It hides the data from anyone without a key
      - It detects changes to the data
      - None, since anyone can reverse it without a secret
      - It prevents copying
    answer: 2
    why: Base64 is an encoding, designed to be reversed by anyone.
  - q: Which tool would you use to check that a downloaded installer matches the one its publisher released?
    options:
      - A cryptographic hash compared with the published value
      - A Caesar cipher
      - Base64 decoding
      - A larger screen
    answer: 0
    why: Any change to the file would change its hash, so a match shows the bytes are the same.
  - q: Why is encrypting blocks independently with the same key, as in ECB mode, a problem?
    options:
      - It is too slow to use
      - It cannot be decrypted
      - It requires two keys
      - Identical blocks of plaintext produce identical blocks of ciphertext, revealing patterns
    answer: 3
    why: An observer learns which parts of the data are the same, even without the key.
  - q: A message arrives with an authentication tag that does not match. What should the receiver conclude?
    options:
      - The message is safe to use
      - The message was changed or did not come from a holder of the key
      - The key is too long
      - The hash function has been updated
    answer: 1
    why: A valid tag can only be produced by someone with the key, over exactly that message.
  - q: Where should a program get a password-reset token?
    options:
      - A secure random generator such as Python's secrets module
      - The current time in seconds
      - Python's ordinary random module
      - The user's email address
    answer: 0
    why: Tokens must be unpredictable; ordinary pseudo-random generators and timestamps can be guessed.
  - q: Which statement about using encryption is most accurate?
    options:
      - Encryption makes backups unnecessary
      - Encryption protects data even if the key is stored beside it
      - A lost key can make encrypted data unrecoverable, so keys need protection and a recovery plan
      - Longer file names make encryption stronger
    answer: 2
    why: The key is what gives access; losing it can mean losing the data.
---

Cryptography is the set of mathematical techniques that protect information when it is stored or sent over channels that others can see or change. It can keep a message secret, show that it has not been altered and show that it came from someone who holds a particular secret. It cannot make a system safe on its own. A perfectly encrypted message typed into a fake website is read by the fraudster who runs it, and an encrypted disk protects nothing while the machine is switched on and unlocked. Knowing exactly what each tool guarantees is the first step to using it well.

## Encoding is not encryption

Three operations that all turn readable text into unreadable-looking strings are often confused.

| Operation | Purpose | Secret needed to reverse? | Can be reversed? |
|---|---|---|---|
| Encoding | Represent data in another format | No | Yes, by anyone |
| Encryption | Keep data secret | Yes, the key | Yes, with the key |
| Hashing | Fingerprint data | No key | No, by design |
| Message authentication | Prove data is genuine | Yes, the key | No; the tag is checked, not reversed |

Base64 is an encoding used to carry binary data through systems that expect text. It looks scrambled and protects nothing:

```python
import base64

encoded = base64.b64encode(b"Meridian fee: 150").decode()
print(encoded)
print(base64.b64decode(encoded).decode())
```

```text
TWVyaWRpYW4gZmVlOiAxNTA=
Meridian fee: 150
```

A system that "protects" data by encoding it has not protected it at all.

## Symmetric encryption

Encryption turns **plaintext** into **ciphertext** using an algorithm and a **key**. In **symmetric** encryption the same key is used to decrypt. The oldest classroom example, attributed to Julius Caesar, shifts every letter a fixed number of places, so that with a shift of three, *cat* becomes *fdw*. It fails for two reasons that still matter. There are only twenty-five useful keys, so an attacker can try them all, and the ciphertext preserves the patterns of the language, so frequent letters give the key away.

A modern cipher answers both weaknesses. The **Advanced Encryption Standard**, AES, adopted by the United States in 2001 and used worldwide, processes data in blocks of 128 bits with keys of 128, 192 or 256 bits. Its structure is public and has been studied intensely for over two decades. Its security rests on the key.

```diagram
type: flow
title: Symmetric encryption
caption: The algorithm is public; only the key is secret, and both sides must hold it.
steps:
  - label: Plaintext
    detail: Student record
  - label: Encrypt
    detail: AES with the key
  - label: Ciphertext
    detail: Safe to store or send
  - label: Decrypt
    detail: Same key
  - label: Plaintext
    detail: Recovered exactly
```

Key length determines how hard it is to try every key. A key of \(n\) bits allows \(2^n\) keys:

$$\text{possible keys} = 2^{n}$$

For 128 bits that is about \(3.4 \times 10^{38}\). Even at a trillion guesses every second, trying them all would take about \(10^{19}\) years, roughly a billion times the age of the universe. The older Data Encryption Standard used 56-bit keys, few enough to be searched exhaustively with special hardware by the late 1990s, which is why it was retired. Attacks on well-used modern ciphers therefore rarely try to guess the key. They look for the key where it is kept, or for mistakes in how the cipher is used.

## Using a block cipher safely

A block cipher encrypts one block at a time, so long messages need a **mode of operation**. The simplest, called Electronic Codebook or ECB, encrypts each block on its own, and it leaks: identical blocks of plaintext become identical blocks of ciphertext. The following program uses a keyed function to stand in for a block cipher, to show the effect on a list of exam results.

```python
import hmac

key = b"demonstration key"


def scramble(block):
    # Stands in for a block cipher: same key and block, same output.
    return hmac.new(key, block, "sha256").hexdigest()[:8]


results = "PASS PASS FAIL PASS FAIL "
blocks = [results[i:i + 5] for i in range(0, len(results), 5)]
for text in blocks:
    print(scramble(text.encode()), end=" ")
```

```text
faffbaf8 faffbaf8 4ff52df9 faffbaf8 4ff52df9 
```

Without knowing the key, an observer can see which students got the same result, and if they learn one result, they learn all the matching ones. Safe modes mix in a value that is different for every message, so that the same plaintext never produces the same ciphertext twice. The best current practice is **authenticated encryption**, such as AES in Galois/Counter Mode or the ChaCha20-Poly1305 construction, which also detects any tampering with the ciphertext. In practice you should not assemble these pieces yourself: use a well-maintained library or protocol that makes the choices safely.

## Hash functions

A **cryptographic hash function** turns any amount of data into a short value of fixed size. SHA-256 produces 256 bits, usually written as 64 hexadecimal characters. A good hash function has three properties: given a hash, it is infeasible to find an input that produces it; given an input, it is infeasible to find another with the same hash; and it is infeasible to find any two inputs that collide.

Changing even one character changes the output completely:

```python
import hashlib

for note in ["Fee paid: 150", "Fee paid: 151"]:
    print(hashlib.sha256(note.encode()).hexdigest()[:24])
```

```text
38f81cceff8ba4fdb433c07f
ca9a98f5359db42e031ccae3
```

This makes hashes ideal for checking integrity. A software publisher can list the SHA-256 value of each download, and anyone can recompute it. A backup system can record the hashes of files and later prove that the restored copies are identical. Version control systems identify contents by their hashes.

Hash functions age. Weaknesses that allow collisions have made MD5 and SHA-1 unsuitable where an adversary might construct inputs; in 2017 researchers published two different documents with the same SHA-1 hash. New systems should use SHA-256 or the SHA-3 family.

> [!WARNING]
> Ordinary hash functions are designed to be fast, which is exactly wrong for storing passwords. An attacker with a stolen list can try billions of guesses a second. Chapter 6 covers the deliberately slow functions made for passwords.

## Proving a message is genuine

A plain hash detects accidental change but not deliberate change: an attacker who alters a message can simply recompute its hash. A **message authentication code** adds a secret key, so that only holders of the key can produce a valid tag. HMAC is a standard construction built from a hash function. Payment providers often sign the notifications they send to merchants in this way.

```python
import hmac

secret = b"shared with the payment provider"
note = b"student=214;amount=150;status=paid"
tag = hmac.new(secret, note, "sha256").hexdigest()


def is_genuine(message, received_tag):
    expected = hmac.new(secret, message, "sha256").hexdigest()
    return hmac.compare_digest(expected, received_tag)


print(is_genuine(note, tag))
print(is_genuine(note.replace(b"150", b"15"), tag))
```

```text
True
False
```

The comparison uses `compare_digest`, which takes the same time whether the first character differs or the last. A naive comparison that stops at the first difference can leak, through timing, how much of a forged tag is correct.

## Randomness

Keys, session identifiers and reset links must be impossible to predict. Ordinary random number functions are designed for simulations and games, and their future output can be worked out from past output. Security code must use a cryptographically secure generator, which the operating system provides and Python exposes through the `secrets` module.

```python
import secrets

token = secrets.token_urlsafe(16)
print(len(token), "characters, different on every run")
```

```text
22 characters, different on every run
```

## Checking files with hashes

Hashes turn a vague worry, "has this changed?", into a definite answer. The next program records the fingerprint of a file, changes a single character and checks again. It reads the file in pieces, so the same function works for files far larger than memory.

```python
import hashlib
from pathlib import Path


def fingerprint(path):
    digest = hashlib.sha256()
    with open(path, "rb") as handle:
        for chunk in iter(lambda: handle.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


record = Path("fees.csv")
record.write_text("student,paid\n214,150\n")
before = fingerprint(record)
record.write_text("student,paid\n214,15\n")
print("unchanged" if fingerprint(record) == before else "changed")
```

```text
changed
```

The protection depends on where the reference hash is kept. If the attacker who alters the file can also alter the recorded hash, the check passes and proves nothing. Publish hashes of downloads on a separate, protected page; keep backup manifests somewhere the computer being backed up cannot overwrite; and where an adversary is possible, sign the manifest or use a message authentication code.

## Encryption you already use

Much modern encryption works without its users noticing. Recent phones encrypt their storage by default, using keys protected by the screen lock. Laptops offer full-disk encryption, such as BitLocker on Windows, FileVault on macOS and LUKS on Linux. Web browsers encrypt almost every connection. Some messaging apps offer **end-to-end encryption**, in which only the devices of the people talking hold the keys.

```diagram
type: columns
title: Who holds the keys
caption: The same words, "your data is encrypted", can mean very different things.
columns:
  - title: End-to-end encryption
    items:
      - Keys held only by the users' devices
      - The provider cannot read the content
      - Losing every device can mean losing history
      - Protects against breaches of the provider
  - title: Provider-held keys
    items:
      - The provider encrypts data in storage and in transit
      - The provider can read it, and so can anyone who breaks into the provider
      - Lost passwords can be reset
      - Lawful requests can be answered by the provider
```

Neither arrangement is right for everything. A shared drive for lesson plans benefits from easy recovery; a counsellor's notes may justify end-to-end protection. What matters is knowing which you are relying on.

## Keys are the hard part

The mathematics of modern encryption is strong; managing keys is where systems fail. A key stored in the same folder as the data protects nothing from someone who copies the folder. A key committed to a public code repository belongs to everyone who finds it. A key that exists in only one place and is lost takes the data with it. Good practice keeps keys separate from the data they protect, limits who and what can use them, changes them when someone who had access leaves or when exposure is suspected, and arranges a recovery method for keys whose loss would be disastrous. Ransomware shows the power of cryptography from the other side: criminals encrypt a victim's files with a key only they hold.

Encryption is applied in two situations that need different keys and protections. **At rest**, it protects stored data: a laptop's disk, a phone, a database or a backup. **In transit**, it protects data moving between machines, the subject of the next chapter.

## A worked decision: protecting the centre's backups

Choosing tools becomes easier with a concrete case. Meridian copies its student and fee records every evening to an external drive, which someone could pocket as easily as a phone. The team wants the copy to be useless to a thief and still usable after a disaster.

| Question | Decision | Reason |
|---|---|---|
| What hides the data? | The backup program's built-in encryption, or an encrypted drive | Established, reviewed implementations; nothing home-made |
| What unlocks it? | A long random passphrase generated by a password manager | It cannot be guessed, and nobody needs to memorise it |
| Where is the passphrase kept? | In the password manager, and on paper in a sealed envelope held by the director off site | Losing the office must not mean losing the key |
| Who can restore? | Two named people | One person's absence must not block recovery |
| How is it checked? | A monthly restore of one file, compared by hash with the original | Proves that both the copy and the key work |

The arrangement also shows what encryption does not do. It will not stop ransomware from wiping a drive that stays plugged in, and it cannot repair a file that was already damaged when it was copied. Those problems belong to the design of backups, which Chapter 12 takes up.

> [!CASE] Adobe's password database, 2013
> In 2013 attackers took a database holding the account records of well over a hundred million Adobe users, which soon circulated publicly. Adobe confirmed that the passwords had not been hashed. They had been encrypted, all with the same key, using Triple DES in ECB mode, and many records carried a password hint stored in readable text. Because of ECB mode, identical passwords, and even identical eight-character pieces of passwords, produced identical ciphertext. Researchers did not need the key: they grouped matching entries and read the hints of the people in each group, one of whom had often written the password itself. The most common passwords could be identified this way. Encryption was the wrong tool, the mode leaked patterns and the hints gave the answers away.

The case combines the chapter's warnings. Passwords never need to be recovered, only checked, so they should be hashed with a slow, salted function rather than encrypted. A mode that preserves patterns defeats much of the point of encryption. And information stored next to protected data, like a hint, can undo the protection.

## Choosing the right tool

| Need | Tool | Example |
|---|---|---|
| Keep stored data secret | Authenticated encryption, or full-disk encryption | A tutor's laptop |
| Keep data secret in transit | TLS, explained in Chapter 5 | The booking website |
| Detect changes to a file | Cryptographic hash from a trusted source | A software download |
| Prove a message came from a partner | Message authentication code | Payment notifications |
| Store passwords | Slow salted password hashing | Staff and parent accounts |
| Create unguessable values | Secure random generator | Password-reset links |

Whatever the need, prefer established protocols and libraries to anything you design yourself. A home-made cipher almost always fails to people who study ciphers for a living, and its author is usually the last to find out. The principle that a system should remain secure even if everything about it except the key is public was stated in the nineteenth century by Auguste Kerckhoffs, and it remains the foundation of modern practice.

## Exercises

1. Compute the SHA-256 hash of a text file on your computer, change one character and compute it again. Record both values and describe what you see.
2. Write a Python function that decrypts a Caesar cipher by trying every shift, and use it on a short message you encrypt yourself. Explain why the same approach is hopeless against AES.
3. Find out whether full-disk encryption is switched on for one of your devices and where its recovery key is kept. Record what would happen if you lost both your password and that key.
4. A developer proposes storing customers' identity numbers encoded in Base64 "so they are not readable". Write a short review explaining the problem and what to do instead.
5. Extend the message authentication example so that it rejects a genuine message that is replayed a second time. Describe what extra information the message would need.

## Summary

Encoding changes format, encryption keeps secrets, hashing fingerprints data and message authentication proves origin and integrity. Modern symmetric ciphers such as AES are strong when keys are long, secret and well managed and when the mode of operation hides patterns and detects tampering. Hashes check integrity, secure random generators make unguessable values and passwords need their own slow functions. The strength of a system rests on its keys and on how the tools are combined, so rely on established libraries and protocols.
