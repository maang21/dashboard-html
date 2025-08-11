// Traffic Dashboard JavaScript
class TrafficDashboard {
    constructor() {
        this.vehicleData = {
            class1: 0,  // Cars
            class2: 0,  // Pickup/Utility
            class3: 0,  // Small Truck
            class4: 0,  // Big Truck
            class5: 0,  // Bus
            class6: 0   // Motorcycle
        };
        
        this.speedHistory = [];
        this.interval15Data = [];
        this.vehicleTypeChart = null;
        this.speedHistoryChart = null;
        
        this.init();
    }
    
    init() {
        this.updateLastUpdated();
        this.generateSampleData();
        this.initCharts();
        this.updateAllDisplays();
        
        // Update data every 30 seconds
        setInterval(() => {
            this.generateSampleData();
            this.updateAllDisplays();
            this.updateLastUpdated();
        }, 30000);
        
        // Update speed history every 2 minutes
        setInterval(() => {
            this.updateSpeedHistory();
        }, 120000);
        
        // Update 15-minute interval data every 15 minutes
        setInterval(() => {
            this.update15MinuteData();
        }, 900000); // 15 minutes = 900000ms
        
        // Initialize with current 15-minute data
        this.update15MinuteData();
    }
    
    generateSampleData() {
        // Generate realistic traffic data
        const timeOfDay = new Date().getHours();
        const isRushHour = (timeOfDay >= 7 && timeOfDay <= 9) || (timeOfDay >= 17 && timeOfDay <= 19);
        const baseMultiplier = isRushHour ? 1.5 : 1;
        
        // Vehicle counts (simulate realistic distribution)
        this.vehicleData = {
            class1: Math.floor((Math.random() * 150 + 200) * baseMultiplier), // Cars (most common)
            class2: Math.floor((Math.random() * 40 + 30) * baseMultiplier),   // Pickup/Utility
            class3: Math.floor((Math.random() * 20 + 15) * baseMultiplier),   // Small Truck
            class4: Math.floor((Math.random() * 15 + 10) * baseMultiplier),   // Big Truck
            class5: Math.floor((Math.random() * 8 + 5) * baseMultiplier),     // Bus
            class6: Math.floor((Math.random() * 25 + 20) * baseMultiplier)    // Motorcycle
        };
    }
    
    updateLastUpdated() {
        const now = new Date();
        document.getElementById('lastUpdate').textContent = 
            now.toLocaleString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                month: 'short',
                day: 'numeric'
            });
    }
    
    updateVehicleClassification() {
        // Update individual class counts
        Object.keys(this.vehicleData).forEach(className => {
            const element = document.getElementById(`${className}-count`);
            if (element) {
                element.textContent = this.vehicleData[className].toLocaleString();
                element.classList.add('live-data');
                setTimeout(() => element.classList.remove('live-data'), 1000);
            }
        });
    }
    
    updateTrafficSummary() {
        const totalVehicles = Object.values(this.vehicleData).reduce((sum, count) => sum + count, 0);
        const averagePerHour = Math.floor(totalVehicles * (60 / 30)); // Extrapolate to hourly rate
        
        document.getElementById('totalTrafficCount').textContent = totalVehicles.toLocaleString();
        document.getElementById('averageRate').textContent = averagePerHour.toLocaleString();
        
        // Update vehicle type chart total
        document.getElementById('vehicleTypeTotal').textContent = totalVehicles.toLocaleString();
        
        // Update summary details
        this.updateSummaryDetails();
    }
    
    updateSummaryDetails() {
        const now = new Date();
        const currentHour = now.getHours();
        
        // Determine peak hour based on current time
        let peakHour = "8:00 AM";
        if (currentHour >= 7 && currentHour <= 9) {
            peakHour = "8:00 AM";
        } else if (currentHour >= 17 && currentHour <= 19) {
            peakHour = "6:00 PM";
        } else if (currentHour >= 11 && currentHour <= 13) {
            peakHour = "12:00 PM";
        }
        
        // Update last update time
        const lastUpdateTime = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        // Update DOM elements
        document.getElementById('peakHour').textContent = peakHour;
        document.getElementById('lastUpdateTime').textContent = lastUpdateTime;
    }
    
    updateLevelOfService() {
        const totalVehicles = Object.values(this.vehicleData).reduce((sum, count) => sum + count, 0);
        
        // Calculate realistic traffic metrics
        const baseSpeed = 60; // km/h
        const density = Math.min(totalVehicles / 10, 100); // vehicles per km
        const speedReduction = Math.min(density * 0.3, 45);
        const avgSpeed = Math.max(baseSpeed - speedReduction, 15);
        const volume = totalVehicles * 2; // vehicles per hour
        
        // Determine Level of Service grade
        let grade = 'A';
        let description = 'Free Flow';
        
        if (avgSpeed >= 55) {
            grade = 'A';
            description = 'Free Flow';
        } else if (avgSpeed >= 45) {
            grade = 'B';
            description = 'Reasonably Free Flow';
        } else if (avgSpeed >= 35) {
            grade = 'C';
            description = 'Stable Flow';
        } else if (avgSpeed >= 25) {
            grade = 'D';
            description = 'Approaching Unstable';
        } else if (avgSpeed >= 15) {
            grade = 'E';
            description = 'Unstable Flow';
        } else {
            grade = 'F';
            description = 'Forced Flow';
        }
        
        // Update display
        const gradeElement = document.getElementById('losGrade');
        gradeElement.textContent = grade;
        gradeElement.className = `grade-display grade-${grade}`;
        
        document.getElementById('losDescription').textContent = description;
        document.getElementById('avgSpeed').textContent = Math.round(avgSpeed);
        document.getElementById('density').textContent = Math.round(density);
        document.getElementById('totalVolume').textContent = volume.toLocaleString();
    }
    
    updateSpeedViolations() {
        const totalVehicles = Object.values(this.vehicleData).reduce((sum, count) => sum + count, 0);
        
        // Calculate speed distribution (simulate realistic percentages)
        const timeOfDay = new Date().getHours();
        const isRushHour = (timeOfDay >= 7 && timeOfDay <= 9) || (timeOfDay >= 17 && timeOfDay <= 19);
        
        let overspeedBase = 15;
        let underspeedBase = 10;
        
        if (isRushHour) {
            overspeedBase = 8;  // Less overspeeding during rush hour
            underspeedBase = 25; // More underspeeding during rush hour
        }
        
        const overspeedPercent = Math.max(0, overspeedBase + (Math.random() - 0.5) * 10);
        const safeSpeedPercent = Math.max(0, 100 - overspeedPercent - 5); // Most should be safe speed
        
        // Calculate actual car counts
        const overspeedCount = Math.floor(totalVehicles * (overspeedPercent / 100));
        const safeSpeedCount = Math.floor(totalVehicles * (safeSpeedPercent / 100));
        
        document.getElementById('overspeedCount').textContent = overspeedCount.toLocaleString();
        document.getElementById('overspeedPercentage').textContent = `${Math.round(overspeedPercent)}%`;
        document.getElementById('underspeedCount').textContent = safeSpeedCount.toLocaleString();
        document.getElementById('underspeedPercentage').textContent = `${Math.round(safeSpeedPercent)}%`;
    }
    
    update15MinuteData() {
        // Store current vehicle data as 15-minute interval data
        this.interval15Data = { ...this.vehicleData };
        
        // Add some variation to simulate 15-minute totals
        const multiplier = 0.8 + (Math.random() * 0.4); // 0.8 to 1.2 variation
        
        Object.keys(this.interval15Data).forEach(key => {
            this.interval15Data[key] = Math.floor(this.interval15Data[key] * multiplier);
        });
        
        this.update15MinuteDisplay();
    }
    
    update15MinuteDisplay() {
        if (!this.interval15Data || Object.keys(this.interval15Data).length === 0) {
            return;
        }
        
        const total15Min = Object.values(this.interval15Data).reduce((sum, count) => sum + count, 0);
        document.getElementById('interval15Total').textContent = total15Min.toLocaleString();
        
        // Update individual class counts for 15-minute interval
        Object.keys(this.interval15Data).forEach(className => {
            const element = document.getElementById(`interval15-${className}`);
            if (element) {
                element.textContent = this.interval15Data[className].toLocaleString();
            }
        });
    }
    
    updateSpeedHistory() {
        const now = new Date();
        const avgSpeed = 45 + (Math.random() - 0.5) * 20; // Random speed between 35-65 km/h
        
        this.speedHistory.push({
            time: now,
            speed: avgSpeed
        });
        
        // Keep only last 30 minutes of data (15 data points, one every 2 minutes)
        if (this.speedHistory.length > 15) {
            this.speedHistory.shift();
        }
        
        // Update current average speed display
        if (this.speedHistory.length > 0) {
            const currentAvg = this.speedHistory.reduce((sum, point) => sum + point.speed, 0) / this.speedHistory.length;
            document.getElementById('currentAvgSpeed').textContent = Math.round(currentAvg);
        }
        
        // Update chart
        this.updateSpeedHistoryChart();
    }
    
    initCharts() {
        this.initVehicleTypeChart();
        this.initSpeedHistoryChart();
        
        // Initialize with some sample speed history data
        for (let i = 14; i >= 0; i--) {
            const time = new Date();
            time.setMinutes(time.getMinutes() - (i * 2));
            this.speedHistory.push({
                time: time,
                speed: 45 + (Math.random() - 0.5) * 20
            });
        }
        
        this.updateSpeedHistoryChart();
    }
    
    initVehicleTypeChart() {
        const ctx = document.getElementById('vehicleTypeChart').getContext('2d');
        
        this.vehicleTypeChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Cars', 'Pickup/Utility', 'Small Truck', 'Big Truck', 'Bus', 'Motorcycle'],
                datasets: [{
                    data: Object.values(this.vehicleData),
                    backgroundColor: [
                        '#3498db', // Cars - Blue
                        '#2ecc71', // Pickup - Green
                        '#f39c12', // Small Truck - Orange
                        '#e74c3c', // Big Truck - Red
                        '#9b59b6', // Bus - Purple
                        '#1abc9c'  // Motorcycle - Teal
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label || '';
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((value / total) * 100).toFixed(1);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
    }
    
    initSpeedHistoryChart() {
        const ctx = document.getElementById('speedHistoryChart').getContext('2d');
        
        this.speedHistoryChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Average Speed (km/h)',
                    data: [],
                    borderColor: '#3498db',
                    backgroundColor: 'rgba(52, 152, 219, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3498db',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Time'
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Speed (km/h)'
                        },
                        min: 0,
                        max: 80,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }
    
    updateVehicleTypeChart() {
        if (this.vehicleTypeChart) {
            this.vehicleTypeChart.data.datasets[0].data = Object.values(this.vehicleData);
            this.vehicleTypeChart.update('active');
        }
    }
    
    updateSpeedHistoryChart() {
        if (this.speedHistoryChart && this.speedHistory.length > 0) {
            const labels = this.speedHistory.map(point => 
                point.time.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                })
            );
            const data = this.speedHistory.map(point => Math.round(point.speed));
            
            this.speedHistoryChart.data.labels = labels;
            this.speedHistoryChart.data.datasets[0].data = data;
            this.speedHistoryChart.update('active');
        }
    }
    
    updateAllDisplays() {
        this.updateVehicleClassification();
        this.updateTrafficSummary();
        this.updateVehicleTypeChart();
        this.updateLevelOfService();
        this.updateSpeedViolations();
        this.update15MinuteDisplay();
    }
}

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    const dashboard = new TrafficDashboard();
    
    // Add some interactive features
    document.querySelectorAll('.class-item').forEach(item => {
        item.addEventListener('click', function() {
            const className = this.dataset.class;
            const count = this.querySelector('.count').textContent;
            alert(`Class ${className} has ${count} vehicles currently detected.`);
        });
    });
    
    // Add refresh button functionality (if needed)
    document.addEventListener('keydown', function(e) {
        if (e.key === 'F5' || (e.ctrlKey && e.key === 'r')) {
            e.preventDefault();
            dashboard.generateSampleData();
            dashboard.updateAllDisplays();
            dashboard.updateLastUpdated();
        }
    });
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TrafficDashboard;
}
