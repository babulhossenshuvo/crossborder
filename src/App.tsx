import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminLayout } from './layouts/AdminLayout';
import { GlobalDashboard } from './modules/Dashboard/GlobalDashboard';
import { ProductSync } from './modules/ProductSourcing/ProductSync';
import { WMS } from './modules/WarehouseManagement/WMS';
import { LogisticsPipeline } from './modules/LogisticsManagement/LogisticsPipeline';
import { PartnerPortal } from './modules/MerchantManagement/PartnerPortal';
import { FulfillmentHub } from './modules/OrderFulfillment/FulfillmentHub';
import { PlatformConfig } from './modules/Settings/PlatformConfig';
import { LoginPage } from './modules/AuthManagement/LoginPage';
import { SystemDocs } from './modules/Common/components/SystemDocs';
import { BusinessSetup } from './modules/BusinessManagement/BusinessSetup';
import { SupportTicket } from './modules/SupportTicket/SupportTicket';
import { DispatchManagement } from './modules/DispatchManagement/DispatchManagement';
import { DropshipperLogin } from './modules/AuthManagement/DropshipperLogin';
// Website pages removed
import { AffiliateManagement } from './modules/AffiliateManagement/AffiliateManagement';
import { DeveloperAPI } from './modules/DeveloperAPI/DeveloperAPI';
import { DropshipperLayout } from './layouts/DropshipperLayout';
import { DropshipperDashboard } from './modules/Dropshipper/Dashboard/DropshipperDashboard';
import { StoreConnect } from './modules/Dropshipper/StoreManagement/StoreConnect';
import { ImportHub } from './modules/Dropshipper/ProductSourcing/ImportHub';
import { MyOrders } from './modules/Dropshipper/OrderManagement/MyOrders';
import { WalletFinance } from './modules/Dropshipper/Finance/WalletFinance';
import { ProductCatalog } from './modules/Dropshipper/ProductManagement/ProductCatalog';
import { CourierSettings } from './modules/Dropshipper/Settings/CourierSettings';
import { APISettings } from './modules/Dropshipper/Settings/APISettings';

import { SourcingManagement } from './modules/Dropshipper/ProductSourcing/SourcingManagement';
import { DropshipperList } from './modules/DropshipperNetwork/DropshipperList';
import { GlobalFinance } from './modules/Finance/GlobalFinance';
import { DropshipperSettings } from './modules/Dropshipper/Settings/Settings';

// Simple Placeholder for new routes
const Placeholder = ({ title }: { title: string }) => (
  <div className="animate-fade-in card">
    <h2 style={{ marginBottom: '1rem' }}>{title}</h2>
    <p style={{ color: 'var(--text-secondary)' }}>This module is currently indexing billion-scale data entities. Interface initialization in progress...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Dropshipper Login */}
        <Route path="/dropship/login" element={<DropshipperLogin />} />

        {/* Auth Route */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<GlobalDashboard />} />
          <Route path="products" element={<ProductSync />} />
          <Route path="wms" element={<WMS />} />
          <Route path="logistics" element={<LogisticsPipeline />} />
          <Route path="merchants" element={<PartnerPortal />} />
          <Route path="fulfillment" element={<FulfillmentHub />} />
          <Route path="settings" element={<PlatformConfig />} />
          <Route path="docs" element={<SystemDocs />} />

          {/* New Routes */}
          <Route path="dropshippers" element={<DropshipperList />} />
          <Route path="customers" element={<Placeholder title="Customer CRM" />} />
          <Route path="finance" element={<GlobalFinance />} />
          <Route path="reports" element={<Placeholder title="Growth Reports" />} />
          <Route path="business-setup" element={<BusinessSetup />} />
          <Route path="staff" element={<Placeholder title="Staff & RBAC" />} />
          <Route path="marketing" element={<Placeholder title="Marketing & SMS" />} />
          <Route path="media" element={<Placeholder title="Media Library" />} />
          <Route path="support" element={<SupportTicket />} />
          <Route path="dispatch" element={<DispatchManagement />} />
          <Route path="affiliates" element={<AffiliateManagement />} />
          <Route path="developer-api" element={<DeveloperAPI />} />
        </Route>

        {/* Dropshipper Portal Routes */}
        <Route path="/dropshipper" element={<DropshipperLayout />}>
          <Route index element={<DropshipperDashboard />} />
          <Route path="stores" element={<StoreConnect />} />
          <Route path="products" element={<ProductCatalog />} />
          <Route path="import" element={<ImportHub />} />
          <Route path="sourcing-manager" element={<SourcingManagement />} />
          <Route path="orders" element={<MyOrders />} />
          <Route path="couriers" element={<CourierSettings />} />
          <Route path="api" element={<APISettings />} />
          <Route path="wallet" element={<WalletFinance />} />
          <Route path="settings" element={<DropshipperSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
