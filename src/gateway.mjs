// Finds the connectors this Sprite may use. The gateway knows which Sprite is calling and adds the
// credential itself, so there is no token anywhere in this project.
const LIST = 'http://sprite.internal/v1/gateway/list';

export async function connectorUrl(provider, override) {
  if (override) return override.replace(/\/$/, '');
  let list;
  try {
    const r = await fetch(LIST, { signal: AbortSignal.timeout(10_000) });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    list = await r.json();
  } catch (e) {
    throw new Error(`Could not read the connector list (${e.message}). This runs inside a Fly Sprite.`);
  }
  const found = (list.connections || []).find(c => c.provider === provider && c.gateway_base_url);
  if (found) return found.gateway_base_url.replace(/\/$/, '');
  const blocked = (list.restricted || []).find(c => c.provider === provider);
  throw new Error(blocked
    ? `The ${provider} connector exists, but its policy does not allow this Sprite: ${blocked.access_reason || 'no reason given'}`
    : `There is no ${provider} connector. Add one in the Fly dashboard under Connectors.`);
}
