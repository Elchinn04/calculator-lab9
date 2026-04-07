# Calculator App with Automated Testing

A simple calculator built with Next.js 15 and tested with Cypress E2E tests. Includes GitHub Actions CI/CD workflow.

## Features

- ✅ Basic arithmetic operations: +, -, *, /
- ✅ Digits 0-9
- ✅ Clear (C) button
- ✅ Equals (=) button for calculation
- ✅ Read-only display field
- ✅ Scientific notation support (E button) - added in feature branch
- ✅ Automated E2E testing with Cypress
- ✅ GitHub Actions CI/CD pipeline

## Setup

### Install Dependencies

```bash
npm install
```

## Running the Application

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Testing

### Run Cypress Tests Interactively

First, start the dev server:

```bash
npm run dev
```

Then in another terminal:

```bash
npm run cypress
```

### Run Cypress Tests in Headless Mode

```bash
npm run cypress:headless
```

## Cypress Tests

The test suite (`cypress/e2e/spec.cy.js`) includes 4 tests:

1. ✅ **Addition Test**: 5 + 3 = 8
2. ✅ **Subtraction Test**: 10 - 4 = 6
3. ✅ **Multiplication Test**: 6 * 7 = 42
4. ✅ **Division Test**: 15 / 3 = 5

Each test:
- Clicks the appropriate number and operator buttons
- Clicks the equals button
- Verifies the display shows the correct result

## GitHub Setup

### 1. Create a Repository

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. GitHub Actions

The workflow file `.github/workflows/ci.yaml` automatically:
- ✅ Runs on every push to main/master
- ✅ Runs on every pull request
- ✅ Installs dependencies
- ✅ Builds the Next.js app
- ✅ Starts the server
- ✅ Runs Cypress E2E tests

You can view the workflow runs in the **Actions** tab of your GitHub repository.

## Adding the E Button Feature

### Step 1: Create Feature Branch

```bash
git checkout -b add-e-button
```

### Step 2: Update Calculator Component

Replace the contents of `components/Calculator.js` with `components/Calculator-with-E.js`:

```bash
cp components/Calculator-with-E.js components/Calculator.js
```

### Step 3: Update Styles

Replace the contents of `styles/globals.css` with `styles/globals-with-E.css`:

```bash
cp styles/globals-with-E.css styles/globals.css
```

### Step 4: Commit and Push

```bash
git add .
git commit -m "Add E button for scientific notation"
git push origin add-e-button
```

### Step 5: Create Pull Request

1. Go to your GitHub repository
2. Click "Pull requests" → "New pull request"
3. Select `add-e-button` as the source branch
4. Click "Create pull request"
5. Wait for tests to pass ✅
6. Click "Merge pull request"

### Step 6: Update Local Main Branch

```bash
git checkout main
git pull origin main
```

## Testing Scientific Notation (E Button)

After adding the E button, you can test scientific notation:

- `5E3` = 5000 (5 × 10³)
- `2E2` = 200 (2 × 10²)
- `1E-2` = 0.01 (1 × 10⁻²)

## Project Structure

```
calculator-lab/
├── .github/
│   └── workflows/
│       └── ci.yaml              # GitHub Actions workflow
├── components/
│   ├── Calculator.js            # Main calculator component
│   ├── Calculator-with-E.js     # Calculator with E button (for feature branch)
├── cypress/
│   ├── e2e/
│   │   └── spec.cy.js          # E2E test suite
│   ├── support/
│   │   ├── commands.js
│   │   └── e2e.js
│   └── fixtures/
├── pages/
│   ├── _app.js                 # Next.js app wrapper
│   └── index.js                # Home page with Calculator
├── styles/
│   ├── globals.css             # Main styles
│   └── globals-with-E.css      # Updated styles for E button
├── cypress.config.js           # Cypress configuration
├── next.config.mjs             # Next.js configuration
├── package.json
└── README.md
```

## How It Works

### Calculator Component

The calculator uses React state to manage the display:

```javascript
const [display, setDisplay] = useState('0');
```

**Button Click**: Appends the value to the display
```javascript
function handleButtonClick(value) {
  if (display === '0') {
    setDisplay(value);
  } else {
    setDisplay(display + value);
  }
}
```

**Clear Button**: Resets display to '0'
```javascript
function handleClear() {
  setDisplay('0');
}
```

**Equals Button**: Evaluates the expression
```javascript
function handleEquals() {
  try {
    const result = eval(display);
    setDisplay(String(result));
  } catch (error) {
    setDisplay('Error');
  }
}
```

### Cypress Tests

Each test follows the same pattern:

1. Visit the home page
2. Click number/operator buttons using `data-testid` attributes
3. Click equals button
4. Assert the display value matches expected result

Example:
```javascript
it('Addition: 5 + 3 = 8', () => {
  cy.get('[data-testid="btn-5"]').click();
  cy.get('[data-testid="btn-add"]').click();
  cy.get('[data-testid="btn-3"]').click();
  cy.get('[data-testid="btn-equals"]').click();
  cy.get('[data-testid="display"]').should('have.value', '8');
});
```

### GitHub Actions Workflow

The CI pipeline:

1. **Checkout**: Gets the code from the repository
2. **Setup Node**: Installs Node.js 18
3. **Install**: Runs `npm install`
4. **Build**: Runs `npm run build`
5. **Start Server**: Runs `npm start` in background
6. **Wait**: Ensures server is ready on port 3000
7. **Test**: Runs Cypress tests in headless mode

## Troubleshooting

**Tests fail locally:**
- Ensure dev server is running on `http://localhost:3000`
- Clear browser cache
- Try `npm run cypress:headless` to see detailed errors

**GitHub Actions fail:**
- Check the Actions tab for error logs
- Ensure all dependencies are in `package.json`
- Verify the workflow file syntax

**Calculator doesn't work:**
- Check browser console for errors
- Ensure all buttons have correct `onClick` handlers
- Verify `eval()` is working (not blocked by CSP)

## Development Workflow

1. Make changes to code
2. Test locally with `npm run dev`
3. Run Cypress tests locally
4. Commit and push to GitHub
5. GitHub Actions runs tests automatically
6. If tests pass ✅, merge to main

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run cypress` | Open Cypress interactive mode |
| `npm run cypress:headless` | Run Cypress in terminal |

---

Built with Next.js 15, React 19, and Cypress 14.
