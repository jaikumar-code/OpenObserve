# Automation Framework (Playwright + Python API)

A pragmatic automation starter: **Playwright (TypeScript)** for Web UI with **Page Object Model**, and **Pytest (Python)** for API tests.  
Includes **HTML + Allure reporting** and **VS Code debugging**.

---

## Prerequisites
- Node.js 18+
- Python 3.9+
- (Optional) Allure commandline for rich reports

---

## Install

### 1) UI (Playwright)
```bash
# in project root
npm install
npx playwright install --with-deps
```

### 2) API (Python)
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
```

---

## Run Tests

### UI
```bash
# all UI tests
npm run test:ui

# headed / debug mode
npm run test:ui:headed
npm run test:ui:debug
```

### API
```bash
pytest -v tests/api --alluredir=reports/allure-results
```

---

## Reports

### Playwright HTML
```bash
npm run report:ui
```

### Allure (UI + API both generate results to reports/allure-results)
```bash
# Generate and open (requires allure installed locally)
npm run report:allure
```

---

## VS Code Debug

- **Debug Playwright Tests** (Chromium, headed)
- **Debug Pytest** (API tests)

Open the **Run and Debug** panel and pick a configuration.

---

## Environment / Config

- Base URL for UI is configured in `playwright.config.ts` via `use.baseURL`.
- For the API tests, set `BASE_URL` and `AUTH_TOKEN` via environment variables or `.env` (optional).

```bash
# Example
export BASE_URL="http://localhost:5080/api"
export AUTH_TOKEN="31dZGYfeZgHdRyL0iIbY7kyMUbF"
```

---

## Notes for the Assignment

- Web test case flow implemented in `tests/web/dashboard.spec.ts` and `pages/DashboardPage.ts`:
  - Create a dashboard with **Line chart**
  - Edit dashboard to **Connect Null Values**
  - If more than 5 series, expect an **Others** series
  - Add basic **validations**
- API test flow implemented in `tests/api/test_search_api.py`:
  - Authenticate (token header)
  - Invoke `/_search`
  - Validate status and non-empty result

> Selectors are intentionally written with clear placeholders and comments so you can align with your app's actual DOM.

---

## Project Layout
```
automation-framework/
  ├─ pages/               # Page Objects (Playwright)
  ├─ tests/
  │  ├─ web/              # UI tests
  │  └─ api/              # API tests (pytest)
  ├─ utils/               # Shared utils (logger, API client)
  ├─ reports/             # HTML + Allure
  ├─ .vscode/             # Debug configs
  ├─ playwright.config.ts
  ├─ package.json
  ├─ tsconfig.json
  ├─ requirements.txt
  └─ pytest.ini
```