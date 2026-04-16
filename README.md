# 🏦 CBOI Merchant Portal

<!-- ![CBOI Merchant Portal Banner](./public/banner.png) -->

A high-performance, secure, and modern merchant portal built for **Central Bank of India**. This application empowers merchants to manage their transactions, QR codes, and soundbox settings with an enterprise-grade interface.

---

## 🚀 Built With

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-FFB900?style=for-the-badge&logo=lucide&logoColor=black)

---

## ✨ Key Features

- **🔐 Enterprise Security**: Integrated OIDC (OpenID Connect) via Authentik for secure single sign-on (SSO).
- **🛡️ AES-256 Encryption**: All sensitive API payloads are encrypted on the client side before transmission.
- **📊 Real-time Dashboard**: Overview of transaction statistics and merchant health.
- **📜 Transaction Reports**: Advanced filtering and export functionality for all merchant transactions.
- **🖼️ QR Management**: View, manage, and download store-specific QR codes.
- **🔊 Soundbox Control**: Update language settings and manage audio notifications for soundbox devices.
- **📱 Responsive Design**: Fully responsive UI tailored for both desktop and mobile devices.

---

## 🛠️ Project Structure

```text
src/
├── assets/          # Static assets (logos, icons)
├── auth/            # OIDC/SSO configuration and management
├── components/      # Reusable UI components
├── config/          # Global application configuration
├── constants/       # Immutable strings and fixed values
├── context/         # React Context providers (VPA selection, etc.)
├── hooks/           # Custom React hooks (useVpa, etc.)
├── layouts/         # Page layouts including AppLayout and Sidebar
├── lib/             # Core utilities and encryption logic (crypto.ts)
├── pages/           # Feature-specific page components
│   ├── Home/              # Merchant Dashboard
│   ├── TransactionReports/ # Data tables and exports
│   ├── QrDetails/          # QR code visualizer
│   └── LanguageUpdate/     # Soundbox configuration
├── router/          # Application routing system
├── services/        # API clients (Axios) with encryption interceptors
├── styles/          # Modern CSS and Tailwind globals
└── types/           # Global TypeScript interfaces
```

---

## 🚦 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher
- **Browser**: Modern browser with ES module support

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd react_js_training_final_assesment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Copy the example environment file and update the variables:
   ```bash
   cp .env.example .env
   ```
   *Note: Ensure `VITE_PAYLOAD_ENCRYPTION_KEY` and `VITE_API_PASS_KEY` match the backend configuration.*

### Development

Run the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

### Production Build

Create an optimized consumption-ready bundle:
```bash
npm run build
```

---

## 🔒 Security Implementation

### Payload Encryption
The application uses a custom Axios interceptor to encrypt outgoing payloads. This ensures that even in transit, merchant data remains confidential.
- **Algorithm**: AES-256-CBC
- **Library**: `crypto-js`

### Authentication Flow
We use `oidc-client-ts` to handle the PKCE authentication flow with our identity provider. This ensures a secure login experience without storing credentials locally.

---

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

*Internal Project - All Rights Reserved*

---
© 2026 Alok Sahoo - React Training Final Assessment