---
title: Identity and Access
summary: Proving who someone is, deciding what they may do, storing passwords safely and choosing sign-in methods that phishing cannot easily defeat.
practice: 130
objectives:
  - Distinguish identification, authentication, authorisation and accountability.
  - Explain why passwords must be stored with salted, deliberately slow hashing.
  - Compare sign-in factors and say what makes a method phishing-resistant.
  - Design role-based access that follows least privilege and is reviewed.
terms:
  - term: Authentication
    definition: Checking that someone or something is who it claims to be.
  - term: Authorisation
    definition: Deciding what an authenticated person or program is allowed to do.
  - term: Salt
    definition: A random value stored with each password hash, so that equal passwords produce different hashes.
  - term: Multi-factor authentication
    definition: Signing in with evidence from two or more different categories.
  - term: Credential stuffing
    definition: Trying username and password pairs leaked from one service against others.
  - term: Phishing-resistant authentication
    definition: A sign-in method whose proof cannot be captured and reused by a fake site.
  - term: Passkey
    definition: A credential based on a key pair, held on a device or in a password manager and used instead of a password.
  - term: Role-based access control
    definition: Granting permissions to roles that people hold, instead of to each person one by one.
  - term: Privileged account
    definition: An account able to change settings, security controls or other people's access.
  - term: Session token
    definition: A value issued after sign-in that identifies the session, so that its holder is treated as the user.
  - term: Single sign-on
    definition: Signing in to several services with one central account.
sources:
  - nist-800-63b
  - owasp-password
  - cisa-mfa
  - webauthn
  - colonial-hearing
quiz:
  - q: Which pair counts as multi-factor authentication?
    options:
      - A password and the answer to a security question
      - A password and a PIN
      - A password and a hardware security key
      - Two different passwords
    answer: 2
    why: The password is something you know and the key is something you have; the others repeat one category.
  - q: Why is each stored password hash given its own salt?
    options:
      - So that equal passwords give different stored values and precomputed tables are useless
      - So that the password can be recovered if forgotten
      - To make sign-in faster for the user
      - To let administrators read passwords safely
    answer: 0
    why: An attacker must then attack each account separately.
  - q: Under current NIST guidance, when should a service force a password change?
    options:
      - Every 30 days
      - Whenever a user signs in from home
      - At the start of each year
      - When there is evidence that the password has been compromised
    answer: 3
    why: Routine forced changes lead people to choose weaker, patterned passwords.
  - q: What stops a fake website from using a passkey?
    options:
      - The passkey is very long
      - The credential is bound to the genuine site's domain and only signs for it
      - The user must type it slowly
      - It works only on weekdays
    answer: 1
    why: The browser supplies the domain, so a look-alike site cannot obtain a usable signature.
  - q: A tutor left in June but can still open the shared drive in October. Which process failed?
    options:
      - Encryption
      - Segmentation
      - The leaver process for removing access
      - Certificate renewal
    answer: 2
    why: Access must be removed when the reason for it ends.
  - q: Which arrangement is an example of separation of duties?
    options:
      - One person records a refund and a different person approves it
      - Everyone shares the administrator password
      - The bursar uses one account for everything
      - Tutors can see all students' marks
    answer: 0
    why: No single person can complete a sensitive action alone, which limits both error and fraud.
---

An intruder with a valid password does not need to break anything. They sign in, and the system treats them as the person they claim to be. Many of the incidents in this course began that way, through a reused password, a forgotten account or a sign-in without a second check. Controlling identity and access is therefore one of the most valuable things a small organisation can do, and one of the cheapest.

## Four questions about every request

Each time someone, or some program, asks to do something, four questions arise. **Identification**: who do you claim to be? **Authentication**: can you prove it? **Authorisation**: are you allowed to do this? **Accountability**: can we later see what you did?

```diagram
type: flow
title: A request to open a student's marks
caption: Each step can fail on its own, and a system must check all of them on every sensitive request.
steps:
  - label: Identify
    detail: I am Awa, a tutor
  - label: Authenticate
    detail: Passkey checked
  - label: Authorise
    detail: Awa teaches this student
  - label: Record
    detail: Who, what and when
```

Keeping them apart avoids common mistakes. Knowing who someone is does not mean they may do anything they like. A correct password proves only that the person knows the password. And without records, a problem cannot be traced or disproved.

## Factors of authentication

Evidence of identity falls into three broad categories.

| Factor | Examples | Typical weakness |
|---|---|---|
| Something you know | Password, PIN, pattern | Guessed, reused, leaked or phished |
| Something you have | Phone with an authenticator app, security key | Lost or stolen; codes can be relayed to a fake site |
| Something you are | Fingerprint, face | Cannot be changed if copied; often used only to unlock a device |

**Multi-factor authentication** requires evidence from at least two different categories. A password and a security question are both things you know, so together they are not two factors. A password plus a code generated on your phone is, because stealing one does not give you the other.

## Passwords that hold up

Passwords remain the most common sign-in method, and much old advice about them made things worse. Forcing frequent changes and demanding mixtures of symbols led people to choose predictable patterns, such as a season and a year followed by an exclamation mark. The US National Institute of Standards and Technology revised its guidance in the light of this evidence.

| Question | Current NIST guidance for services |
|---|---|
| Minimum length | 15 characters if the password is the only factor; at least 8 when it is one of several |
| Maximum length | Allow at least 64 characters |
| Composition rules | Do not require mixtures of character types |
| Common or leaked passwords | Reject them by checking new passwords against a list |
| Scheduled changes | Do not require them; change on evidence of compromise |
| Password managers and pasting | Allow them |
| Hints and security questions | Do not use them |

Length matters more than decoration, and a passphrase of several unrelated words is both long and memorable. The larger danger is reuse. When one website is breached, attackers try the leaked pairs on email, banking and social media, which is known as **credential stuffing**. The practical answer is a **password manager**, which creates a different long random password for every service and remembers them all behind one strong master password and a second factor. Services should also slow down or block repeated failed attempts.

## Storing passwords safely

A service never needs to read a user's password again; it needs only to check the one typed now. So passwords must not be stored in readable form, and should not be encrypted either, because encrypted passwords can be decrypted by whoever obtains the key. They are hashed, with two additions. A random **salt** for each account means two people with the same password have different stored values. A deliberately **slow, memory-hungry function** makes each guess expensive for an attacker who steals the database, while remaining quick enough for one legitimate sign-in.

The following program uses `scrypt`, which is in Python's standard library, with one of the parameter sets listed by the Open Worldwide Application Security Project.

```python
import hashlib
import hmac
import secrets


def scrypt_hash(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=5)


def store(password):
    salt = secrets.token_bytes(16)
    return salt, scrypt_hash(password, salt)


def verify(password, salt, digest):
    return hmac.compare_digest(scrypt_hash(password, salt), digest)


salt, digest = store("correct horse battery staple")
print(verify("correct horse battery staple", salt, digest))
print(verify("Correct horse battery staple", salt, digest))
print(store("sunshine")[1] == store("sunshine")[1])
```

```text
True
False
False
```

The last line shows the effect of salting: the same password stored twice gives different results. The current first choice for new systems is **Argon2id**, with at least 19 MiB of memory, two iterations and one degree of parallelism; scrypt, as here, is a sound alternative, and bcrypt remains in older systems. In practice, use your framework's maintained password handling or a reputable identity service rather than writing this yourself, and raise the work factor as hardware improves.

> [!WARNING]
> Never test password strength by typing real passwords into unknown websites, and never include real credentials in code, screenshots or messages.

## Second factors, strong and weak

Any second factor is far better than none, but they are not equal. Codes sent by text message can be diverted by persuading a mobile operator to move a number to a new SIM. Codes from an authenticator app are safer, yet a convincing fake page can ask for the code and use it within seconds. Approval prompts invite **push bombing**, in which an attacker who has the password sends request after request until a tired user taps "approve"; requiring the user to type a number shown on the sign-in screen helps.

**Phishing-resistant** methods close these gaps. Security keys and passkeys built on the FIDO2 and Web Authentication standards use a key pair created for one particular website. The private key stays on the device, and the site keeps only the public key.

```diagram
type: sequence
title: Signing in with a passkey
caption: The browser passes the site's real domain to the authenticator, so a look-alike site receives nothing it can use.
messages:
  - from: Browser
    to: Website
    label: I want to sign in as Awa
  - from: Website
    to: Browser
    label: Here is a fresh random challenge
  - from: Browser
    to: Authenticator
    label: Sign this challenge for this domain
  - from: Authenticator
    to: Browser
    label: Signature, after fingerprint or PIN
  - from: Browser
    to: Website
    label: Signature, checked with the public key
```

The US Cybersecurity and Infrastructure Security Agency has described FIDO and Web Authentication as the only widely available phishing-resistant authentication, and recommends it especially for administrators and anyone handling money. It treats text-message codes as a last resort.

## After sign-in: sessions

Authentication happens once, but the access it grants lasts longer. After a successful sign-in, the service gives the browser or app a **session token**, often held in a cookie, which accompanies later requests. Whoever holds the token is treated as the signed-in user, with no password or second factor required. Malware of a kind known as an **infostealer** copies tokens and saved passwords from an infected computer and sends them to criminals, who can then resume the session elsewhere.

Several habits limit the damage. Sensitive services should end sessions after a reasonable period and ask the user to authenticate again before important actions, such as changing the account that receives payments. People should sign out on shared or borrowed computers and avoid "remember me" on them. When something looks wrong, an administrator should be able to end all of a user's sessions at once, because a password reset alone may leave an intruder's session alive. Chapter 9 explains how web applications protect session cookies.

## One account for many services

Many services let users sign in with an existing work account rather than create another password. This **single sign-on** means fewer passwords, one place to require strong sign-in and, most usefully for a small organisation, one switch that removes a departing tutor's access to everything connected to it. Its weakness is the mirror image of its strength: the central account becomes the most valuable thing an attacker could steal. Protect it with a passkey or security key, keep its recovery options current and make sure that two trusted people can administer it, each with their own account.

## Authorisation and least privilege

Once a person is authenticated, the system decides what they may do. **Role-based access control** groups permissions by role, so that a new tutor receives the tutor's permissions rather than a hand-assembled list.

| Role | Timetables | Marks | Fee records | User accounts |
|---|---|---|---|---|
| Tutor | Read own classes | Own students only | None | None |
| Bursar | Read | None | Read and change | None |
| Office lead | Change | None | Read | None |
| Administrator account | None | None | None | Manage |

More detailed rules can use **attributes**, such as whether a tutor teaches a particular student this term. Whatever the model, access should be refused unless granted, checked on the server each time and reviewed regularly. **Separation of duties** splits sensitive actions, so that the person who adds a new payee cannot also approve the payment alone. Administrators keep a separate privileged account and use an ordinary one for daily work, so that a malicious attachment opened during the day does not run with the power to change everything.

## The life of an account

Accounts go wrong through time. A **joiner** needs access from the first day, a **mover** changes role and often keeps old permissions, and a **leaver** must lose all access promptly. A short checklist for each, tied to the asset inventory, prevents most problems. A quarterly review asks, for each account, who owns it and whether it is still needed. Shared accounts destroy accountability and are hard to revoke; give people individual accounts wherever the service allows it.

Two other routes are easy to forget. Programs use **service accounts** and secret keys, which need owners, narrow permissions and replacement when exposed. And **account recovery** is often the weakest door: if a password can be reset by email, the security of the email account is the security of everything attached to it, and if staff will reset a password for a caller with a good story, an attacker will tell one.

## A worked example: Meridian's accounts

Applying the chapter, Meridian might arrange sign-in like this.

| Account | Who | Sign-in | Notes |
|---|---|---|---|
| Work email and files | All staff | Individual accounts with passkeys | The basis for single sign-on |
| Fee and payment system | Bursar and director | Security key | A second person approves new payees |
| Booking system administration | Office lead | Single sign-on | Sign in again before exporting contacts |
| Domain name and website host | Director and deputy | Passkeys, recovery codes kept off site | Controls both email and website |
| Social media | Office lead and deputy | Individual access where offered | Never a password shared in a chat |

Writing the table takes an hour and shows where to start. Three accounts control money, email and the website, so they receive the strongest protection first. Each row also names who is responsible, which gives the quarterly review something definite to check and makes a leaver's departure a short list rather than a search.

> [!CASE] Colonial Pipeline, 2021
> In May 2021 Colonial Pipeline, which carries a large share of the fuel used on the US East Coast, was hit by ransomware from a criminal group known as DarkSide. The company halted its pipeline, and fuel shortages followed. Its chief executive, Joseph Blount, later told a US Senate committee that the attackers had entered through a legacy VPN profile that was not intended to be in use and that did not require multi-factor authentication. The company paid a ransom of 75 bitcoin, then worth about 4.4 million US dollars; the Department of Justice later recovered 63.7 bitcoin, worth about 2.3 million dollars at the time of recovery. A single account that should have been removed, protected by a password alone, was enough to begin an incident of national consequence.

The lesson is direct. An inventory of accounts, a review that removes the unused ones and a second factor on every remote entry point are unglamorous controls, and each would have closed this door.

## Exercises

1. Write a one-page password and sign-in policy for Meridian that follows the NIST guidance in the table and names which accounts must use a phishing-resistant method.
2. Change the scrypt program to store two users, show that their stored values differ and measure how long one verification takes. Explain why this delay helps the defender.
3. Turn on a passkey or security key for one of your own accounts, record the recovery options offered and decide which of them is the weakest.
4. Design a role table for a library or sports club with at least three roles and four kinds of information, and identify one task that needs separation of duties.
5. Write the leaver checklist for a tutor at Meridian, listing every system from which access must be removed and who confirms it.

## Summary

Access control answers who is asking, whether they can prove it, what they may do and what was done. Multi-factor sign-in, and phishing-resistant passkeys and security keys above all, defeat most stolen-password attacks. Passwords should be long, unique, checked against leaked lists and stored only as salted, slow hashes. Roles, least privilege, separation of duties and disciplined joiner, mover and leaver processes keep access matched to need, and recovery routes deserve as much care as the front door.
