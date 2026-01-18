# Cross Border ERP System

A comprehensive Enterprise Resource Planning (ERP) system built with React, TypeScript, and Vite. This modern web application provides a complete solution for managing dropshipping operations, warehouses, logistics, finances, and more.

## 🚀 Features

### Core Modules
- **Dashboard** - Real-time analytics and KPI monitoring
- **Dropshipper Management** - Complete dropshipper portal with product sourcing, order management, and store integration
- **Warehouse Management** - Inventory tracking, stock management, and warehouse operations
- **Order Fulfillment** - End-to-end order processing and tracking
- **Logistics Management** - Shipping, delivery, and dispatch coordination
- **Finance** - Global financial overview, revenue tracking, and reporting
- **Merchant Management** - Merchant onboarding and management
- **Affiliate Management** - Affiliate program and commission tracking
- **Support Ticket** - Customer support and ticket management system
- **Developer API** - API documentation and integration tools
- **Settings** - System configuration and user preferences

### Technical Features
- ⚡ **Fast Development** - Built with Vite for lightning-fast HMR
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 📊 **Data Visualization** - Interactive charts with Recharts
- 🔐 **Type Safety** - Full TypeScript support
- 📱 **Responsive** - Mobile-first design approach
- 🎭 **Animations** - Smooth transitions with Framer Motion
- 📋 **Forms** - Robust form handling with React Hook Form and Zod validation
- 🗂️ **State Management** - Efficient state management with Zustand
- 🎯 **Routing** - Client-side routing with React Router

## 📦 Tech Stack

- **Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS (via tailwind-merge & clsx)
- **UI Components**: Custom components with Lucide React icons
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Tables**: TanStack React Table
- **Routing**: React Router DOM

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🏗️ Project Structure

```
web/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions deployment
├── public/                     # Static assets
├── src/
│   ├── assets/                 # Images, fonts, etc.
│   ├── docs/                   # Documentation files
│   ├── layouts/                # Layout components
│   │   ├── MainLayout.tsx      # Main app layout
│   │   └── WebsiteLayout.tsx   # Public website layout
│   ├── modules/                # Feature modules
│   │   ├── AffiliateManagement/
│   │   ├── AuthManagement/
│   │   ├── BusinessManagement/
│   │   ├── Common/             # Shared components
│   │   ├── Dashboard/
│   │   ├── DeveloperAPI/
│   │   ├── DispatchManagement/
│   │   ├── Dropshipper/
│   │   ├── DropshipperNetwork/
│   │   ├── Finance/
│   │   ├── LogisticsManagement/
│   │   ├── MerchantManagement/
│   │   ├── OrderFulfillment/
│   │   ├── ProductSourcing/
│   │   ├── Settings/
│   │   ├── SupportTicket/
│   │   └── WarehouseManagement/
│   ├── website/                # Public website components
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # App entry point
│   └── index.css               # Global styles
├── .gitignore
├── DEPLOY.md                   # Deployment guide
├── README.md                   # This file
├── package.json
├── tsconfig.json
├── vite.config.ts
└── eslint.config.js
```

## 🚀 Deployment

### GitHub Pages

This project is configured for automatic deployment to GitHub Pages using GitHub Actions.

1. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to Pages section
   - Set Source to "GitHub Actions"

2. **Push to main branch**
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

3. **Automatic deployment**
   - GitHub Actions will automatically build and deploy
   - Your site will be available at `https://<username>.github.io/<repo-name>/`

For detailed deployment instructions, see [DEPLOY.md](./DEPLOY.md)

### Other Platforms

- **Vercel**: Connect your GitHub repo and deploy with zero configuration
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **AWS S3**: Upload the `dist` folder to an S3 bucket with static hosting enabled

## 🔧 Configuration

### Base URL for Routing

If deploying to a subdirectory (like GitHub Pages), update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react()],
})
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_url
VITE_APP_NAME=JackPod ERP
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software. All rights reserved.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- React Team for the amazing framework
- Vite Team for the blazing fast build tool
- All contributors and open-source libraries used in this project

---

**Built with ❤️ using React + TypeScript + Vite**
# crossborder
