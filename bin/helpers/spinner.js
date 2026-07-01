import ora from 'ora';
import pc from 'picocolors';

export function createSpinner(text) {
  return ora({
    text,
    spinner: 'dots12',
    color: 'cyan',
  });
}

export async function withSpinner(text, fn) {
  const spinner = createSpinner(text);
  spinner.start();
  try {
    const result = await fn(spinner);
    spinner.succeed(pc.green(text.replace('...', '') + ' — done'));
    return result;
  } catch (err) {
    spinner.fail(pc.red(text.replace('...', '') + ' — failed'));
    throw err;
  }
}
