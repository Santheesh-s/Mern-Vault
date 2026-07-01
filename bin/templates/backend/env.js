// Backend environment and config file templates

export const envExampleTemplate = (mongoType) => {
  const mongoUri =
    mongoType === 'atlas'
      ? 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<dbname>?retryWrites=true&w=majority'
      : 'mongodb://localhost:27017/mern_vault_db';

  return `# ─── Server Configuration ──────────────────────────────────
PORT=5000
NODE_ENV=development

# ─── MongoDB Connection ───────────────────────────────────
MONGO_URI=${mongoUri}

# ─── JWT Configuration ────────────────────────────────────
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
COOKIE_EXPIRE=7

# ─── Client URL (CORS) ───────────────────────────────────
CLIENT_URL=http://localhost:5173

# ─── Email SMTP / Reset Password Configuration ────────────
# Frontend reset password URL base (e.g. http://localhost:5173/reset-password)
PASSWORD_RESET_URL=http://localhost:5173/reset-password

# SMTP Server credentials (e.g. for Gmail, Mailtrap, SendGrid, etc.)
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_smtp_username
SMTP_PASS=your_smtp_password
SMTP_FROM_NAME=MERN Vault Security
SMTP_FROM_EMAIL=security@vault.com
`;
};

export const backendGitignoreTemplate = () => `# Dependencies
node_modules/

# Environment
.env

# Logs
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
`;

export const backendPackageJsonTemplate = (projectName) => `{
  "name": "${projectName}-backend",
  "version": "1.0.0",
  "description": "Production-secure Express + MongoDB API for ${projectName}",
  "type": "module",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "keywords": [],
  "author": "",
  "license": "MIT"
}
`;
