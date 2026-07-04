// ============================================================
// QUESTION BANK — CSF3233 (2024/2025) & CSF3404 (2022/2023)
// Transcribed in full from UMT past year papers, no omissions.
// ============================================================

var QUESTIONS = [];

// ---------- helper ----------
function addQ(q) { QUESTIONS.push(q); }

// ============================================================
// CSF3233 — PART A (70 marks, Q1-Q40)
// ============================================================
const csf3233A = [
["Ali, an IT manager, wants to implement measures aligned with 'Information Security' to protect against data breaches. Which action best illustrates this?",
 {A:"Installing antivirus software to protect against malware attacks.",B:"Organizing a team-building activity to improve communication skills.",C:"Reducing office paper usage to promote environmental sustainability.",D:"Offering discounted gym memberships to encourage physical fitness."},
 "A","Information Security protects data from threats. Antivirus directly defends data from malware — the others don't touch data at all.",2],

["Emma, a network administrator, wants to protect the network from unauthorized access. Which action best illustrates a network security practice?",
 {A:"Increasing internet speed to improve employee productivity.",B:"Installing firewalls to monitor and control incoming and outgoing network traffic.",C:"Organizing training sessions on customer service skills.",D:"Increasing internet speed to improve employee productivity."},
 "B","A firewall is a core network security control that filters traffic — the other options are unrelated to security.",2],

["Lucas notices unusual activity suggesting an attempt to access restricted files. Which best represents the 'Detection' goal of security?",
 {A:"Configuring access controls to prevent unauthorized users from accessing sensitive information.",B:"Restoring backup data after a system crash to ensure business continuity.",C:"Investigating the network logs to identify any traces of unauthorized access attempts.",D:"Encrypting company files to protect intellectual property from unauthorized access."},
 "C","Prevention = access controls & encryption (A, D). Recovery = restoring backups (B). Detection = finding out something happened, i.e. investigating logs (C).",2],

["Jessica suspects a spoofing attack from a suspicious email that appears to be from her CEO. Which scenario best illustrates spoofing?",
 {A:"An attacker intercepts Jessica's email to eavesdrop on sensitive conversations.",B:"An attacker encrypts Jessica's files, making them inaccessible until a ransom is paid.",C:"An attacker floods the company's network with excessive data requests to slow down the system.",D:"An attacker pretends to be the CEO by altering the email's header information to hide their real identity."},
 "D","Spoofing = faking your identity/source. A = eavesdropping, B = ransomware, C = DoS attack.",2],

["Alex receives unsolicited promotional emails daily and similar messages on his instant messaging app. Which best describes these attacks?",
 {A:"Spam and Spim.",B:"Phishing and DDoS.",C:"Spoofing and Phishing.",D:"Malware and Spyware."},
 "A","Spam = unsolicited bulk email. Spim = the same junk over instant messaging — matches both channels described.",2],

["Mark can't access financial records; a message demands payment to regain access. Which best describes how ransomware operates here?",
 {A:"It monitors Mark's keystrokes to steal sensitive data.",B:"It locks Mark out of his system and threatens to destroy or keep his data encrypted until a ransom is paid.",C:"It floods Mark's computer with advertisements, slowing down his work.",D:"It installs spyware to allow attackers to view his screen in real-time."},
 "B","This is ransomware's defining trait. A = keylogger, C = adware, D = spyware.",2],

["What is the primary purpose of cryptography?",
 {A:"To allow unrestricted access to information.",B:"To prevent data from being shared between systems.",C:"To encode information so that only the intended recipient can read it.",D:"To store data without any form of security."},
 "C","Cryptography's core purpose is confidentiality through encoding — the opposite of the other options.",1],

["In a PKI, which component verifies an individual's identity and ensures a public key is correctly bound to that individual?",
 {A:"Certificate Authority (CA).",B:"Validation Authority (VA).",C:"Directory Service (DS).",D:"Registration Authority (RA)."},
 "D","The CA issues the certificate, but the RA does the identity-verification legwork before issuance.",1],

["Which of the following best describes steganography?",
 {A:"Using a digital signature to verify the authenticity of a message.",B:"Scrambling data to prevent unauthorized access.",C:"Hiding sensitive information within a non-secret file or message to avoid detection.",D:"Encrypting data to make it unreadable without a decryption key."},
 "C","Steganography hides the existence of data (concealment) — different from encryption, which scrambles it (B, D).",1],

["Which of the following best describes the process of 'hardening' in cybersecurity?",
 {A:"Backing up all system data to prevent data loss.",B:"Installing antivirus software to detect malware.",C:"Closing vulnerabilities to protect a system from attacks.",D:"Encrypting all outgoing messages to secure communication."},
 "C","Hardening means reducing the attack surface — patching, closing loopholes — not backup, detection, or encryption alone.",1],

["Which type of firewall rule controls how data leaving a system is managed?",
 {A:"Inbound rules.",B:"Outbound rules.",C:"Connection security rules.",D:"Encryption rules."},
 "B","Inbound = incoming traffic. Outbound = traffic leaving — matches the question directly.",1],

["What is the primary purpose of a network sniffer?",
 {A:"To encrypt data as it travels over the network.",B:"To prevent unauthorized access to a network.",C:"To authenticate users on a network.",D:"To monitor and capture data packets on a network."},
 "D","Sniffers passively capture and inspect packet traffic — that's their sole function.",1],

["What is a key characteristic of behavior-based network monitoring?",
 {A:"It identifies threats based on established traffic patterns from day one.",B:"It initially treats all traffic as a potential threat.",C:"It relies solely on signatures to detect known threats.",D:"It requires no input from administrators for learning purposes."},
 "B","Behavior-based monitoring must first learn what 'normal' looks like — A and C describe signature-based detection instead.",1],

["Alice needs a service that stores identity information about users, groups, and resources, while controlling access. Which service should she use?",
 {A:"Firewall.",B:"File server.",C:"Directory service.",D:"Network switch."},
 "C","A directory service (e.g. Active Directory) centrally stores identities and manages access — the others don't store identity data.",2],

["A company wants remote employees' connections encrypted and encapsulated within another packet to traverse different networks. Which technique is this?",
 {A:"Tunneling.",B:"Data Compression.",C:"Firewall.",D:"Load Balancing."},
 "A","This is exactly how VPN tunneling works — encrypt + encapsulate to cross networks securely.",2],

["An organization wants a centralized authentication system using a ticket-granting system developed by MIT. Which service are they using?",
 {A:"Terminal Access Controller Access Control System (TACACS).",B:"Lightweight Directory Access Protocol (LDAP).",C:"Remote Authentication Dial-In User Service (RADIUS).",D:"Kerberos."},
 "D","Kerberos is the MIT-developed, ticket-based SSO authentication protocol — unique identifier in the question.",2],

["A company wants users authenticated via digital certificates instead of usernames/passwords. Which process ensures the user is authenticated?",
 {A:"The user must sign in with a username and password, then validate it with a certificate.",B:"The user's certificate must be validated by a Certificate Authority (CA) to confirm their identity.",C:"The user's certificate is stored locally and requires no further validation.",D:"The user's identity is confirmed only through biometric verification."},
 "B","CA validation is what makes certificate-based authentication trustworthy — A contradicts 'no passwords', C is insecure, D isn't about certificates at all.",2],

["During SSL enrollment, a client receives the server's digital certificate and public key. What is the next step to ensure secure communication?",
 {A:"The client and server negotiate an encryption level for secure communication.",B:"The client verifies the server's IP address to confirm its identity.",C:"The server encrypts a session key with the client's public key and sends it back.",D:"The client generates a session key and encrypts it using its own private key."},
 "C","Per the official answer key. Note: standard SSL/TLS theory has the *client* generate the session key and encrypt it with the *server's* public key — remember the underlying concept (session key protected by a public key) even if this option's wording is reversed.",2],

["A company wants an authorized third party to access its encrypted data in an emergency, using key escrow. What is the third party's role?",
 {A:"The third party stores the company's encrypted data for backup purposes.",B:"The third party acts as a key escrow agent, holding the decryption keys securely.",C:"The third party monitors the company's network to prevent unauthorized access.",D:"The third party generates encryption keys for the company and manages them."},
 "B","Key escrow = a trusted third party holds keys (not the data itself) for emergency recovery access.",2],

["A company discovers an ex-employee still holds a digital certificate allowing access to secure resources. What action should the company take?",
 {A:"Renew the certificate with updated credentials.",B:"Reissue a new certificate to the employee.",C:"Revoke the certificate to prevent further access.",D:"Update the expiration date on the existing certificate."},
 "C","Revocation immediately invalidates the certificate — the only option that actually removes the ex-employee's access.",2],

["A company installs security cameras and an alarm system to identify and alert security personnel of any break-ins. What type of physical control is this?",
 {A:"Detective control.",B:"Preventive control.",C:"Deterrent control.",D:"Compensating control."},
 "A","Cameras/alarms detect and alert during/after an event — that's the definition of a detective control.",2],

["A healthcare company must follow specific regulations for data protection. Which best describes the practice of meeting these regulatory requirements?",
 {A:"Risk Assessment.",B:"Compliance.",C:"Incident Response.",D:"Access Control."},
 "B","Compliance = adhering to laws/regulations — the exact concept described.",2],

["A retail company wants to protect PII in compliance with privacy laws. Which TWO types of customer info would most likely be considered PII? (Choose 2)",
 {A:"Customer's favorite shopping location and product preferences.",B:"Customer's full name and phone number.",C:"Customer's recent purchase history and membership level.",D:"Customer's street address and driver's license number."},
 ["B","D"],"Full name + phone (B) and street address + driver's license (D) directly identify a specific person. A and C are behavioral/account data, not classic PII.",2],

["You want a legally binding agreement focused primarily on maintaining the security of shared information infrastructure with another company. Which agreement fits best?",
 {A:"Service-level Agreement (SLA).",B:"Business Partner Agreement (BPA).",C:"Memorandum of Understanding (MoU).",D:"Interconnection Security Agreement (ISA)."},
 "D","An ISA is specifically about securing a technical connection between two organizations' systems — the others cover performance, business terms, or general intent.",2],

["Which classification level should NOT be provided to an individual outside the enterprise?",
 {A:"Corporate Confidential.",B:"Personal and confidential.",C:"Private.",D:"Trade secret."},
 "A","'Corporate Confidential' is explicitly internal-only by definition — the strictest 'no external disclosure' tier here.",2],

["What is the main purpose of a risk assessment in an organization?",
 {A:"To evaluate employee productivity.",B:"To identify future business expansion opportunities.",C:"To monitor day-to-day operational tasks.",D:"To assess the security risk within the organization."},
 "D","Risk assessment exists to evaluate security risk — the other options are unrelated HR/business functions.",1],

["Which hacking step is the process where the attacker chooses the target and begins gathering publicly available information?",
 {A:"Footprinting.",B:"Scanning.",C:"Enumerating.",D:"Attacking."},
 "A","Footprinting is the first, passive info-gathering stage — Scanning, Enumerating, Attacking come after in that order.",1],

["Which of the following is risk analysis conducted based on numeric values?",
 {A:"Qualitative analysis.",B:"Quantitative analysis.",C:"Semi-Quantitative analysis.",D:"Semi-Qualitative analysis."},
 "B","Quantitative = numbers. Qualitative = descriptive ratings (High/Medium/Low). The 'semi-' options are hybrids, not purely numeric.",1],

["An IT department checks for missing controls/poor configurations but doesn't actively test security mechanisms, and sometimes uses accounts with specific access permissions. Which security process is this?",
 {A:"Penetration testing.",B:"Social engineering assessment.",C:"Firewall configuration audit.",D:"Vulnerability scan."},
 "D","Vulnerability scans are passive checks (can be 'credentialed' using special-access accounts) — pentesting actively exploits, which contradicts the scenario.",2],

["You've identified several risks to company assets and want to implement policies, procedures and security measures. What is your objective?",
 {A:"Eliminate every threat that may affect the business.",B:"Manage the risks so that the problems resulting from them will be minimized.",C:"Implement as many security measures as possible to address every risk.",D:"Ignore as many risks as possible to keep costs down."},
 "B","Risk management is about reducing risk to an acceptable level, not eliminating everything (A) or over-implementing (C) or ignoring risk (D).",2],

["A small accounting firm's accountant handles all financial transactions — recording payments, reconciling statements, and generating reports. What security weakness exists based on the principle of Separation of Duties (SoD)?",
 {A:"No encryption is used for financial data.",B:"There is no formal password policy in place.",C:"There's a lack of employee awareness about phishing attacks.",D:"The same employee handles both recording transactions and reconciling accounts."},
 "D","SoD means no single person should control an entire process end-to-end — this scenario is the textbook SoD violation. The others are unrelated technical/training gaps.",2],

["An organization has chosen 3-DES (Triple Data Encryption Standard) for their VPN. Which TWO statements about 3-DES are true? (Choose 2)",
 {A:"3-DES requires significantly more calculation than most other algorithms.",B:"3-DES is vulnerable to brute force attacks.",C:"DES is an example of a symmetric algorithm.",D:"3-DES can be broken in only a few days using state of the art techniques."},
 ["A","C"],"3-DES runs DES three times, so it needs far more computation (A). DES (the base of 3-DES) is symmetric (C). B and D are not accurate weaknesses of 3-DES.",2],

["Izhar, the system administrator, wants to monitor and restrict users' access to external websites. What would be the most effective way to do this?",
 {A:"Block all traffic on port 80.",B:"Implement NIDS.",C:"Use server load balancers.",D:"Install a proxy server."},
 "D","A proxy server sits between users and the internet, enabling monitoring and filtering of outbound web access. Blocking port 80 is too crude, NIDS only detects, load balancers are unrelated.",2],

["An attacker is exploiting NetBIOS to gather system names, IP addresses, and running applications. Which strategy should the team implement to harden NetBIOS?",
 {A:"Restrict root access on network shares and disable null session capability.",B:"Enable null session capability and increase user permissions.",C:"Allow unrestricted name registration to improve connectionless communication.",D:"Lower password complexity to allow faster NetBIOS session establishment."},
 "A","Null sessions allow anonymous info-leaking connections — disabling this closes the exact loophole. B, C, D all increase exposure, the opposite of hardening.",2],

["Airocom will shut down at the end of the month. Azfar, responsible for digital certificates and key pairs, must decide what to do with them. What should he do?",
 {A:"Make copies of the keys for future sale.",B:"Use them at home since the company won't need them.",C:"Do nothing; the CA will handle it.",D:"Destroy all copies and notify the CA to deregister them."},
 "D","Proper key lifecycle management: destroy and formally deregister. The other options are unethical, improper personal use, or passive negligence.",2],

["Management wants remote access with strong authentication, and passwords set to expire after a certain amount of time. Which is the most appropriate response?",
 {A:"H-MAC based One Time Password (HOTP).",B:"Time H-MAC based One Time Password (TOTP).",C:"Password Authentication Protocol (PAP).",D:"Challenge Handshake Authentication Protocol (CHAP)."},
 "B","TOTP generates a new password every fixed time interval — directly matches 'expire after a certain amount of time.' HOTP is counter-based, not time-based.",2],

["A staff member misplaced their laptop, which stores their digital certificate. Which TWO solutions are appropriate? (Choose 2)",
 {A:"Revoke the digital certificate.",B:"Mark the key as private and import it.",C:"Restore the certificate using a CRL.",D:"Issue a new digital certificate."},
 ["A","D"],"Revoke the old certificate (stop it being trusted) and issue a new one so the employee can keep working securely. B and C don't address the lost-laptop risk properly.",2],

["A virus spread through the firm via an email attachment forwarded by an employee, based on a well-known email hoax. The employee thought it 'sounded authentic' and saw no harm in trying it. What is the appropriate action to prevent recurrence?",
 {A:"Scanning the system.",B:"Install firewall.",C:"Applying user training and awareness.",D:"Physical security protection."},
 "C","The root cause was a human awareness gap, not a technical gap — training fixes the actual cause. Scanning/firewall only address symptoms of this one incident.",2],

["Internet banking users use account number + password, and the bank calls back on a mobile phone using voice verification for high-value transactions. Which authentication elements is the bank using?",
 {A:"Something you know, something you do, and something you have.",B:"Something you do, somewhere you are, and something you have.",C:"Something you are, something you do, and something you know.",D:"Something you have, something you are, and something you know."},
 "D","Password = something you know. Phone = something you have. Voice = something you are (biometric). No 'something you do' or location factor described.",2],

["An organization deploys a honeypot to monitor and record malicious activity without alerting intruders. Which configuration would be most effective?",
 {A:"Set up a high-security firewall to block all access attempts to the honeypot.",B:"Make the honeypot highly visible in the network, appearing as a legitimate resource.",C:"Use a honeypot without any intrusion detection system (IDS) to avoid detection by attackers.",D:"Configure the honeypot to immediately launch a counterattack upon intrusion."},
 "B","A honeypot only works if attackers are lured in to be observed — it must look real and reachable. A defeats the purpose; C removes the monitoring itself; D is unethical/illegal and alerts the attacker instantly.",2],
];

csf3233A.forEach((row, i) => {
  const [text, opts, ans, exp, marks] = row;
  addQ({
    id: `CSF3233-A-${i+1}`, paper: "CSF3233", part: "Part A", num: i+1,
    type: Array.isArray(ans) ? "mcq_multi" : "mcq",
    text, options: opts, answer: ans, explanation: exp, marks
  });
});

// ============================================================
// CSF3233 — PART B (30 marks, structured/essay)
// ============================================================
addQ({
  id: "CSF3233-B-1a", paper: "CSF3233", part: "Part B", num: "1a", type: "essay", marks: 4,
  text: "In light of the scenario (an employee is tricked by a fake software-update email carrying malware), identify and explain TWO (2) types of social engineering attacks that frequently manifest in everyday workplace situations.",
  modelAnswer:
`• Phishing — fraudulent emails/messages pretending to be from a trusted source (bank, CEO, vendor); tricks the victim into clicking malicious links, downloading malware, or giving up credentials.
• Pretexting — attacker invents a fabricated scenario/identity (e.g. posing as IT support) to build trust, then uses that trust to extract sensitive info or get the victim to act.
(Other valid answers: Baiting — infected USB left to be found; Vishing — phone-based social engineering; Tailgating — following someone into a secure area.)`
});
addQ({
  id: "CSF3233-B-1b", paper: "CSF3233", part: "Part B", num: "1b", type: "essay", marks: 6,
  text: "Viruses, worms, and Trojan horses represent three distinct categories of malware. Elucidate the differences among these three types, particularly in terms of mechanisms of action and propagation methods.",
  modelAnswer:
`• Virus — attaches itself to a legitimate file/program; needs that host file to run. Spreads only via human action (opening/running an infected file).
• Worm — self-contained; doesn't need a host file. Spreads automatically across networks by exploiting vulnerabilities, no human action needed.
• Trojan Horse — disguises itself as legitimate/useful software; hides malicious action. Does NOT self-replicate — relies purely on the user being tricked into installing it.
Key exam point: Virus = needs a host + human trigger. Worm = self-replicating on its own. Trojan = deception-based, doesn't replicate.`
});
addQ({
  id: "CSF3233-B-2a", paper: "CSF3233", part: "Part B", num: "2a", type: "essay", marks: 4,
  text: "Describe and prioritize the FOUR (4) main phases of security penetration testing that the cybersecurity team should undertake.",
  modelAnswer:
`1. Planning / Reconnaissance — define scope and rules of engagement; gather information about the target (footprinting).
2. Scanning — identify live hosts, open ports, and services to find potential entry points.
3. Exploitation (Gaining Access) — actively attempt to exploit discovered vulnerabilities to breach the system.
4. Reporting — document findings, vulnerabilities exploited, impact, and recommend remediation steps.`
});
addQ({
  id: "CSF3233-B-2b", paper: "CSF3233", part: "Part B", num: "2b", type: "essay", marks: 6,
  text: "Explain the THREE (3) types of testing approaches that can be adapted during penetration testing phases, each with different levels of access/knowledge of the system, and describe how each could be applied.",
  modelAnswer:
`• Black-box testing — zero prior knowledge (simulates a real external attacker). Applied during reconnaissance/scanning — tester probes the network exactly like an outsider.
• White-box testing — full knowledge given (network diagrams, source code, credentials). Applied during exploitation — tester can dive straight into deep vulnerability testing without wasting time on discovery.
• Grey-box testing — partial knowledge (e.g. valid user credentials only, no internal docs). Simulates an insider threat or partially-informed attacker — useful for testing what a compromised low-level account could reach.`
});
addQ({
  id: "CSF3233-B-3a", paper: "CSF3233", part: "Part B", num: "3a", type: "essay", marks: 4,
  text: "Describe the FOUR (4) different types of legal requirements the security team must consider to properly handle digital evidence for legal admissibility.",
  modelAnswer:
`1. Chain of Custody
2. Evidence Preservation / Integrity
3. Authorization / Legal Authority (e.g. search warrant, consent)
4. Admissibility Requirements (evidence must be relevant, reliable, properly documented)`
});
addQ({
  id: "CSF3233-B-3b", paper: "CSF3233", part: "Part B", num: "3b", type: "essay", marks: 6,
  text: "For each legal requirement mentioned in 3(a), explain its significance and impact on the evidence collection, preservation, and investigation process.",
  modelAnswer:
`• Chain of Custody — documents who collected, handled, and accessed the evidence and when. Without it, evidence can be challenged in court as tampered with — breaks the case.
• Evidence Preservation / Integrity — evidence must be copied/imaged (not altered) and hashed (e.g. MD5/SHA) to prove it wasn't changed. Guarantees the evidence in court is identical to what was originally collected.
• Authorization / Legal Authority — investigators must have proper legal permission (warrant, policy, consent) before seizing/searching data. Evidence collected without authorization can be ruled inadmissible, no matter how incriminating.
• Admissibility Requirements — evidence must follow proper legal/forensic procedure to be accepted in court. Even perfectly preserved evidence is useless if the collection process wasn't legally sound.`
});

// ============================================================
// CSF3404 — PART A (50 marks, Q1-Q30)
// ============================================================
const csf3404A = [
["Tom sends out many e-mails containing secure information to other companies. Which concept should be implemented to prove that Tom did indeed send the emails?",
 {A:"Authenticity",B:"Non-repudiation",C:"Confidentiality",D:"Integrity"},
 "B","Non-repudiation means the sender can't later deny having sent the message — usually via digital signatures.",2],

["Which of the following is the greatest risk when it comes to removable storage?",
 {A:"Integrity of data",B:"Availability of data",C:"Confidentiality of data",D:"Accountability of data"},
 "C","Removable drives are easily lost/stolen — the main risk is sensitive data falling into the wrong hands.",1],

["A user receives an e-mail but the e-mail client says the digital signature is invalid and the sender cannot be verified. Which concept is the potential recipient interested in?",
 {A:"Confidentiality",B:"Integrity",C:"Remediation",D:"Availability"},
 "B","A digital signature proves the message hasn't been altered (integrity) and confirms the sender — an invalid signature means integrity/authenticity can't be trusted.",2],

["Cloud environments reuse the same physical hardware (e.g. hard drives) across multiple customers as VMs are created/deleted over time. What security concern does this raise?",
 {A:"Availability of virtual machines",B:"Integrity of data",C:"Data confidentiality",D:"Hardware integrity"},
 "C","Leftover data remnants on reused disks could be exposed to the next customer using that hardware.",2],

["A user receives an e-mail from 'the bank' asking them to log on via a provided link to verify their account has not been tampered with. What type of attack is this?",
 {A:"Phishing",B:"Spam",C:"Dictionary attack",D:"Spim"},
 "A","Classic phishing: fake urgency ('security incident') + malicious link asking to log in/verify.",2],

["What type of attack involves the hacker modifying the source IP address of the packet?",
 {A:"Xmas attack",B:"Spear phishing",C:"Spoofing",D:"Pharming"},
 "C","Spoofing = forging the source address field to hide identity or impersonate a trusted host.",1],

["Ahmed downloads a free tax program; afterward his system runs slowly and his antivirus sends notifications. What type of malware has he installed?",
 {A:"Keylogger",B:"Trojan",C:"Worm",D:"Logic bomb"},
 "B","Disguised as a legitimate/useful program (free tax software) but carries a hidden malicious payload — classic Trojan behavior.",2],

["Which of the following is the term for a domain name that is registered and deleted repeatedly to avoid paying for it?",
 {A:"Domain Name System (DNS) redirection",B:"Domain poisoning",C:"Domain kiting",D:"Transitive access"},
 "C","Domain kiting is specifically this repeated register-and-delete cycle to dodge payment.",2],

["A hacker at an internet cafe ARP-poisons everyone on the wireless network so all traffic passes through the hacker's laptop before routing to the Internet. What type of attack is this?",
 {A:"Rainbow tables",B:"Man in the middle",C:"Domain Name System (DNS) poison",D:"Spoofing"},
 "B","ARP poisoning is the technique used to position the attacker between victims and the internet — that positioning is a Man-in-the-Middle attack.",2],

["Which of the following is the decryption process in cryptography?",
 {A:"Convert data from plaintext to ciphertext",B:"Convert data from cleartext to ciphertext",C:"Convert ciphertext to cleartext",D:"Convert ciphertext to codedtext"},
 "C","Encryption goes plaintext → ciphertext (A, B). Decryption reverses it: ciphertext → cleartext (C).",2],

["An employee's files are encrypted with a key generated from a passphrase. What type of encryption is this?",
 {A:"Wired Equivalent Privacy (WEP)",B:"Asymmetric",C:"Symmetric",D:"RSA Algorithm"},
 "C","One key (derived from the passphrase) both encrypts and decrypts — that's symmetric encryption.",2],

["Which of the following depicts one-way encryption that transforms cleartext into ciphertext that is not intended to be decrypted?",
 {A:"Hashing encryption",B:"Secure Hash Algorithm",C:"Symmetric encryption",D:"Asymmetric encryption"},
 "A","Hashing is irreversible by design — used for integrity checks/password storage, not retrieving original data.",2],

["Which of the following interprets the practice of isolating an environment from a larger system to guarantee it runs in a controlled, secure fashion?",
 {A:"Sandboxing",B:"Snapshots",C:"Least privilege",D:"Host availability"},
 "A","Sandboxing = running something in an isolated, controlled space so it can't affect the larger system.",2],

["These rules define the action to be performed by the firewall on data that enters the system from another system.",
 {A:"Outbound rules",B:"Connection security rules",C:"Inbound rules",D:"Patch management"},
 "C","'Data entering the system' = inbound traffic, governed by inbound rules.",2],

["_____ refers to using the cloud to provide applications to users.",
 {A:"Software as a Service",B:"Platform as a Service",C:"Infrastructure as a Service",D:"Cloud computing"},
 "A","SaaS delivers ready-to-use applications over the cloud. PaaS = development platform, IaaS = raw infrastructure.",1],

["You've installed an Active Intrusion Detection System (IDS). When an attack occurs and is detected, what might you expect it to do? (Choose two answers)",
 {A:"Inform the attacker that his or her actions may be monitored as part of the network AUP",B:"Allow a service or services",C:"Terminate the connection after a predefined amount of time",D:"Shut down a server or servers"},
 ["C","D"],"An active IDS/IPS can take direct response actions like terminating connections or shutting down a server. Informing the attacker or allowing access defeats the purpose.",2],

["_____ is dedicated hardware/software combinations that protect all the computers on a network behind the firewall.",
 {A:"Load balancing",B:"Host or personal firewall",C:"Network-based firewall",D:"Web application-based firewall"},
 "C","A network-based firewall protects the whole network centrally; a host firewall only protects one device.",1],

["_____ is a network service that stores identity information about all the objects in a particular network, including users, groups, servers, clients, printers, and network services.",
 {A:"Software as a Service",B:"Platform as a Service",C:"Infrastructure as a Service",D:"Directory service"},
 "D","This is the definition of a directory service (e.g. Active Directory).",1],

["_____ is a directory access protocol that runs over Transmission Control Protocol/Internet Protocol (TCP/IP) networks.",
 {A:"Dynamic Host Configuration Protocol",B:"Lightweight Directory Access Protocol",C:"Resource Location Protocol",D:"Trivial File Transfer Protocol"},
 "B","LDAP is specifically the directory access protocol that runs over TCP/IP.",1],

["_____ is a system composed of a CA, certificates, software, services, and other cryptographic components, for the purpose of enabling authenticity and validation of data and entities.",
 {A:"Certificate Authority",B:"Public Key Infrastructure",C:"Network Policy Server",D:"A private root certificate authority"},
 "B","PKI is the overall framework/system that includes CAs, certificates, and related components — CA (A) is just one part of it.",1],

["_____ is an electronic document that associates credentials with a public key. Both users and devices can hold certificates.",
 {A:"A digital certificate",B:"A private root certificate authority",C:"Certificate Authority",D:"Simple Mail Transfer Protocol (SMTP)-based"},
 "A","This is the definition of a digital certificate — the document itself, not the issuing entity.",1],

["_____ is created by a third-party or commercial vendor for general access by the public.",
 {A:"A digital certificate",B:"A private root certificate authority",C:"Certificate Authority",D:"A public root certificate authority"},
 "D","A public root CA is specifically the commercial/third-party type meant for general public trust — a private root CA (B) is internal-only.",1],

["Which of the following technical controls is BEST used to define which applications a user can install and run on a company-issued mobile device?",
 {A:"Authentication",B:"Blacklisting",C:"Whitelisting",D:"Acceptable use policy"},
 "C","Whitelisting explicitly allows only approved apps — more precise than blacklisting (blocks known-bad only) and is a technical control, unlike an AUP (a written policy).",2],

["To help prevent unauthorized access to PCs, a security administrator implements screen savers that lock the PC after five minutes of inactivity. Which control is this?",
 {A:"Technical",B:"Operational",C:"Management",D:"Administrative"},
 "A","Enforced via system/software configuration — that makes it a technical control, not a written policy or procedure.",2],

["A company wants to be legally able to dismiss and prosecute staff who intentionally access a server via Telnet and tamper with data. Which administrative control BEST achieves this?",
 {A:"Command shell restrictions",B:"Restricted interface",C:"Warning banners",D:"Session output pipe to /dev/null"},
 "C","A login warning banner gives the legal notice ('access is monitored, unauthorized use is punishable') needed as grounds for dismissal/prosecution — the other options are purely technical restrictions, not legal notices.",2],

["The process of evaluating the whole organization, or a part of it, or some of its components, is called _____.",
 {A:"Threat assessment",B:"Vulnerability assessment",C:"Cost assessment",D:"Risk assessment"},
 "D","This general, whole-organization evaluation is a risk assessment — the others are narrower in scope.",1],

["You want to collaborate with 'Mixed Message Media' on a legally binding interoperability agreement focused primarily on keeping your company's information infrastructure secure. Which type of agreement fits best?",
 {A:"Service-level Agreement (SLA)",B:"Business Partner Agreement (BPA)",C:"Memorandum of Understanding (MoU)",D:"Interconnection Security Agreement (ISA)"},
 "D","An ISA specifically governs the security terms of a technical connection between two organizations.",2],

["Which of the hacking steps is the process of the attacker choosing the target and beginning to gather publicly and readily available information?",
 {A:"Footprinting",B:"Scanning",C:"Enumerating",D:"Attacking"},
 "A","Footprinting is the first, passive info-gathering stage of the hacking process.",2],

["An advantage of centralizing the function of risk management in the organization is:",
 {A:"Reduced concern for risk management by managers and employees in the firm's various operating units",B:"Reduced diversification",C:"Economies of scale in arranging loss financing",D:"Less effective interaction between the risk manager and senior management"},
 "C","Centralizing gives better negotiating power/efficiency for loss financing (e.g. insurance). A, B, D are actually downsides, not advantages.",2],

["You've identified several risks to your company's assets and want to implement policies, procedures, and various security measures. What will be your objective?",
 {A:"Eliminate every threat that may affect the business",B:"Manage the risks so that the problems resulting from them will be minimized",C:"Implement as many security measures as possible to address every risk that an asset may be exposed to",D:"Ignore as many risks as possible to keep costs down"},
 "B","Risk management aims to reduce risk to an acceptable level — not eliminate everything or over-implement, and definitely not ignore risk.",2],
];

csf3404A.forEach((row, i) => {
  const [text, opts, ans, exp, marks] = row;
  addQ({
    id: `CSF3404-A-${i+1}`, paper: "CSF3404", part: "Part A", num: i+1,
    type: Array.isArray(ans) ? "mcq_multi" : "mcq",
    text, options: opts, answer: ans, explanation: exp, marks
  });
});

// ============================================================
// CSF3404 — PART B (20 marks, Q1-Q10)
// ============================================================
const csf3404B = [
["At the end of the day, security personnel view electronic log files recording the identities of everyone who entered and exited the building, along with the time. What type of security control is this?",
 {A:"Authentication",B:"Authorization",C:"Access control",D:"Auditing"},
 "D","Reviewing recorded logs after the fact is the definition of auditing — not the act of granting/verifying access itself.",2],

["The CISO has mandated that all IT systems with credit card data be segregated from the main corporate network and that access be logged. Which would BEST meet this requirement?",
 {A:"Sniffers",B:"Network Intrusion Detection System",C:"Firewalls",D:"Layer 2 switches"},
 "C","Firewalls can segment networks and log access — meeting both requirements at once, unlike sniffers (just capture traffic) or NIDS (detection only).",2],

["A network stream needs to be encrypted. Sara has selected a cipher which will encrypt 8 bits at a time before sending the data. Which has she selected?",
 {A:"Block cipher",B:"Stream cipher",C:"Cyclic redundancy check",D:"Hashing algorithm"},
 "B","Stream ciphers encrypt small units (bit/byte-by-byte); block ciphers encrypt larger fixed blocks (e.g. 128 bits) at once.",2],

["You've selected 3-DES (Triple Data Encryption Standard) as the encryption algorithm for a company's VPN. Which TWO statements about 3-DES are true? (Choose two)",
 {A:"3-DES requires significantly more calculation than most other algorithms",B:"3-DES is vulnerable to brute force attacks",C:"DES is an example of a symmetric algorithm",D:"3-DES can be broken in only a few days using state of the art techniques"},
 ["A","C"],"Same reasoning as the CSF3233 3-DES question: A and C are accurate; B and D are not the real weaknesses of 3-DES.",2],

["Ahmed, the compliance manager, wants certain ports blocked only on all computers that do credit card transactions. Which should Ali implement to BEST achieve this?",
 {A:"A host-based intrusion prevention system",B:"A host-based firewall",C:"Antivirus update system",D:"A network-based intrusion detection system"},
 "B","'Only on all computers that do X' = a per-device control, which is exactly what a host-based firewall provides.",2],

["Al-Amal employees were informed the company will close due to economic crisis. Sofian is responsible for digital certificates and key pairs. What should Sofian do with them?",
 {A:"Make copies of the keys and keep them in a safe place in case someone wants to buy them",B:"Take them home and use them on his home computer, because his company won't need them anymore",C:"David does not have to do anything; the CA will figure it all out",D:"Destroy all copies of the certificates and keys, and let the CA know that they should be deregistered"},
 "D","Proper end-of-life key management: destroy and formally deregister with the CA.",2],

["An organization's account management policy defines parameters for each account type. Which account type should the policy specify for service technicians from corporate partners?",
 {A:"Guest account",B:"User account",C:"Privileged user account",D:"Shared account"},
 "C","Technicians typically need elevated access to do their work, but as external parties this should be a controlled/privileged account — not a shared account (no individual accountability) or a guest/standard account (too limited).",2],

["David's company will shut down at the end of the month due to lack of funds. David is responsible for digital certificates and key pairs. What should David do?",
 {A:"Destroy all copies of the certificates and keys, and let the CA know that they should be deregistered.",B:"Make copies of the keys and keep them in a safe place in case someone wants to buy them.",C:"Take them home and use them on his home computer, because his company will not need them anymore.",D:"David does not have to do anything; the CA will figure it all out."},
 "A","Same correct lifecycle-management principle as the previous question — destroy and deregister.",2],

["A virus spread throughout the organization via an email attachment forwarded by an employee, based on a well-known hoax. The employee said he thought the email sounded legitimate. What is the right action to prevent this from recurring?",
 {A:"Scanning the system",B:"Install firewall",C:"Applying user training and awareness",D:"Physical security protection"},
 "C","The root cause is a human awareness gap — training directly fixes that, unlike scanning or a firewall which only address symptoms.",2],

["An administrator notices a flood of fragmented packets and retransmits from an email server. After disabling the connection, traffic flows normally again in sequence. Which utility was most likely used to view this issue?",
 {A:"Spam filter",B:"Protocol analyzer",C:"Web application firewall",D:"Load balancer"},
 "B","A protocol analyzer (e.g. Wireshark) captures and inspects packet-level detail, needed to observe fragmentation/retransmission/sequencing issues.",2],
];

csf3404B.forEach((row, i) => {
  const [text, opts, ans, exp, marks] = row;
  addQ({
    id: `CSF3404-B-${i+1}`, paper: "CSF3404", part: "Part B", num: i+1,
    type: Array.isArray(ans) ? "mcq_multi" : "mcq",
    text, options: opts, answer: ans, explanation: exp, marks
  });
});

// ============================================================
// CSF3404 — PART C (30 marks, structured/essay)
// ============================================================
addQ({
  id: "CSF3404-C-1a", paper: "CSF3404", part: "Part C", num: "1a", type: "essay", marks: 4,
  text: "Discover FOUR of the appropriate actions to be taken by users to provide a secure password.",
  modelAnswer:
`1. Use long, complex passwords (mix of uppercase, lowercase, numbers, symbols); avoid dictionary words.
2. Never reuse the same password across multiple accounts/systems.
3. Never share or write down passwords in plain, accessible places.
4. Change passwords regularly, and immediately if a breach is suspected.
(Bonus alternative: enable multi-factor authentication (MFA) wherever possible.)`
});
addQ({
  id: "CSF3404-C-1b-i", paper: "CSF3404", part: "Part C", num: "1b(i)", type: "essay", marks: 2,
  text: "Sterling Industries' server room (housing HR & client financial data servers) is next to the main lobby, has no windows, and is access-controlled with a numeric keypad. Discover the obvious vulnerabilities surrounding this server room.",
  modelAnswer:
`• Single-factor access control — only a numeric keypad (PIN codes can be shared, shoulder-surfed, or guessed/brute-forced; no individual accountability/audit trail).
• Location next to the main lobby — a high-traffic public area increases the risk of tailgating/unauthorized entry when staff open the door.`
});
addQ({
  id: "CSF3404-C-1b-ii", paper: "CSF3404", part: "Part C", num: "1b(ii)", type: "essay", marks: 4,
  text: "Apply the cyclical process of risk management based on the Sterling Industries situation to conduct a full risk analysis of the server room's physical security.",
  modelAnswer:
`1. Identify Assets — HR server (sensitive employee data) and client financial data server = high business value assets.
2. Identify Threats & Vulnerabilities — threat = unauthorized physical access; vulnerability = weak single-factor keypad access, location next to a public lobby.
3. Assess Risk — evaluate likelihood (codes can be shared/guessed) × impact (breach of sensitive HR/financial data = high impact).
4. Implement Controls — e.g. upgrade to multi-factor access (keypad + badge/biometric), add CCTV (detective control), restrict/log entries individually.
5. Monitor & Review — continuously reassess as the environment changes (new staff, new threats) — risk management is a cycle, not a one-time task.`
});
addQ({
  id: "CSF3404-C-2", paper: "CSF3404", part: "Part C", num: "2", type: "essay", marks: 4,
  text: "A colleague in IT believes a student has compromised the public and private key pairs on the student registration web server. Discover the various reasons why you can revoke certificates before they expire.",
  modelAnswer:
`1. Private key compromise — the key pair has been stolen or exposed, so the certificate can no longer be trusted.
2. Employee/user leaves the organization — no longer authorized to hold that identity/certificate.
3. Certificate was issued in error / contains inaccurate information.
4. Change in affiliation — the certificate holder's role or organization has changed, so the original binding no longer applies.
(Bonus: suspected misuse/fraudulent use of the certificate.)`
});
addQ({
  id: "CSF3404-C-3", paper: "CSF3404", part: "Part C", num: "3", type: "essay", marks: 10,
  text: "In a public key cryptosystem using RSA, P = 7 and Q = 17. Take Public key e = 5. (a) If Plain text value is 6, compute the cipher text value according to RSA algorithm. (b) Calculate the plain text value back from the cipher text.",
  modelAnswer:
`Step 1 — Compute n: n = P × Q = 7 × 17 = 119
Step 2 — Compute φ(n): φ(n) = (P−1)(Q−1) = 6 × 16 = 96
Step 3 — Confirm e is valid: e = 5, gcd(5, 96) = 1 ✔ (valid public key)
Step 4 — Find private key d (e × d ≡ 1 mod 96): d = 77 (check: 5 × 77 = 385 = 4×96 + 1 ✔)

(a) Encrypt: C = M^e mod n = 6^5 mod 119
  6² = 36 → 6⁴ = 36² = 1296 mod 119 = 106 → 6⁵ = 106×6 = 636 mod 119 = 41
  ➡ Ciphertext = 41

(b) Decrypt: M = C^d mod n = 41^77 mod 119 (square-and-multiply, since 77 = 64+8+4+1)
  41² mod119=15, 41⁴ mod119=106, 41⁸ mod119=50, 41¹⁶ mod119=1
  41^77 = 41⁶⁴ × 41⁸ × 41⁴ × 41¹ = 1×50×106×41 mod119 = 6
  ➡ Decrypted plaintext = 6 ✔ (matches the original message)`
});
addQ({
  id: "CSF3404-C-4", paper: "CSF3404", part: "Part C", num: "4", type: "essay", marks: 6,
  text: "Information security seeks to address THREE (3) specific principles also known as the CIA Triad. Describe and illustrate the CIA Triad principles and explain the correlation and importance between them.",
  modelAnswer:
`• Confidentiality — ensures information is only accessible to authorized people. Achieved via encryption, access controls, authentication.
• Integrity — ensures information is accurate and hasn't been altered by unauthorized parties. Achieved via hashing, digital signatures, checksums, version control.
• Availability — ensures information/systems are accessible to authorized users when needed. Achieved via redundancy, backups, DDoS protection, failover systems.

Correlation & importance: All three must work together — over-focusing on one weakens the others. E.g. locking data down too tightly (over-focusing on Confidentiality) can hurt Availability; data can be "available" and "confidential" but still wrong/tampered (Integrity failure). A truly secure system needs balance across all three — this is why the CIA Triad is the foundational model for any security policy.`
});

if (typeof module !== 'undefined') { module.exports = QUESTIONS; }

