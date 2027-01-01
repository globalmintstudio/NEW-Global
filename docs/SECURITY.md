# Security baseline

- Never commit passwords, API tokens, private keys, signing files, or production credentials.
- Store deployment secrets in GitHub Actions Secrets or the selected provider's secret manager.
- Enforce authorization on the server; hiding a button in the app is not access control.
- Use least-privilege roles and require stronger verification for administrators.
- Do not store payment-card data directly.
- Keep real-money investment, securities, custody, and investor onboarding disabled until legal and regulatory approval is documented.
- Use synthetic data in development and testing.
- Define privacy, retention, deletion, backup, and incident-response procedures before public launch.
