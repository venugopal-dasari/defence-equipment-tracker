# Indian Defence Equipment Management System

A comprehensive React-based web application for managing and tracking military equipment inventory for the Indian Armed Forces.

## 🎯 Project Overview

This system provides a centralized platform for tracking, monitoring, and managing military equipment across various units of the Indian Armed Forces. It includes detailed information about weapons, vehicles, missile systems, and other defense equipment.

## 🚀 Features

### Equipment Management
- **Main Battle Tanks**: Arjun MBT, T-90 Bhishma
- **APCs/IFVs**: BMP-2 Sarath, NAMICA
- **Missile Platforms**: Pinaka MBRL, Akash SAM, S-400
- **Infantry Weapons**: INSAS, AK-203, M4 Carbine, Glock 17
- **Vehicles**: Tata MPV, Mahindra Marksman, Kalyani M4
- **Engineering Equipment**: Bridge Layer Tanks, Armored Recovery Vehicles

### Military Units Covered
- Special Forces (Para SF)
- Rashtriya Rifles
- Border Security Forces (BSF)
- Assam Rifles
- Gorkha Regiment
- Rajput Regiments
- NSG Commando
- CRPF
- Marcos
- Cobra

### Status Tracking
- **Operational**: Equipment currently in service
- **Under Maintenance**: Equipment undergoing maintenance
- **Being Phased Out**: Equipment being replaced
- **Retired**: Decommissioned equipment

### Geographic Distribution
- **Operational Locations**: Jammu & Kashmir, Ladakh
- **Maintenance Facilities**: Delhi, Jabalpur, Bangalore, Pune, Ludhiana

## 🛠️ Technology Stack

- **Frontend**: React.js, React Router, Context API, Create React App
- **Backend**: Node.js, Express.js, RESTful APIs
- **State Management**: Context API with remote data fetching
- **Styling**: CSS3 with military-themed design
- **Utilities**: UUID for IDs, CORS for cross-origin requests

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/defence-project.git
   cd defence-project
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Run the backend API**
   ```bash
   npm run dev
   ```
   The backend runs on `http://localhost:5000`.

4. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

5. **Start the frontend**
   ```bash
   npm start
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`. The app will automatically consume the backend API (`http://localhost:5000/api`). If the API is unavailable, it falls back to bundled demo data.

## 🏗️ Project Structure

```
backend/
├── data/
│   └── equipmentData.js     # Seed data for the API
└── src/
    └── server.js            # Express server with REST endpoints

frontend/
├── public/                  # Static assets and images
├── src/
│   ├── pages/               # React components for different pages
│   ├── EquipmentContext.js  # Context for state management + API calls
│   ├── equipmentData.js     # Bundled fallback data
│   └── utils/               # Helper utilities
└── package.json             # Frontend dependencies and scripts
```

## 🎨 Key Features

### Dashboard
- Real-time equipment statistics
- Health monitoring with pie charts
- Recent activity tracking
- Quick access to different sections

### Equipment Management
- Comprehensive equipment database
- Status tracking and updates
- Location-based filtering
- Unit-wise equipment allocation

### Reports & Analytics
- Equipment health reports
- Maintenance schedules
- Operational status overview
- Export functionality (CSV)

### User Interface
- Military-themed design
- Responsive layout
- Interactive navigation
- Professional styling with Indian Army branding

## 🔧 Available Scripts

### Backend
- `npm start` – Runs the API once
- `npm run dev` – Runs the API with Nodemon (auto-restart)

### Frontend
- `npm start` – Runs the app in development mode
- `npm test` – Launches the test runner
- `npm run build` – Builds the app for production
- `npm run eject` – Ejects from Create React App

> Optional: create `frontend/.env` with `REACT_APP_API_BASE_URL=<your-api-url>` if the backend runs on a different host/port.

## 🌐 Deployment

### GitHub Pages / Static Hosting
1. Build the project: `npm run build`
2. Deploy to GitHub Pages (or Netlify/Vercel) using the generated `build` folder
3. The frontend gracefully falls back to bundled demo data when it cannot reach the API
4. For full functionality, deploy the backend separately (Render, Railway, AWS, etc.) and set `REACT_APP_API_BASE_URL` to the hosted API URL

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Indian Armed Forces for inspiration
- React.js community for excellent documentation
- All contributors and supporters

## 📞 Contact

For any queries or suggestions, please open an issue on GitHub.

---

**कर्तव्यं शौर्यं धर्मः** - Duty, Valor, Righteousness 