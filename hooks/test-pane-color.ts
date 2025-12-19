#!/usr/bin/env bun
/**
 * Test script for pane color changes
 * Run: bun ~/.claude/hooks/test-pane-color.ts
 */

const args = process.argv.slice(2)
const command = args[0] || 'help'

function setUserVar(name: string, value: string) {
  const encoded = Buffer.from(value).toString('base64')
  process.stdout.write(`\x1b]1337;SetUserVar=${name}=${encoded}\x07`)
  console.error(`[test] Set ${name}=${value} (base64: ${encoded})`)
}

function setBackground(color: string) {
  if (color === 'reset') {
    process.stdout.write('\x1b]111\x07')
    console.error('[test] Sent OSC 111 (reset background)')
  } else {
    process.stdout.write(`\x1b]11;${color}\x07`)
    console.error(`[test] Sent OSC 11 with color ${color}`)
  }
}

switch (command) {
  case 'waiting':
    console.error('[test] Setting pane to WAITING state...')
    setUserVar('claude_pane_state', 'waiting')
    setBackground('#1a0808')
    setUserVar('claude_alert', 'stop')
    break

  case 'active':
    console.error('[test] Setting pane to ACTIVE state...')
    setUserVar('claude_pane_state', 'active')
    setBackground('reset')
    break

  case 'red':
    console.error('[test] Setting background to red...')
    setBackground('#330000')
    break

  case 'reset':
    console.error('[test] Resetting background...')
    setBackground('reset')
    break

  case 'bell':
    console.error('[test] Ringing bell...')
    process.stdout.write('\x07')
    break

  default:
    console.log(`
Usage: bun test-pane-color.ts <command>

Commands:
  waiting  - Set pane to waiting state (red background)
  active   - Set pane to active state (normal background)
  red      - Just set background to red via OSC 11
  reset    - Reset background via OSC 111
  bell     - Ring the bell
`)
}
