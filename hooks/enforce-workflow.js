#!/usr/bin/env node
let input = '';
process.stdin.on('data', (d) => { input += d; });
process.stdin.on('end', () => {
  const ctx = 'MANDATORY PA PROTOCOL: Before any Agent/worker spawn, invoke the workflow-process-message skill via the Skill tool, run it on this input, then report. Build, config, and meta requests are NOT exempt — they classify as a TASK inside the workflow. Do not call Agent before workflow-process-message has run this turn.';
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: ctx
    }
  }));
  process.exit(0);
});
