import pc from 'picocolors';

export const logger = {
  info: (msg) => console.log(`${pc.blue('ℹ')} ${pc.dim(msg)}`),
  success: (msg) => console.log(`${pc.green('✔')} ${pc.green(msg)}`),
  warn: (msg) => console.log(`${pc.yellow('⚠')} ${pc.yellow(msg)}`),
  error: (msg) => console.log(`${pc.red('✖')} ${pc.red(msg)}`),
  step: (num, total, msg) =>
    console.log(
      `\n${pc.bold(pc.cyan(`[${num}/${total}]`))} ${pc.bold(msg)}`
    ),
  blank: () => console.log(),
  divider: () =>
    console.log(pc.dim('─'.repeat(55))),
  highlight: (msg) => console.log(`  ${pc.bold(pc.magenta('→'))} ${msg}`),
  command: (cmd) => console.log(`    ${pc.dim('$')} ${pc.cyan(cmd)}`),
  title: (msg) =>
    console.log(`\n${pc.bold(pc.underline(pc.white(msg)))}`),
};
