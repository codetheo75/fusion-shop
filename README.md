# FusionShop - Modern E-Commerce Platform

A full-featured e-commerce platform built with **Vite + React**, featuring an autumn color theme, multi-vendor marketplace, and comprehensive admin control panel.

## 🎨 Features

### 🍂 Beautiful Autumn Theme
- Warm color palette (burnt orange, rust, burgundy, gold)
- Modern glassmorphism effects
- Smooth animations and transitions
- Fully responsive design

### 🛍️ Customer Features
- Email/password authentication
- Multi-step onboarding wizard
- Product browsing with search and filters
- Shopping cart with quantity management
- Multi-step checkout process
- Upgrade to vendor mode

### 🏪 Vendor Features
- Vendor dashboard with statistics
- Full product management (CRUD)
- Product listings with images, pricing, stock
- View vendor-specific analytics

### 👑 Admin Control Panel
- Platform statistics dashboard
- Vendor management (view, approve, delete)
- Product management (moderate all products)
- User management (change roles, manage accounts)
- Role-based access control

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd fusion-cluster

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

## 🔐 Default Accounts

### Admin Account
- **Email**: admin@fusionshop.com
- **Password**: admin123

### Test Vendor
Sign up as a customer, then upgrade to vendor mode from the user menu.

## 📁 Project Structure

```
fusion-cluster/
├── src/
│   ├── components/      # Reusable UI components
│   ├── contexts/        # React Context providers
│   ├── pages/          # Page components
│   ├── data/           # Mock data
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles & design system
├── public/             # Static assets
└── package.json        # Dependencies
```

## 🎯 Key Technologies

- **Vite** - Fast build tool
- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Context API** - State management
- **Vanilla CSS** - Custom styling with design tokens

## 🌟 Highlights

- **Autumn Color Theme**: Warm, inviting color scheme throughout
- **Role-Based System**: Customer, Vendor, and Admin roles with appropriate permissions
- **Multi-Vendor Marketplace**: Vendors can create and manage their own products
- **Admin Panel**: Full control over users, vendors, and products
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Design System**: Consistent design tokens, utilities, and components

## 📝 Features Breakdown

### Authentication System
- Email/password signup and login
- Password reset flow
- Role-based redirects
- Session persistence with localStorage

### Onboarding
- Welcome screen
- Profile setup with avatar generation
- Category selection
- Progress tracking

### Shopping Experience
- Product catalog with 12+ products
- Category filters (Electronics, Fashion, Sports, Home)
- Search functionality
- Sorting options (Price, Rating, Featured)
- Product detail pages
- Shopping cart
- Checkout flow

### Vendor Dashboard
- Sales statistics
- Product management
- Add/edit/delete products
- Stock management

### Admin Panel
- Platform overview
- Vendor management and approval
- Product moderation
- User role management

## 🔜 Future Enhancements

- Backend API integration
- Real payment processing (Stripe/PayPal)
- Order management system
- Email notifications
- Product reviews and ratings
- Advanced analytics
- Image upload functionality
- Multi-language support

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

Built with ❤️ using Vite + React
