// One question in, one JSON answer out. Two ways to reach Claude, neither of which puts a key on the Sprite:
//   connector    the Claude connector on the Sprites gateway
//   claude-code  the Claude Code that ships with every Sprite, signed in with your own plan
import { spawn } from 'node:child_process';
import Anthropic from '@anthropic-ai/sdk';
import { connectorUrl } from './gateway.mjs';

const MODEL = process.env.COURT_MODEL || 'claude-opus-5-6';

export async function makeModel(via = process.env.COURT_MODEL_VIA || 'auto') {
  if (via === 'claude-code') return claudeCode;
  try {
    // "claude" is the billing link, "anthropic" is the same service with an API key.
    return viaConnector(await connectorUrl(['claude', 'anthropic'], process.env.CLAUDE_GATEWAY));
  } catch (e) {
    if (via === 'connector') throw e;
    console.log(`No Claude connector (${e.message}) Asking Claude Code instead.`);
    return claudeCode;
  }
}

function viaConnector(baseURL) {
  // The SDK insists on a key; the gateway throws this placeholder away and adds the real credential.
  const client = new Anthropic({ baseURL, apiKey: 'sprites' });
  return async ({ system, prompt, schema, images }) => {
    const r = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system,
      messages: [{ role: 'user', content: images ? [...images.map(data => ({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data } })), { type: 'text', text: prompt }] : prompt }],
      output_config: { effort: images ? 'low' : 'medium', format: { type: 'json_schema', schema } },
    });
    console.log(`${r.model}: ${r.usage.input_tokens} tokens in, ${r.usage.output_tokens} out`);
    if (r.stop_reason !== 'end_turn') throw new Error(`Claude stopped early: ${r.stop_reason}`);
    return JSON.parse(r.content.filter(b => b.type === 'text').map(b => b.text).join(''));
  };
}

function claudeCode({ system, prompt, schema, images }) {
  if (images) throw new Error('Searches need the Claude connector.');
  // No tools: it may only answer. The evidence goes in on stdin, never on the command line.
  const args = ['-p', '--output-format', 'json', '--no-session-persistence', '--tools', '', '--setting-sources', '',
    '--model', MODEL, '--system-prompt', system, '--json-schema', JSON.stringify(schema)];
  return new Promise((ok, no) => {
    const p = spawn('claude', args, { stdio: ['pipe', 'pipe', 'pipe'], timeout: 600_000 });
    let out = '', err = '';
    p.stdout.on('data', d => out += d);
    p.stderr.on('data', d => err += d);
    p.stdin.on('error', () => {}); // if it dies early, the exit code tells us why
    p.on('error', e => no(new Error(`Could not start Claude Code: ${e.message}`)));
    p.on('close', code => {
      try {
        const r = JSON.parse(out);
        if (code || r.is_error) throw new Error(String(r.result).slice(0, 300));
        ok(r.structured_output ?? JSON.parse(r.result));
      } catch (e) { no(new Error(`Claude Code (exit ${code}): ${e.message} ${err.slice(0, 300)}`)); }
    });
    p.stdin.end(prompt);
  });
}
