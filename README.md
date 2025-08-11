# Traffic Monitoring Dashboard

A comprehensive, real-time traffic monitoring dashboard that displays vehicle classification, traffic analysis, and speed monitoring for traffic management systems.

## Features

### 🚗 Vehicle Classification
- **Class 1**: Cars (🚗)
- **Class 2**: Pickup/Utility vehicles (🚙)
- **Class 3**: Small Trucks (🚐)
- **Class 4**: Big Trucks (🚛)
- **Class 5**: Buses (🚌)
- **Class 6**: Motorcycles (🏍️)

### 📊 Traffic Analytics
- **Total Average Traffic Count**: Real-time total vehicle count with hourly rate projection
- **Vehicle Count by Type**: Interactive doughnut chart showing distribution of vehicle types
- **Level of Service (LOS)**: Grade A-F system showing traffic flow quality with metrics:
  - Average Speed (km/h)
  - Density (vehicles/km)
  - Total Volume (vehicles/hour)

### 🚦 Speed Analysis
- **Speed Distribution**: Percentage breakdown of:
  - Overspeeding vehicles (⚡)
  - Underspeeding vehicles (🐌)
  - Normal speed vehicles (✅)
- **Speed History**: Line chart showing average speed trends over the last 30 minutes

### ⚡ Real-time Updates
- Data refreshes every 30 seconds
- Speed history updates every 2 minutes
- Live data indicators with visual feedback

## Level of Service Grading

| Grade | Description | Speed Range | Color |
|-------|-------------|-------------|-------|
| A | Free Flow | 55+ km/h | Green |
| B | Reasonably Free Flow | 45-54 km/h | Light Green |
| C | Stable Flow | 35-44 km/h | Orange |
| D | Approaching Unstable | 25-34 km/h | Dark Orange |
| E | Unstable Flow | 15-24 km/h | Red |
| F | Forced Flow | <15 km/h | Dark Red |

## File Structure

```
traffic_dashboard/
├── index.html          # Main dashboard HTML
├── dashboard.css       # Styling and responsive design
├── dashboard.js        # JavaScript logic and data visualization
└── README.md          # This documentation
```

## How to Use

1. **Open the Dashboard**: Simply open `index.html` in any modern web browser
2. **View Real-time Data**: The dashboard automatically generates and updates sample traffic data
3. **Interactive Elements**: 
   - Click on vehicle class cards to see detailed information
   - Hover over charts for detailed tooltips
   - Press F5 or Ctrl+R to manually refresh data

## Technical Details

### Dependencies
- **Chart.js**: For interactive charts and visualizations
- **Modern Browser**: Supports ES6+ features

### Data Simulation
The dashboard includes intelligent data simulation that:
- Adjusts traffic patterns based on time of day
- Increases vehicle counts during rush hours (7-9 AM, 5-7 PM)
- Provides realistic speed distributions
- Simulates appropriate Level of Service conditions

### Responsive Design
- **Desktop**: Full grid layout with all features visible
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Stacked layout for small screens

## Customization

### Adding Real Data
To integrate with real traffic sensors, modify the `generateSampleData()` method in `dashboard.js` to fetch data from your traffic monitoring API.

### Styling
Customize colors, fonts, and layout by editing `dashboard.css`. The design uses CSS Grid and Flexbox for responsive layouts.

### Additional Features
The modular JavaScript structure makes it easy to add new features like:
- Historical data analysis
- Alert systems
- Export functionality
- Multi-location monitoring

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance
- Optimized for real-time updates
- Efficient chart animations
- Minimal memory footprint
- Responsive design for all screen sizes

---

*This dashboard is designed for traffic management professionals and can be easily integrated into existing traffic monitoring systems.*




