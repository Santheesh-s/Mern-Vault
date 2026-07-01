#!/usr/bin/env node

import { Command } from 'commander';
import fs from 'fs-extra';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

import { showBanner } from './helpers/banner.js';
import { logger } from './helpers/logger.js';
import { withSpinner } from './helpers/spinner.js';
import { runPrompts } from './helpers/prompts.js';

// Backend templates
import { serverTemplate } from './templates/backend/server.js';
import { dbConfigTemplate } from './templates/backend/config.js';
import {
  rateLimiterTemplate,
  errorMiddlewareTemplate,
  authMiddlewareTemplate,
} from './templates/backend/middleware.js';
import { userModelTemplate } from './templates/backend/models.js';
import {
  authControllerTemplate,
  userControllerTemplate,
  adminControllerTemplate,
} from './templates/backend/controllers.js';
import {
  authRoutesTemplate,
  userRoutesTemplate,
  adminRoutesTemplate,
} from './templates/backend/routes.js';
import {
  envExampleTemplate,
  backendGitignoreTemplate,
  backendPackageJsonTemplate,
} from './templates/backend/env.js';

// Frontend templates
import { alertsTemplate } from './templates/frontend/utils.js';
import { apiClientTemplate } from './templates/frontend/api.js';
import {
  authContextTemplate,
  themeContextTemplate,
} from './templates/frontend/contexts.js';
import {
  navbarTemplate,
  footerTemplate,
  sidebarTemplate,
  dataCardTemplate,
  metricCardTemplate,
  skeletonCardTemplate,
  inputFieldTemplate,
  filterBarTemplate,
  dataTableTemplate,
  modalTemplate,
  tabsTemplate,
  protectedRouteTemplate,
  adminRouteTemplate,
} from './templates/frontend/components.js';
import {
  loginPageTemplate,
  registerPageTemplate,
  forgotPasswordPageTemplate,
  resetPasswordPageTemplate,
} from './templates/frontend/pagesAuth.js';
import {
  dashboardPageTemplate,
  profilePageTemplate,
} from './templates/frontend/pagesDashboard.js';
import { adminDashboardPageTemplate } from './templates/frontend/pagesAdmin.js';
import {
  appTemplate,
  mainJsxTemplate,
  indexCssTemplate,
  appCssTemplate,
} from './templates/frontend/app.js';
import {
  indexHtmlTemplate,
  viteConfigTemplate,
  tailwindConfigTemplate,
  postcssConfigTemplate,
  frontendPackageJsonTemplate,
} from './templates/frontend/config.js';

// Root templates
import {
  rootReadmeTemplate,
  rootGitignoreTemplate,
} from './templates/root.js';

// ─── Resolve __dirname for ESM ──────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─── CLI Setup ──────────────────────────────────────────────────
const program = new Command();

program
  .name('mern-vault')
  .description(
    'Production-ready MERN stack scaffolding CLI — security hardened, beautifully styled'
  )
  .version('1.0.0')
  .argument('[project-name]', 'Name of the project to scaffold')
  .option('-y, --yes', 'Skip prompts and use default configuration')
  .action(async (projectNameArg, options) => {
    try {
      // Show banner
      showBanner();

      // Run interactive prompts or use defaults
      let answers;
      if (options.yes) {
        answers = {
          projectName: projectNameArg || 'my-mern-app',
          packageManager: 'npm',
          installTailwind: true,
          installSecurity: true,
          mongoType: 'atlas',
          initGit: true,
        };
      } else {
        answers = await runPrompts(projectNameArg);
      }
      const {
        projectName,
        packageManager,
        installTailwind,
        installSecurity,
        mongoType,
        initGit,
      } = answers;

      const rootDir = path.resolve(process.cwd(), projectName);
      const frontendDir = path.join(rootDir, 'frontend');
      const backendDir = path.join(rootDir, 'backend');

      // Check if directory exists
      if (await fs.pathExists(rootDir)) {
        logger.error(
          `Directory "${projectName}" already exists. Please choose a different name.`
        );
        process.exit(1);
      }

      const TOTAL_STEPS = 7;

      // ─── Step 1: Create directory structure ─────────────────
      logger.step(1, TOTAL_STEPS, 'Creating project structure...');

      await withSpinner('Creating directories...', async () => {
        await fs.ensureDir(frontendDir);
        await fs.ensureDir(backendDir);
        await fs.ensureDir(path.join(frontendDir, 'src', 'utils'));
        await fs.ensureDir(path.join(frontendDir, 'src', 'api'));
        await fs.ensureDir(path.join(frontendDir, 'src', 'context'));
        await fs.ensureDir(path.join(frontendDir, 'src', 'components'));
        await fs.ensureDir(path.join(frontendDir, 'src', 'pages'));
        await fs.ensureDir(path.join(backendDir, 'config'));
        await fs.ensureDir(path.join(backendDir, 'middleware'));
        await fs.ensureDir(path.join(backendDir, 'models'));
        await fs.ensureDir(path.join(backendDir, 'controllers'));
        await fs.ensureDir(path.join(backendDir, 'routes'));
      });

      // ─── Step 2: Generate backend files ─────────────────────
      logger.step(2, TOTAL_STEPS, 'Scaffolding backend...');

      await withSpinner('Writing backend files...', async () => {
        const backendFiles = {
          'package.json': backendPackageJsonTemplate(projectName),
          'server.js': serverTemplate(projectName),
          'config/db.js': dbConfigTemplate(),
          'middleware/rateLimiter.js': rateLimiterTemplate(),
          'middleware/errorMiddleware.js': errorMiddlewareTemplate(),
          'middleware/authMiddleware.js': authMiddlewareTemplate(),
          'models/User.js': userModelTemplate(),
          'controllers/authController.js': authControllerTemplate(),
          'controllers/userController.js': userControllerTemplate(),
          'controllers/adminController.js': adminControllerTemplate(),
          'routes/auth.js': authRoutesTemplate(),
          'routes/users.js': userRoutesTemplate(),
          'routes/admin.js': adminRoutesTemplate(),
          '.env.example': envExampleTemplate(mongoType),
          '.gitignore': backendGitignoreTemplate(),
        };

        for (const [filePath, content] of Object.entries(backendFiles)) {
          await fs.outputFile(path.join(backendDir, filePath), content);
        }
      });

      // ─── Step 3: Install backend dependencies ──────────────
      logger.step(3, TOTAL_STEPS, 'Installing backend dependencies...');

      const installCmd =
        packageManager === 'yarn'
          ? 'yarn add'
          : packageManager === 'pnpm'
          ? 'pnpm add'
          : 'npm install';

      const installDevCmd =
        packageManager === 'yarn'
          ? 'yarn add -D'
          : packageManager === 'pnpm'
          ? 'pnpm add -D'
          : 'npm install -D';

      const backendDeps = [
        'express',
        'mongoose',
        'dotenv',
        'cors',
        'jsonwebtoken',
        'bcryptjs',
        'cookie-parser',
        'nodemailer',
      ];

      if (installSecurity) {
        backendDeps.push(
          'express-rate-limit',
          'helmet',
          'express-mongo-sanitize',
          'xss-clean'
        );
      }

      await withSpinner('Installing backend packages...', async () => {
        execSync(`${installCmd} ${backendDeps.join(' ')}`, {
          cwd: backendDir,
          stdio: 'pipe',
        });

        execSync(`${installDevCmd} nodemon`, {
          cwd: backendDir,
          stdio: 'pipe',
        });
      });

      // ─── Step 4: Generate frontend files ────────────────────
      logger.step(4, TOTAL_STEPS, 'Scaffolding frontend...');

      await withSpinner('Writing frontend files...', async () => {
        const frontendFiles = {
          'package.json': frontendPackageJsonTemplate(projectName),
          'index.html': indexHtmlTemplate(projectName),
          'vite.config.js': viteConfigTemplate(),
          'src/main.jsx': mainJsxTemplate(),
          'src/App.jsx': appTemplate(),
          'src/App.css': appCssTemplate(),
          'src/utils/alerts.js': alertsTemplate(),
          'src/api/apiClient.js': apiClientTemplate(),
          'src/context/AuthContext.jsx': authContextTemplate(),
          'src/context/ThemeContext.jsx': themeContextTemplate(),
          'src/components/layouts/Navbar.jsx': navbarTemplate(),
          'src/components/layouts/Footer.jsx': footerTemplate(),
          'src/components/layouts/Sidebar.jsx': sidebarTemplate(),
          'src/components/cards/DataCard.jsx': dataCardTemplate(),
          'src/components/cards/MetricCard.jsx': metricCardTemplate(),
          'src/components/cards/SkeletonCard.jsx': skeletonCardTemplate(),
          'src/components/forms/InputField.jsx': inputFieldTemplate(),
          'src/components/forms/FilterBar.jsx': filterBarTemplate(),
          'src/components/ui/DataTable.jsx': dataTableTemplate(),
          'src/components/ui/Modal.jsx': modalTemplate(),
          'src/components/ui/Tabs.jsx': tabsTemplate(),
          'src/components/ProtectedRoute.jsx': protectedRouteTemplate(),
          'src/components/AdminRoute.jsx': adminRouteTemplate(),
          'src/pages/Login.jsx': loginPageTemplate(),
          'src/pages/Register.jsx': registerPageTemplate(),
          'src/pages/Dashboard.jsx': dashboardPageTemplate(),
          'src/pages/AdminDashboard.jsx': adminDashboardPageTemplate(),
          'src/pages/Profile.jsx': profilePageTemplate(),
          'src/pages/ForgotPassword.jsx': forgotPasswordPageTemplate(),
          'src/pages/ResetPassword.jsx': resetPasswordPageTemplate(),
        };

        // Add Tailwind config if selected
        if (installTailwind) {
          frontendFiles['tailwind.config.js'] = tailwindConfigTemplate();
          frontendFiles['postcss.config.js'] = postcssConfigTemplate();
          frontendFiles['src/index.css'] = indexCssTemplate();
        } else {
          frontendFiles['src/index.css'] = `/* Add your styles here */\n`;
        }

        for (const [filePath, content] of Object.entries(frontendFiles)) {
          await fs.outputFile(path.join(frontendDir, filePath), content);
        }

        // Copy vite.svg favicon
        const viteSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="31.88" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 257"><defs><linearGradient id="IconifyId1813088fe1fbc01fb466" x1="-.828%" x2="57.636%" y1="7.652%" y2="78.411%"><stop offset="0%" stop-color="#41D1FF"></stop><stop offset="100%" stop-color="#BD34FE"></stop></linearGradient><linearGradient id="IconifyId1813088fe1fbc01fb467" x1="43.376%" x2="50.316%" y1="2.242%" y2="89.03%"><stop offset="0%" stop-color="#FFBD4F"></stop><stop offset="100%" stop-color="#FF9640"></stop></linearGradient></defs><path fill="url(#IconifyId1813088fe1fbc01fb466)" d="M255.153 37.938L134.897 252.976c-2.483 4.44-8.862 4.466-11.382.048L.875 37.958c-2.746-4.814 1.371-10.646 6.827-9.67l120.385 21.517a6.537 6.537 0 0 0 2.322-.004l117.867-21.483c5.438-.991 9.574 4.796 6.877 9.62Z"></path><path fill="url(#IconifyId1813088fe1fbc01fb467)" d="M185.432.063L96.44 17.501a3.268 3.268 0 0 0-2.634 3.014l-5.474 92.456a3.268 3.268 0 0 0 3.997 3.378l24.777-5.718c2.318-.535 4.413 1.507 3.936 3.838l-7.361 36.047c-.495 2.426 1.782 4.5 4.151 3.78l15.304-4.649c2.372-.72 4.652 1.36 4.15 3.788l-11.698 56.621c-.732 3.542 3.979 5.473 5.943 2.437l1.313-2.028l72.516-144.72c1.215-2.423-.88-5.186-3.54-4.672l-25.505 4.922c-2.396.462-4.435-1.77-3.759-4.114l16.646-57.705c.677-2.35-1.37-4.583-3.769-4.113Z"></path></svg>`;
        await fs.outputFile(
          path.join(frontendDir, 'public', 'vite.svg'),
          viteSvg
        );

      });

      // ─── Step 5: Install frontend dependencies ─────────────
      logger.step(5, TOTAL_STEPS, 'Installing frontend dependencies...');

      await withSpinner('Installing frontend packages...', async () => {
        execSync(`${installCmd} --legacy-peer-deps`, {
          cwd: frontendDir,
          stdio: 'pipe',
        });
      });

      // ─── Step 6: Generate root files ────────────────────────
      logger.step(6, TOTAL_STEPS, 'Generating project documentation...');

      await withSpinner('Writing root files...', async () => {
        await fs.outputFile(
          path.join(rootDir, 'README.md'),
          rootReadmeTemplate(projectName)
        );
        await fs.outputFile(
          path.join(rootDir, '.gitignore'),
          rootGitignoreTemplate()
        );
      });

      // ─── Step 7: Initialize Git ─────────────────────────────
      if (initGit) {
        logger.step(7, TOTAL_STEPS, 'Initializing Git repository...');

        await withSpinner('Setting up Git...', async () => {
          try {
            execSync('git init', { cwd: rootDir, stdio: 'pipe' });
            execSync('git add -A', { cwd: rootDir, stdio: 'pipe' });
            execSync('git commit -m "Initial commit — scaffolded by mern-vault"', {
              cwd: rootDir,
              stdio: 'pipe',
            });
          } catch {
            // Git might not be installed — non-critical
          }
        });
      } else {
        logger.step(7, TOTAL_STEPS, 'Skipping Git initialization');
      }

      // ─── Success Output ─────────────────────────────────────
      logger.blank();
      logger.divider();
      logger.blank();
      logger.success(`🎉 Project "${projectName}" scaffolded successfully!`);
      logger.blank();
      logger.title('Next Steps:');
      logger.blank();
      logger.highlight('Start the backend:');
      logger.command(`cd ${projectName}/backend`);
      logger.command('cp .env.example .env');
      logger.command('# Edit .env with your MongoDB URI & JWT secret');
      logger.command(`${packageManager === 'npm' ? 'npm run' : packageManager} dev`);
      logger.blank();
      logger.highlight('Start the frontend:');
      logger.command(`cd ${projectName}/frontend`);
      logger.command(`${packageManager === 'npm' ? 'npm run' : packageManager} dev`);
      logger.blank();
      logger.divider();
      logger.info('Happy coding! 🚀');
      logger.blank();
    } catch (error) {
      logger.blank();
      logger.error(`Scaffolding failed: ${error.message}`);

      // Attempt cleanup
      if (error.projectDir && (await fs.pathExists(error.projectDir))) {
        logger.warn('Cleaning up partial scaffolding...');
        await fs.remove(error.projectDir);
      }

      process.exit(1);
    }
  });

program.parse(process.argv);
