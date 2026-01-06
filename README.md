# WETP - Women-Centric Equity and Transparency Platform

A comprehensive SaaS platform designed to support women's empowerment by embedding fairness and transparency directly into how institutions operate. WETP provides data-driven, accountability-focused solutions for both private and government agencies.

## 🎯 Platform Overview

WETP stands on three interconnected modules:

1. **Transparency & Accountability in Workplace** - Monitor pay gaps, promotion patterns, and detect bias in evaluations
2. **Women's Growth, Safety & Support** - Safe route mapping, anonymous reporting, and growth tracking
3. **Government & Public Transparency Dashboard** - Track fund allocation, scheme utilization, and ensure public accountability

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd wetp
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
wetp/
├── public/          # Static files
├── src/
│   ├── components/  # Reusable components
│   │   ├── Layout.js
│   │   ├── Layout.css
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── pages/       # Page components
│   │   ├── Dashboard.js
│   │   ├── Dashboard.css
│   │   ├── WorkplaceTransparency.js
│   │   ├── WorkplaceTransparency.css
│   │   ├── SafetySupport.js
│   │   ├── SafetySupport.css
│   │   ├── GovernmentTransparency.js
│   │   └── GovernmentTransparency.css
│   ├── App.js       # Main app component with routing
│   ├── App.css      # Global app styles
│   └── index.js     # Entry point
└── package.json
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.3
- **Routing**: React Router DOM 6.20.0
- **Charts**: Recharts 2.10.3
- **Styling**: CSS3 with modern gradients and animations

## ✨ Features

### Workplace Transparency Module
- Pay gap analysis by department
- Promotion pattern tracking
- AI-driven bias detection
- Evaluation score distribution
- Contest decision functionality

### Safety & Support Module
- Campus safety route finder
- Anonymous safety reporting
- Support resources (counseling, legal, emergency)
- Leadership participation tracking
- Growth metrics monitoring

### Government Transparency Module
- Real-time fund allocation tracking
- Scheme utilization monitoring
- Tamper-proof audit trails
- Public access dashboards
- RTI request submission

## 🎨 Design Features

- Modern, responsive UI with gradient themes
- Smooth animations and transitions
- Mobile-friendly design
- Accessible color schemes
- Interactive data visualizations

## 📊 Data Visualization

The platform uses Recharts for:
- Bar charts (pay gaps, fund allocation)
- Line charts (trends over time)
- Pie charts (distribution analysis)
- Custom progress bars and indicators

## 🔒 Privacy & Security

- Anonymous reporting system
- Anonymized data display
- Secure data handling (ready for backend integration)
- Role-based access control (ready for implementation)

## 🚧 Next Steps

To connect to a backend:

1. Update API endpoints in each page component
2. Replace sample data with API calls
3. Implement authentication and authorization
4. Add real-time data updates
5. Integrate with mapping services for route finding

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🤝 Contributing

This is a frontend implementation of the WETP platform. Backend integration and API connections are ready to be implemented.

## 📄 License

This project is part of the WETP initiative for women's empowerment and transparency.

---

**Built with ❤️ for Women's Empowerment**
