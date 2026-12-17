import { mkdirSync, writeFileSync } from "node:fs";

const entry = "SUBJECT (pick one):\n1. {{first_name}}, quick idea for {{company}}\n2. {{pain}} at {{company}}?\n3. Saw {{trigger}} — worth a look?\n4. 15 min to cut {{metric}}?\n5. How {{peer}} fixed {{pain}}\n\nHi {{first_name}},\n\nSaw {{trigger: launch/hire/post}} at {{company}}. Teams then usually hit {{pain}} when {{situation}}, costing {{cost/time}}.\n\nWe help {{similar teams}} {{outcome}} with {{product}}: {{proof: metric/customer}}. It plugs into {{tool they use}} — no rip-and-replace — and shows value in {{timeframe}}.\n\nWorth a look? I'll send a 2-minute teardown of how {{company}} could {{outcome}}, no call needed. Reply \"send\" and it's yours.\n\n— {{name}}, {{role}}\nP.S. Wrong person? Tell me who owns {{area}} and I'll close the loop.\n\nFOLLOW-UP (day 3):\nSubject: Re: {{original subject}}\nBumping this once, {{first_name}}: want the 2-minute teardown for {{company}}? Reply \"send\". Not a priority? Reply \"later\" and I'll check back next quarter — either works.\n— {{name}}\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(`Wrote /output/entry.txt (${entry.length} characters)`);
