/**
 * Content of /sample-detection-review/.
 *
 * Everything here is a result of a real run, not an illustration: seven rules
 * from the public KillChainSigma pack, converted with sigma-cli and replayed
 * on the public EVTX-ATTACK-SAMPLES recordings. If a rule in the pack changes,
 * repeat the run before changing a number or a rule excerpt on this page.
 */
import { GITHUB_URL } from './site';

export const LINKS = {
  pack: `${GITHUB_URL}/KillChainSigma`,
  recordings: 'https://github.com/sbousseaden/EVTX-ATTACK-SAMPLES',
  sigmahq: 'https://github.com/SigmaHQ/sigma',
} as const;

export const TOTALS = [
  { n: '7', label: 'rules checked' },
  { n: '3', label: 'needed a fix' },
  { n: '4', label: 'fire on recorded attacks now' },
  { n: '3', label: 'still not tested' },
] as const;

export const SUMMARY = [
  'The pack looked finished. Every rule was valid, tagged and described. Three of the seven did not do their job.',
  'The worst one was the DCSync rule. DCSync is how an attacker copies the password hash of every account in the domain, and the pack called this the one rule to trust. On a recording of the real attack it stayed silent.',
  'All three are fixed. Four rules now fire on recorded attacks. The other three have not been tested, because I found no recording of those attacks to test them on.',
] as const;

export type Result = 'Caught' | 'Partly' | 'Missed' | 'Not tested';

export type Row = { technique: string; id: string; before: Result; after: Result; note: string };

export const COVERAGE: Row[] = [
  { technique: 'Kerberoasting', id: 'T1558.003', before: 'Missed', after: 'Not tested', note: 'The old rule could not be loaded at all. The new one loads, but there was no recording to run it on.' },
  { technique: 'AS-REP Roasting', id: 'T1558.004', before: 'Not tested', after: 'Not tested', note: 'Loads without errors. No recording to run it on.' },
  { technique: 'Pass-the-Hash', id: 'T1550.002', before: 'Caught', after: 'Caught', note: 'Noisy: 16 alerts from 9 recordings, and only one of those is labelled pass-the-hash. The rule says so itself.' },
  { technique: 'Remote service (PsExec style)', id: 'T1021.002', before: 'Missed', after: 'Partly', note: 'Now catches a service that runs a command line. Services with made-up names still get past it.' },
  { technique: 'WMI execution', id: 'T1047', before: 'Caught', after: 'Caught', note: 'Fired on all three commands in the recorded wmiexec attack.' },
  { technique: 'DCSync', id: 'T1003.006', before: 'Missed', after: 'Caught', note: '0 of 3 recorded events before the fix, 3 of 3 after.' },
  { technique: 'Golden Ticket', id: 'T1558.001', before: 'Not tested', after: 'Not tested', note: 'May not work at all. It looks for a kind of event that a forged ticket may never create.' },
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
    open: 'You must replace DC01$ and DC02$ with your own domain controllers. Until you do, the rule also fires on them: in the replay, that was three extra alerts from a normal domain controller. With the right name set, only the attack was left.',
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
    open: 'It converts now, but I have not seen it catch the attack. The recordings hold no Kerberoasting. The next step is to run the attack in a lab and check.',
  },
  {
    id: 'D-03',
    title: 'The remote service rule looks for the wrong names',
    wrong: [
      'It searched for a service called PSEXEC. The real PsExec service is called PSEXESVC, which does not contain that text. The rule missed the tool it was written for.',
      'It also read the program path from a field called ServiceFileName. The event it uses, 7045, calls that field ImagePath, so the path check could never match.',
    ],
    before: `suspicious_path:
  ServiceFileName|contains: '\\ADMIN$\\'
suspicious_name:
  ServiceName|contains:
    - 'PSEXEC'
    - 'PAExec'`,
    evidenceNote: 'A real 7045 event, from the recording System_7045_namedpipe_privesc.evtx. There is no ServiceFileName in it.',
    evidence: `EventID:      7045
ServiceName:  WinPwnage
ImagePath:    %COMSPEC% /c ping -n 1 127.0.0.1 >nul && echo 'WinPwnage' > \\\\.\\pipe\\WinPwnagePipe
ServiceType:  user mode service`,
    fix: 'Use the real service names and the real field, and add a check for services that run a command line.',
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
    - '/c'`,
    open: 'The recording it now matches comes from another tool, on one machine. I found no recorded 7045 event from PsExec itself. Three more services in the recordings have made-up names and run plain programs, and the rule still misses them. To catch those you need a list of the services that are normal in your network.',
  },
];

export const METHOD = [
  { title: 'Load every rule', body: 'I converted each rule for Splunk with sigma-cli. A rule that does not convert protects nobody.' },
  { title: 'Replay it on real attacks', body: 'I ran each rule on 37,364 Windows events from 278 public attack recordings. A rule should fire on the attack it is named after.' },
  { title: 'Fix it and replay again', body: 'After each fix I ran the rule on the same events, and compared it with the public SigmaHQ rule for the same attack where there is one.' },
] as const;

export const LIMITS = [
  'The recordings are nearly all attacks. They cannot show how many false alarms a rule makes on a normal working day.',
  'I ran the rules as database searches (SQLite), not inside Splunk. The Splunk version was converted but not run.',
  'The recordings come from other people’s test labs, some of them years old. Your logs may look different.',
] as const;
