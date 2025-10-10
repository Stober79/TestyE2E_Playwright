# TestyE2E_Playwright

Projekt automatyzacji testów E2E w Playwright dla stron:
- [https://practicetestautomation.com/practice-test-login/](https://practicetestautomation.com/practice-test-login/)
- [https://demoqa.com/automation-practice-form](https://demoqa.com/automation-practice-form)

## 📦 Wymagania
- Node.js (v18+)
- Playwright (`@playwright/test`)
- VS Code + Playwright Test extension

## ⚙️ Uruchamianie testów

Zainstaluj zależności:
```bash
npm install

Uruchom testy:

npx playwright test


Uruchom testy tylko w Chrome:

npx playwright test --project=chromium


Uruchom testy w trybie headed (z widoczną przeglądarką):

npx playwright test --headed

📱 Testy mobilne

Projekt zawiera również test w widoku mobilnym (tryb Mobile Chrome).

🧱 Struktura projektu
tests/
 ├── pages/
 │    ├── loginPage.ts
 │    ├── formPage.ts
 ├── login.spec.ts
 ├── form.spec.ts
 ├── api.spec.ts
 ├── mobile.spec.ts
global-setup.ts
playwright.config.ts

🧪 Zawartość

Testy E2E (logowanie, formularz)

Testy API

Konfiguracja dla Chrome i Firefox

Równoległe uruchamianie (4 workers)

Raport HTML ze screenshotami, video i trace tylko w przypadku błędu

Global setup (np. logowanie, cookies)

🚀 Uruchomienie raportu

Po wykonaniu testów:

npx playwright show-report