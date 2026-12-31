---
title: Securing Systems and Devices
summary: Hardening computers and phones, finding and fixing vulnerabilities, recognising kinds of malware and deciding what to patch first.
practice: 130
objectives:
  - Harden a new computer or phone by removing what is unnecessary and changing unsafe defaults.
  - Use a vulnerability's identifier, severity and exploitation status to decide how urgently to act.
  - Describe the main kinds of malware and the controls that limit each.
  - Apply file permissions and device protections that reduce the damage of loss or compromise.
terms:
  - term: Hardening
    definition: Configuring a system to reduce its attack surface, for example by removing unneeded software and changing defaults.
  - term: CVE identifier
    definition: A public reference number for one specific vulnerability in a product.
  - term: CVSS score
    definition: A number from 0 to 10 that describes the technical severity of a vulnerability.
  - term: Patch
    definition: A change to software that fixes a flaw.
  - term: Known exploited vulnerability
    definition: A flaw for which there is reliable evidence that attackers are using it.
  - term: Malware
    definition: Software written to damage, spy on or take control of systems.
  - term: Worm
    definition: Malware that spreads from one system to another without any action by a person.
  - term: End of life
    definition: The point after which a product no longer receives security fixes.
sources:
  - cve-program
  - cvss
  - cisa-kev
  - ms17-010
  - nao-wannacry
quiz:
  - q: A new router arrives with the administrator password "admin". What is the first hardening step?
    options:
      - Place it near a window for a better signal
      - Change the default administrator password
      - Buy a second router
      - Change only the name of the network
    answer: 1
    why: Default credentials are widely known and are among the first things attackers try.
  - q: Which of these should usually be fixed first?
    options:
      - A critical flaw in a program that is not installed on any machine
      - A low-severity flaw on a test computer that is switched off
      - A medium-severity flaw in the public booking site that attackers are actively using
      - A high-severity flaw with no known exploitation on a computer with no network
    answer: 2
    why: Active exploitation and internet exposure make real risk higher than the severity score alone suggests.
  - q: What distinguishes a worm from other malware?
    options:
      - It spreads between systems without a person's action
      - It always encrypts files
      - It only infects phones
      - It cannot be removed
    answer: 0
    why: A worm propagates itself, which is why one unpatched service can spread an infection across a network.
  - q: What does the Unix file mode 600 allow?
    options:
      - Everyone may read and write the file
      - The owner may only run it as a program
      - The owner's group may read it
      - Only the owner may read and write it
    answer: 3
    why: The three digits describe the owner, group and others; 6 means read and write, 0 means nothing.
  - q: Why is software past its end of life risky?
    options:
      - It runs too quickly to monitor
      - It can no longer open any files
      - Newly discovered vulnerabilities in it will not be fixed
      - It becomes illegal to keep it
    answer: 2
    why: Without fixes, every new flaw stays open.
  - q: Which habit most limits the damage if a malicious attachment is opened?
    options:
      - Giving files longer names
      - Using an ordinary account, not an administrator account, for daily work
      - Opening attachments only in the evening
      - Turning off automatic updates
    answer: 1
    why: Malware then runs with limited rights and cannot change the whole system as easily.
---

Every account is used from some device, and every network connection ends on one. A computer or phone that is well set up, kept current and used sensibly resists most everyday attacks; one with default passwords, forgotten software and months of missing updates invites them. None of the work in this chapter needs expensive tools. It needs attention, a list and a routine.

## What a system is made of

A computer is a stack: physical hardware, the firmware that starts it, the operating system that manages it, the applications that do the work and the data those applications handle. Weaknesses can live at any level. A flaw in the firmware of a router, a setting in the operating system, a plug-in in a web browser or a spreadsheet with a macro can each be the way in. The asset inventory from Chapter 3 should record, for each device, its operating system and the important software on it, because you cannot update what you do not know is there.

```diagram
type: layers
title: The layers of a computer
caption: A weakness low in the stack can undermine everything built on it.
layers:
  - label: Data
    detail: Records, documents and photographs
  - label: Applications
    detail: Browser, office programs, booking app
  - label: Operating system
    detail: Windows, macOS, Linux, Android or iOS
  - label: Firmware
    detail: The code that starts the hardware
  - label: Hardware
    detail: Processor, storage and radios
```

## Hardening

**Hardening** means making a system's attack surface as small as its job allows and replacing convenient but unsafe settings with safer ones.

| As delivered or as found | Harden to |
|---|---|
| Default administrator password | A unique, long password in a password manager |
| File sharing and remote desktop switched on | Off unless needed, and then restricted |
| Trial programs and unused applications | Removed |
| Documents from the internet run macros | Macros blocked by default |
| Daily work done as administrator | Ordinary account, with a separate administrator |
| Updates postponed indefinitely | Automatic updates switched on |
| Screen never locks | Locks after a few minutes and requires a password or PIN |

Organisations with many machines write these choices down as a **configuration baseline**, so that every device starts the same way and drift can be noticed. Detailed published benchmarks exist for common operating systems, but even a one-page baseline for Meridian removes most of the avoidable risk.

## Naming and scoring vulnerabilities

Publicly known vulnerabilities receive a **CVE identifier**, such as CVE-2017-0144, so that vendors, defenders and tools can refer to exactly the same flaw. Each is often given a **CVSS score**, a method maintained by the Forum of Incident Response and Security Teams that rates technical severity from 0 to 10. In version 4.0 the qualitative bands are as follows.

| Score | Rating |
|---|---|
| 0.0 | None |
| 0.1 to 3.9 | Low |
| 4.0 to 6.9 | Medium |
| 7.0 to 8.9 | High |
| 9.0 to 10.0 | Critical |

Severity is not the same as risk. A critical flaw in software that nobody has installed matters not at all, while a medium flaw on the public booking site, already being used by attackers, is urgent. The US Cybersecurity and Infrastructure Security Agency publishes a **Known Exploited Vulnerabilities** catalogue, listing flaws with evidence of real attacks, which is one of the most useful inputs a small team can follow.

## Patching with priorities

The following program sorts a short list of findings. It puts actively exploited flaws first, then those reachable from the internet, and only then sorts by severity.

```python
findings = [
    # name, severity, exploited now, reachable from the internet
    ("booking site plug-in", 6.5, True, True),
    ("office PC document viewer", 9.8, False, False),
    ("router firmware", 8.8, True, True),
    ("printer web page", 5.3, False, False),
]


def urgency(finding):
    name, severity, exploited, exposed = finding
    return (exploited, exposed, severity)


for name, severity, *_ in sorted(findings, key=urgency, reverse=True):
    print(f"{severity}  {name}")
```

```text
8.8  router firmware
6.5  booking site plug-in
9.8  office PC document viewer
5.3  printer web page
```

The 9.8 ranks third. It still needs fixing, but two flaws that attackers are using from the internet come first. A written rule turns such judgements into routine, for example: exploited and internet-facing flaws within two days; other critical and high flaws within two weeks; everything else at the monthly update. Switch on automatic updates for operating systems, browsers and phones where you can, test updates on important systems before relying on them, keep a way to go back and check afterwards that the update was actually installed.

## A routine that keeps working

Patching done when somebody remembers is patching that stops. A short monthly routine, with a named owner, keeps it going.

```diagram
type: cycle
title: Managing vulnerabilities
caption: The cycle repeats every month, and immediately when an exploited flaw in something you run is announced.
steps:
  - label: Know what you have
    detail: Compare the inventory with what is really there
  - label: Find weaknesses
    detail: Vendor notices and the exploited-flaw catalogue
  - label: Prioritise
    detail: Exploited and exposed first
  - label: Fix or isolate
    detail: Update, reconfigure or disconnect
  - label: Check
    detail: Confirm that the fix took effect
```

The last step is the one most often skipped. An update can fail silently, wait for a restart for weeks or apply to one machine and not another. Record what could not be fixed, why, what limits the risk in the meantime and when it will be looked at again. An exception written down is a decision; an exception nobody wrote down is a gap.

## Software that has reached its end

Products eventually stop receiving security fixes. An operating system, router or application past its **end of life** remains vulnerable to every flaw discovered afterwards. Record the end-of-support date of important items in the inventory and plan replacement before it arrives. Where an old system cannot yet be replaced, isolate it from the internet and from other machines, limit who can use it and watch it closely.

## Malware

**Malware** is software written to do harm. The categories overlap, but they help in choosing defences.

| Kind | What it does | Main defences |
|---|---|---|
| Virus | Attaches to files and spreads when they are run | Antivirus, care with files |
| Worm | Spreads across networks by itself | Patching, segmentation, firewalls |
| Trojan | Poses as something useful to get installed | Trusted sources, application control |
| Ransomware | Encrypts or steals data to demand payment | Backups, least privilege, patching |
| Infostealer | Copies passwords and session tokens | Updates, no pirated software, MFA |
| Spyware and keyloggers | Records activity and keystrokes | Antivirus, physical control of devices |

Common routes in are attachments, fake download pages, infected removable drives, unpatched services and pirated or "cracked" software, which is a frequent carrier because users switch off protection to install it.

## Protecting the endpoint

Modern operating systems include capable antivirus, which should stay switched on. Larger organisations add **endpoint detection and response** software, which watches for suspicious behaviour, such as a document program starting a command shell, and can isolate a machine. Controls that decide which programs may run at all, blocking macros in downloaded documents and using a standard account for daily work all shrink what a successful attack can do. No single tool catches everything, which is why backups, covered in Chapter 12, remain essential.

## Permissions on files and folders

Operating systems control who may read, change or run each file. On Linux and macOS, permissions are set for the owner, a group and everyone else. The example restricts a fee file to its owner.

```python
import stat
from pathlib import Path

path = Path("fees.csv")
path.write_text("student,paid\n214,150\n")
path.chmod(0o600)   # owner may read and write; nobody else may
print(stat.filemode(path.stat().st_mode))
```

```text
-rw-------
```

Windows uses access control lists with more detailed options, but the principle is the same: grant the least access that lets people work, prefer groups to individual grants and check shared folders for links that anyone can open.

## Devices that travel

Phones and laptops leave the building and are lost on buses, in cafés and at home. Full-disk encryption, built into modern phones and available as BitLocker, FileVault or LUKS on computers, means a thief gets hardware rather than data, provided the device is locked. Add a screen lock, the ability to locate or erase a lost device, a separate work profile where staff use personal phones and a simple, blame-free rule: report a lost device at once. Before giving away or selling a device, erase it completely. Keep a record of where each recovery key is held, so that encryption never locks out the person it is meant to protect.

## A worked example: preparing a new laptop

Before Meridian's new office lead receives a laptop, an hour of preparation settles most of this chapter.

1. Update the operating system and firmware completely before installing anything else.
2. Create an ordinary account for daily work and a separate administrator account with a different password.
3. Turn on full-disk encryption and store the recovery key in the password manager, with a copy for the director.
4. Set the screen to lock after a few minutes and require sign-in to wake it.
5. Install only the programs the role needs, from official sources, and remove trial software.
6. Switch on automatic updates and confirm that antivirus protection is running.
7. Connect to the office network rather than the guest network, and register the device so that it can be located or erased if lost.
8. Enter the serial number, owner and date in the asset inventory.

The list can be reused for every new device, and checked again at the yearly review. A tutor who brings a personal laptop can be asked to meet the same points before it connects to staff files.

## Phones in particular

Phones often hold email, banking apps and the codes used to sign in elsewhere, and many of them are personal. Install apps only from the official stores, and question permissions that do not match the purpose, such as a torch app asking for contacts. Keep the system updated and replace phones that no longer receive updates. Use a screen lock stronger than a simple pattern. Ask your mobile operator what protects your number from being moved to another SIM, and protect the SIM with a PIN. Back up what matters, and switch on the ability to find and erase the phone. Where staff use their own phones for work, a separate work profile keeps the centre's data apart and allows it to be removed without touching anyone's photographs.

## When a device seems infected

Warning signs include programs that nobody installed, web pages that redirect elsewhere, security software that has been switched off, pop-ups asking for passwords, contacts receiving messages the owner did not send and files that will no longer open. None is proof, but any of them is worth reporting at once. Disconnect the device from the network, by switching off Wi-Fi and unplugging any cable, so that it cannot spread the problem or send more data. Do not wipe or reinstall it straight away, because the evidence of what happened may matter, as Chapter 11 explains. From a different, trusted device, change the passwords of accounts used on the affected one, end their sessions and watch for unusual activity. Once the cause is understood, rebuild the machine from a clean installation, restore data from a copy made before the trouble began and apply updates before it rejoins the network.

> [!CASE] WannaCry, 2017
> On 12 May 2017 the WannaCry ransomware began spreading around the world, using a flaw in Windows file sharing for which Microsoft had released a fix two months earlier, in March. The worm needed nobody to click anything. In England, the National Audit Office found that at least 80 of 236 NHS trusts were affected, along with 603 primary care and other NHS organisations, including 595 GP practices, and that thousands of appointments were cancelled. Critical alerts urging organisations to apply the fix had been issued in March and April. The infected systems were unpatched or unsupported, and NHS Digital said that all of them could have protected themselves with relatively simple action; managing firewalls that faced the internet would have guarded even unpatched machines. A security researcher activated a "kill switch" hidden in the code that evening, which limited the damage.

The case is a lesson in ordinary disciplines: know what you run, apply fixes to anything exposed or actively exploited, do not leave file sharing reachable from outside and separate networks so that one infection cannot reach everything.

## Exercises

1. Check your own phone against the hardening table: lock, updates, unused apps and location or wipe features. Record what you changed.
2. Choose a program you use, find one of its CVE identifiers on the CVE website and record its score and whether it appears in the Known Exploited Vulnerabilities catalogue. Decide how urgent it would be for you.
3. Add a field to the priority program for whether the affected system holds confidential data, decide where it belongs in the ordering and justify your choice.
4. On a Linux or macOS machine, create a file, set its mode to 600 and then to 640, and explain what each setting allows.
5. Write Meridian's patching rule in no more than six lines, including deadlines, who does the work and who checks it.

## Summary

Harden devices by removing what is not needed and changing unsafe defaults. Vulnerabilities have public identifiers and severity scores, but urgency depends on exposure and exploitation, so fix what attackers are using and can reach first. Replace software that no longer receives updates, understand the main kinds of malware, use built-in protections, run daily work without administrator rights, restrict files and protect portable devices with encryption, locks and prompt reporting.
