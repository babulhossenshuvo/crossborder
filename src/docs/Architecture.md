# Cross-Border ERP Architecture Documentation

## 🏗️ Micro-Module Architecture
This platform follows a **Domain-Driven Module Pattern**, designed for high scalability and team-parallel development. Each module acts as a self-contained unit managing its own state, components, and logic.

### 📂 Directory Structure
- `src/modules/AuthManagement`: Identity & Access Management (IAM).
- `src/modules/Dashboard`: Global Command Center & System Health.
- `src/modules/ProductSourcing`: Integration with 1688/AliExpress Sync Engine.
- `src/modules/WarehouseManagement`: Cross-border WMS (China / BD).
- `src/modules/LogisticsManagement`: Pipeline manifests, CBM calculators, and tracking.
- `src/modules/MerchantManagement`: CRM, Wallet systems, and API key management.
- `src/modules/OrderFulfillment`: Order lifecycle, courier dispatch, and RTO.
- `src/modules/Common`: Shared design system, UI primitive components, and global hooks.

### 🚀 Scalability Principles
1. **Isolation**: Modules do not import from each other directly. Shared logic resides in `src/modules/Common`.
2. **Global State**: Global settings (exchange rates, user sessions) are managed via Zustand in a central store, while module-specific state is localized.
3. **Data Density**: UI components are built for high-density data viewing using TanStack Table and optimized Recharts.
4. **Resiliency**: The "Global Dashboard" monitors the health of all micro-modules and third-party integrations (Couriers, Payment Gateways).

## ⚙️ Core Services
- **Sync Engine**: High-concurrency scraper for Chinese marketplaces.
- **Logistics Pipeline**: Real-time multi-node tracking (GZ -> SZ -> HK -> CG -> DH).
- **Wallet Service**: Automated credit systems for B2B dropshippers.
