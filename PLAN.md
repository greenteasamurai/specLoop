# PLAN: spec-loop Package Fixes

## Tasks

<task>
  <name>Fix package.json</name>
  <files>package.json</files>
  <actions>
    1. Replace YOUR_USERNAME with greenteasamurai in repository.url
    2. Replace YOUR_USERNAME with greenteasamurai in homepage
    3. Replace YOUR_USERNAME with greenteasamurai in bugs.url
    4. Remove "src/" from files array
    5. Remove the test script
  </actions>
  <verification>cat package.json | grep -v YOUR_USERNAME</verification>
  <success>No YOUR_USERNAME references, no src/ in files, no test script</success>
</task>

<task>
  <name>Fix CLI and hook</name>
  <files>bin/cli.js, templates/.claude/hooks/check-spec.js</files>
  <actions>
    1. Replace YOUR_USERNAME with greenteasamurai in cli.js help text
    2. Replace YOUR_USERNAME with greenteasamurai in post-init message
    3. Add --version/-v flag to CLI
    4. Add try/catch around copyFileSync
    5. Remove "skip spec" bypass claim from check-spec.js (ask mode)
  </actions>
  <verification>node bin/cli.js --version && node bin/cli.js help</verification>
  <success>Version displays, help shows correct URLs, no errors</success>
</task>

<task>
  <name>Fix template documentation</name>
  <files>templates/CLAUDE.md</files>
  <actions>
    1. Update "ask" mode description to remove "skip spec" bypass claim
    2. Clarify that ask mode blocks but shows how to change enforcement
  </actions>
  <verification>grep -A2 "ask" templates/CLAUDE.md</verification>
  <success>No mention of "skip spec" bypass in ask mode</success>
</task>
