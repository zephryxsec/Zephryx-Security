/**
 * Content of /sample-detection-review/.
 *
 * Everything here is a result of a real run, not an illustration: seven rules
 * from the public KillChainSigma pack, converted with sigma-cli and replayed
 * on two public sets of attack recordings. The false-alarm number comes from
 * evtx-baseline v0.8.2. If a rule in the pack changes, repeat the run before
 * changing a number or a rule excerpt on this page.
 */
import { GITHUB_URL } from './site';

export const LINKS = {
  pack: `${GITHUB_URL}/KillChainSigma`,
  recordings: 'https://github.com/sbousseaden/EVTX-ATTACK-SAMPLES',
  recordings2: 'https://github.com/mdecrevoisier/EVTX-to-MITRE-Attack',
  normal: 'https://github.com/NextronSystems/evtx-baseline',
  sigmahq: 'https://github.com/SigmaHQ/sigma',
} as const;

export const TOTALS = [
  { n: '7', label: 'rules checked' },
  { n: '3', label: 'were broken, now fixed' },
  { n: '5', label: 'fire on recorded attacks now' },
  { n: '2', label: 'still fall short' },
] as const;

export const SUMMARY = [
  'The pack looked finished. Every rule was tagged and described. Three of the seven were broken.',
  'The worst one was the DCSync rule. DCSync is how an attacker copies the password hash of every account in the domain, and the pack called this the one rule to trust. On two recordings of the real attack it stayed silent.',
  'All three are fixed, and five rules now fire on recorded attacks. Two still fall short. The Kerberoasting rule stays quiet when an attacker asks for only a few tickets, and the Golden Ticket rule missed the one recorded attack I tested it on.',
] as const;

export type Result = 'Caught' | 'Partly' | 'Missed';

export type Row = { technique: string; id: string; before: Result; after: Result; note: string };

export const COVERAGE: Row[] = [
  { technique: 'Kerberoasting', id: 'T1558.003', before: 'Missed', after: 'Partly', note: 'The old rule could not be loaded at all. The new one sees the ticket the attacker asked for, but it waits for eight. The recorded attacker asked for one, so there was no alert.' },
  { technique: 'AS-REP Roasting', id: 'T1558.004', before: 'Caught', after: 'Caught', note: 'Fired on the recorded attack. This rule needed no change.' },
  { technique: 'Pass-the-Hash', id: 'T1550.002', before: 'Caught', after: 'Caught', note: 'Noisy: 76 alerts from 21 recordings, and only one of those is labelled pass-the-hash. The rule says so itself.' },
  { technique: 'Remote service (PsExec style)', id: 'T1021.002', before: 'Missed', after: 'Partly', note: 'Now catches PsExec and SMBexec, plus Impacket’s psexec.py with its default settings, which I could only test on events I made. Other made-up service names still get past it.' },
  { technique: 'WMI execution', id: 'T1047', before: 'Partly', after: 'Partly', note: 'Fires when Windows logs which program started the command. One recorded wmiexec attack has no such field, and the rule misses it. I have not changed this rule.' },
  { technique: 'DCSync', id: 'T1003.006', before: 'Missed', after: 'Caught', note: '0 of 6 recorded attack events before the fix, 6 of 6 after.' },
  { technique: 'Golden Ticket', id: 'T1558.001', before: 'Missed', after: 'Missed', note: 'The rule looks for weak encryption (RC4). The recorded forged ticket used strong encryption (AES), so the rule missed it. It needs a new idea, not a small fix.' },
];

export type Finding = {
  id: string;
  title: string;
  wrong: string[];
  before: string;
  evidenceNote: string;
  evidence: string;
  fix: string;
  after: string;
  open: string;
};

export const FINDINGS: Finding[] = [
  {
    id: 'D-01',
    title: 'The DCSync rule never fires on a DCSync',
    wrong: [
      'A DCSync asks the domain controller for two rights, and each right has its own ID. The rule wanted both IDs inside one log event. Windows writes one event for each right, so the two are never together and the rule never matches.',
      'It also ignored every computer account, meaning any name that ends in $. An attacker who takes over an ordinary server that holds these rights would be ignored too.',
    ],
    before: `detection:
  selection:
    EventID: 4662
    Properties|contains|all:
      - '1131f6aa-9c07-11d1-f79f-00c04fc2dcd2'
      - '1131f6ad-9c07-11d1-f79f-00c04fc2dcd2'
  filter_domain_controllers:
    SubjectUserName|endswith: '$'
  condition: selection and not filter_domain_controllers`,
    evidenceNote: 'The three events of one real DCSync, from the recording CA_DCSync_4662.evtx. No event holds both IDs.',
    evidence: `record  account        right asked for
202791  Administrator  1131f6aa-9c07-11d1-f79f-00c04fc2dcd2
202792  Administrator  1131f6aa-9c07-11d1-f79f-00c04fc2dcd2
202793  Administrator  1131f6ad-9c07-11d1-f79f-00c04fc2dcd2`,
    fix: 'Match either ID. Ignore only the domain controllers you name, plus the Microsoft sync accounts.',
    after: `detection:
  selection:
    EventID: 4662
    Properties|contains:
      - '1131f6aa-9c07-11d1-f79f-00c04fc2dcd2'
      - '1131f6ad-9c07-11d1-f79f-00c04fc2dcd2'
  filter_domain_controllers:
    SubjectUserName:
      - 'DC01$'
      - 'DC02$'
  filter_aad_connect:
    SubjectUserName|startswith:
      - 'MSOL_'
      - 'Sync_'
  condition: selection and not 1 of filter_*`,
    open: 'You must replace DC01$ and DC02$ with your own domain controllers. Until you do, the rule also fires on them: in the replay, that was 13 extra alerts from two normal domain controllers. With the right names set, only the attacks were left.',
  },
  {
    id: 'D-02',
    title: 'The Kerberoasting rule cannot be loaded',
    wrong: [
      'The rule counts how many different services one account asks for. It did the counting in an old Sigma style that the current tools refuse to read. Anyone who tried to use it got an error and no alert.',
    ],
    before: `timeframe: 5m
condition: selection and not 1 of filter_* | count(ServiceName) by TargetUserName > 8`,
    evidenceNote: 'What sigma-cli answers when you ask it to convert the old rule for Splunk.',
    evidence: `Error: Error while converting: The pipe syntax in Sigma conditions has been deprecated and replaced by Sigma correlations. pySigma doesn't supports this syntax.`,
    fix: 'Move the counting into a correlation rule, the current way to count in Sigma: eight or more different services, one account, five minutes.',
    after: `correlation:
  type: value_count
  rules:
    - 98dcacfc-722e-4a54-a53c-af3d39ed3b50
  group-by:
    - TargetUserName
  timespan: 5m
  condition:
    field: ServiceName
    gte: 8`,
    open: 'It converts now, and it sees the ticket in a recorded attack. But that attacker asked for one ticket and the rule waits for eight, so there was no alert. A lower number would catch more and also raise more false alarms. The right number depends on how many of these tickets are normal in your network.',
  },
  {
    id: 'D-03',
    title: 'The remote service rule looks for the wrong names',
    wrong: [
      'It searched for a service called PSEXEC. The real PsExec service is called PSEXESVC, which does not contain that text. The rule missed the tool it was written for.',
      'It also read the program path from a field called ServiceFileName. The event it uses, 7045, calls that field ImagePath, so the path check could never match.',
      'And it missed psexec.py, the PsExec copy in the well-known Impacket attack tools. By default it makes up a new service name every time, so a list of names cannot catch it.',
    ],
    before: `suspicious_path:
  ServiceFileName|contains: '\\ADMIN$\\'
suspicious_name:
  ServiceName|contains:
    - 'PSEXEC'
    - 'PAExec'`,
    evidenceNote: 'A real 7045 event from PsExec, from the recording “ID7045-7036 PSexec service installation.evtx”. The name is not PSEXEC, and there is no ServiceFileName.',
    evidence: `EventID:      7045
ServiceName:  PSEXESVC
ImagePath:    %SystemRoot%\\PSEXESVC.exe
ServiceType:  user mode service`,
    fix: 'Use the real service names and the real field. Add one check for services that run a command line, and one for the pattern psexec.py leaves by default: a random four-letter name plus a random eight-letter program.',
    after: `suspicious_path:
  ImagePath|contains: '\\ADMIN$\\'
suspicious_name:
  ServiceName|contains:
    - 'PSEXESVC'
    - 'PAExec'
    - 'RemCom'
    - 'csexec'
suspicious_smbexec:
  ImagePath|contains|all:
    - '%COMSPEC%'
    - '/c'
suspicious_impacket:
  ServiceName|re: '^[a-zA-Z]{4}$'
  ImagePath|re: '(?i)^%systemroot%\\\\[a-z]{8}\\.exe$'`,
    open: 'I found no recording of psexec.py, so I tested that check on 500 events made with Impacket’s own naming code. An attacker who picks their own names gets past it. The recordings also hold other services with made-up names, and the rule still misses them. To catch those you need a list of the services that are normal in your network.',
  },
];

export const METHOD = [
  { title: 'Load every rule', body: 'I converted each rule for Splunk with sigma-cli. A rule that does not convert protects nobody.' },
  { title: 'Replay it on real attacks', body: 'I ran each rule on 50,176 Windows events from 571 public recording files. A rule should fire on the attack it is named after.' },
  { title: 'Fix it and replay again', body: 'After each fix I ran the rule on the same events, and compared it with the public SigmaHQ rule for the same attack where there is one.' },
  { title: 'Look for false alarms', body: 'I ran the remote service rule on 203 service installs from 7 normal Windows computers. It raised no alarm.' },
] as const;

export const LIMITS = [
  'Only the remote service rule was checked for false alarms, and only on quiet computers. The normal logs held too little to check the others.',
  'I ran the rules as database searches (SQLite), not inside Splunk. The Splunk version was converted but not run.',
  'The recordings come from other people’s test labs, some of them years old. Your logs may look different.',
] as const;
