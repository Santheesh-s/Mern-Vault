import pc from 'picocolors';

const VERSION = '1.0.0';

export function showBanner() {
  const banner = `
${pc.bold(pc.cyan('┌─────────────────────────────────────────────────────────┐'))}
${pc.bold(pc.cyan('│'))}                                                         ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.bold(pc.magenta('███╗   ███╗███████╗██████╗ ███╗   ██╗'))}                ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.bold(pc.magenta('████╗ ████║██╔════╝██╔══██╗████╗  ██║'))}                ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.bold(pc.magenta('██╔████╔██║█████╗  ██████╔╝██╔██╗ ██║'))}                ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.bold(pc.magenta('██║╚██╔╝██║██╔══╝  ██╔══██╗██║╚██╗██║'))}                ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.bold(pc.magenta('██║ ╚═╝ ██║███████╗██║  ██║██║ ╚████║'))}                ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.bold(pc.magenta('╚═╝     ╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝'))}                ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}                                                         ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}            ${pc.bold(pc.yellow('██╗   ██╗ █████╗ ██╗   ██╗██╗  ████████╗'))}     ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}            ${pc.bold(pc.yellow('██║   ██║██╔══██╗██║   ██║██║  ╚══██╔══╝'))}     ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}            ${pc.bold(pc.yellow('██║   ██║███████║██║   ██║██║     ██║'))}        ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}            ${pc.bold(pc.yellow('╚██╗ ██╔╝██╔══██║██║   ██║██║     ██║'))}        ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}            ${pc.bold(pc.yellow(' ╚████╔╝ ██║  ██║╚██████╔╝███████╗██║'))}        ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}            ${pc.bold(pc.yellow('  ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝'))}        ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}                                                         ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.dim('Enterprise MERN Stack Scaffolding Utility')}            ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}   ${pc.dim(`Version ${VERSION} • MIT License`)}                         ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('│'))}                                                         ${pc.bold(pc.cyan('│'))}
${pc.bold(pc.cyan('└─────────────────────────────────────────────────────────┘'))}
`;
  console.log(banner);
}
