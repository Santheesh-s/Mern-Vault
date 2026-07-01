import inquirer from 'inquirer';
import pc from 'picocolors';

export async function runPrompts(projectNameArg) {
  console.log(
    pc.dim('  Answer the following to configure your MERN project:\n')
  );

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'projectName',
      message: pc.bold('Project name:'),
      default: projectNameArg || 'my-mern-app',
      validate: (input) => {
        if (!/^[a-zA-Z0-9_-]+$/.test(input)) {
          return 'Project name must only contain letters, numbers, hyphens, and underscores.';
        }
        return true;
      },
    },
    {
      type: 'list',
      name: 'packageManager',
      message: pc.bold('Package manager:'),
      choices: [
        { name: `${pc.green('npm')}  ${pc.dim('— default, universal')}`, value: 'npm' },
        { name: `${pc.blue('yarn')} ${pc.dim('— fast, reliable')}`, value: 'yarn' },
        { name: `${pc.yellow('pnpm')} ${pc.dim('— efficient, disk-friendly')}`, value: 'pnpm' },
      ],
      default: 'npm',
    },
    {
      type: 'confirm',
      name: 'installTailwind',
      message: pc.bold('Install Tailwind CSS v3?'),
      default: true,
    },
    {
      type: 'confirm',
      name: 'installSecurity',
      message: pc.bold('Install backend security packages (helmet, xss-clean, rate-limit)?'),
      default: true,
    },
    {
      type: 'list',
      name: 'mongoType',
      message: pc.bold('MongoDB connection type:'),
      choices: [
        {
          name: `${pc.cyan('Atlas')} ${pc.dim('— cloud-hosted (recommended)')}`,
          value: 'atlas',
        },
        {
          name: `${pc.white('Local')} ${pc.dim('— localhost:27017')}`,
          value: 'local',
        },
      ],
      default: 'atlas',
    },
    {
      type: 'confirm',
      name: 'initGit',
      message: pc.bold('Initialize a Git repository?'),
      default: true,
    },
  ]);

  return answers;
}
