# mern-vault

> 🔐 Production-ready, interactive CLI scaffolding utility for hardened MERN stack projects.

[![npm version](https://img.shields.io/npm/v/mern-vault.svg)](https://www.npmjs.com/package/mern-vault)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## What is mern-vault?

**mern-vault** is an enterprise-grade CLI tool that instantly scaffolds a complete, security-hardened MERN stack workspace. One command gives you a fully wired frontend and backend — ready for production.

## Quick Start

```bash
npx mern-vault my-project
```

Or install globally:

```bash
npm install -g mern-vault
mern-vault my-project
```

## What You Get

### Frontend (Vite + React + Tailwind CSS)
- ⚡ Vite 5 + React 18 with hot module replacement
- 🎨 Tailwind CSS 3 with dark mode support
- 🔐 Auth context with cookie session verification
- 🌓 Theme context with localStorage persistence
- 📡 Pre-configured Axios with 401 interceptors
- 🍯 SweetAlert2 wrapper utilities
- 🎯 Lucide React icons
- 📱 Fully responsive components & pages

### Backend (Express + MongoDB)
- 🛡 Helmet security headers
- 🚫 XSS-clean + mongo-sanitize
- ⏱ Rate limiting (global + strict auth)
- 🍪 JWT httpOnly cookie authentication
- 🔒 Bcrypt password hashing (12 rounds)
- 📊 MVC architecture with controllers
- 🔑 Password reset token system
- ⚠️ Centralized error handling

### Generated Pages
| Page | Description |
|------|-------------|
| Login | Email/password sign-in with validation |
| Register | Account creation with confirmations |
| Dashboard | User control panel with metric cards |
| Admin Dashboard | User management table with role toggling |
| Profile | Account info + password change modules |
| Forgot Password | Email-based reset link flow |
| Reset Password | Token-validated password reset |

## Interactive Setup

The CLI prompts you to configure:
- 📦 Package manager (npm / yarn / pnpm)
- 🎨 Tailwind CSS installation
- 🛡 Security packages
- 🗄 MongoDB connection type (Atlas / Local)
- 🔀 Git initialization

## Requirements

- Node.js >= 16.0.0
- npm, yarn, or pnpm

## License

MIT © [santheesh](https://github.com/santheesh)
