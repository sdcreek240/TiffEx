# Security Architecture

**Version:** 0.1  
**Status:** Initial baseline

## Principles

- Apply least privilege to users, services, credentials, and database roles.
- Never commit secrets, API keys, broker credentials, certificates, or private configuration.
- Use encrypted transport across untrusted networks.
- Authenticate and authorise every service boundary.
- Separate development, test, and production credentials and environments.
- Record security-relevant actions, administrative changes, and trading actions in auditable logs.
- Restrict broker credentials and execution permissions to the minimum required.
- Treat the Ingestor as an untrusted network client even when it is physically located on the same machine.
- Define credential rotation, revocation, backup, and incident procedures before production use.

## Trading-specific controls

Live execution must be disabled by default during development. Paper trading and live trading credentials/configuration must be unmistakably separated. Emergency stop controls and risk limits must not depend solely on the frontend or a model.

Detailed threat modelling, authentication mechanism, secret management, network segmentation, and audit retention remain open.
