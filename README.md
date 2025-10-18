# Playwright Test Project

This project contains automated tests using Playwright.

## Setup

1. First, you need to enable PowerShell script execution. Open PowerShell as Administrator and run:
   ```powershell
   Set-ExecutionPolicy RemoteSigned
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests:
  ```bash
  npm test
  ```

- Run tests in headed mode (with browser visible):
  ```bash
  npm run test:headed
  ```

- Run tests with UI mode:
  ```bash
  npm run test:ui
  ```

- View test report:
  ```bash
  npm run report
  ```

## Project Structure

- `/tests` - Contains all test files
- `playwright.config.ts` - Playwright configuration
- `package.json` - Project dependencies and scripts

## Writing Tests

Tests are written in TypeScript and located in the `/tests` directory. See `example.spec.ts` for a sample test.