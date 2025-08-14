// Demo Page JavaScript
// Showcases all customization features and provides interactive examples

class DemoManager {
    constructor() {
        this.data = null;
        this.charts = {};
        this.demoTasks = [
            { id: 1, task: "Explore Dashboard Features", status: "Completed" },
            { id: 2, task: "Test Data Integration", status: "In Progress" },
            { id: 3, task: "Review Custom Components", status: "Pending" }
        ];
        this.init();
    }

    async init() {
        try {
            await this.loadData();
            this.initializeDemo();
            this.setupEventListeners();
        } catch (error) {
            console.error('Error initializing demo:', error);
            this.showError('Failed to initialize demo');
        }
    }

    async loadData() {
        try {
            const response = await fetch('/publlic/data.json');
            if (response.ok) {
                this.data = await response.json();
            } else {
                // Fallback data
                this.data = {
                    totalUsers: 5234,
                    totalSales: 12900,
                    revenue: 75800,
                    recentOrders: [],
                    tasks: []
                };
            }
        } catch (error) {
            console.error('Error loading demo data:', error);
            this.data = {
                totalUsers: 5234,
                totalSales: 12900,
                revenue: 75800,
                recentOrders: [],
                tasks: []
            };
        }
    }

    initializeDemo() {
        this.updateDemoData();
        this.renderDemoTasks();
        this.initializeDemoCharts();
    }

    updateDemoData() {
        if (this.data) {
            document.getElementById('demoUsers').textContent = this.data.totalUsers.toLocaleString();
            document.getElementById('demoRevenue').textContent = `$${this.data.revenue.toLocaleString()}`;
        }
    }

    renderDemoTasks() {
        const container = document.getElementById('demoTasksContainer');
        if (!container) return;

        container.innerHTML = '';
        
        this.demoTasks.forEach(task => {
            const taskElement = document.createElement('div');
            const statusClass = this.getStatusClass(task.status);
            
            taskElement.className = 'd-flex justify-content-between align-items-center p-3 border-bottom';
            taskElement.style.borderColor = 'rgba(255,255,255,0.2)';
            taskElement.innerHTML = `
                <div class="d-flex align-items-center">
                    <i class="bi bi-check2-circle text-success me-3" style="font-size: 1.2rem;"></i>
                    <span style="color: white; font-weight: 500;">${task.task}</span>
                </div>
                <span class="status-badge ${statusClass}" style="background: rgba(255,255,255,0.2); color: white; border: 1px solid rgba(255,255,255,0.3);">${task.status}</span>
            `;
            container.appendChild(taskElement);
        });
    }

    getStatusClass(status) {
        switch (status.toLowerCase()) {
            case 'completed':
                return 'bg-success';
            case 'pending':
                return 'bg-warning';
            case 'in progress':
                return 'bg-info';
            default:
                return 'bg-secondary';
        }
    }

    initializeDemoCharts() {
        this.initializeSalesChart();
        this.initializeDemographicsChart();
        this.initializeStatusChart();
    }

    initializeSalesChart() {
        const options = {
            series: [{
                name: 'Sales',
                data: [30, 40, 35, 50, 49, 60, 70, 91, 125, 150, 180, 200]
            }],
            chart: {
                type: 'area',
                height: 250,
                toolbar: {
                    show: false
                },
                fontFamily: 'Nunito, sans-serif',
            },
            colors: ['#667eea'],
            fill: {
                type: 'gradient',
                gradient: {
                    shadeIntensity: 1,
                    opacityFrom: 0.7,
                    opacityTo: 0.9,
                    stops: [0, 90, 100],
                    colorStops: [
                        {
                            offset: 0,
                            color: '#667eea',
                            opacity: 1
                        },
                        {
                            offset: 100,
                            color: '#764ba2',
                            opacity: 0.3
                        }
                    ]
                }
            },
            stroke: {
                curve: 'smooth',
                width: 3,
                colors: ['#667eea']
            },
            xaxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                labels: {
                    style: {
                        colors: '#6c757d',
                        fontSize: '11px',
                        fontFamily: 'Nunito, sans-serif',
                    }
                }
            },
            yaxis: {
                labels: {
                    formatter: function (val) {
                        return '$' + val + 'k';
                    },
                    style: {
                        colors: '#6c757d',
                        fontSize: '11px',
                        fontFamily: 'Nunito, sans-serif',
                    }
                }
            },
            tooltip: {
                y: {
                    formatter: function (val) {
                        return '$' + val + 'k';
                    }
                },
                theme: 'light',
                style: {
                    fontSize: '12px',
                    fontFamily: 'Nunito, sans-serif',
                }
            },
            grid: {
                borderColor: '#f1f1f1',
                strokeDashArray: 3,
            },
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        height: 200
                    }
                }
            }]
        };

        this.charts.salesChart = new ApexCharts(
            document.querySelector("#demoSalesChart"),
            options
        );
        this.charts.salesChart.render();
    }

    initializeDemographicsChart() {
        const options = {
            series: [44, 55, 13, 43],
            labels: ['Desktop', 'Mobile', 'Tablet', 'Other'],
            colors: ['#667eea', '#764ba2', '#ffc434', '#dc3545'],
            chart: {
                type: 'donut',
                height: 250,
                fontFamily: 'Nunito, sans-serif',
            },
            legend: {
                position: 'bottom',
                fontFamily: 'Nunito, sans-serif',
                fontSize: '12px',
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: '40%',
                        labels: {
                            show: true,
                            name: {
                                show: true,
                                fontSize: '12px',
                                fontFamily: 'Nunito, sans-serif',
                                color: '#6c757d',
                            },
                            value: {
                                show: true,
                                fontSize: '14px',
                                fontFamily: 'Nunito, sans-serif',
                                color: '#2c3e50',
                            }
                        }
                    }
                }
            },
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        width: 200,
                        height: 200
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }]
        };

        this.charts.demographicsChart = new ApexCharts(
            document.querySelector("#demoDemographicsChart"),
            options
        );
        this.charts.demographicsChart.render();
    }

    initializeStatusChart() {
        const statusCounts = this.demoTasks.reduce((acc, task) => {
            acc[task.status] = (acc[task.status] || 0) + 1;
            return acc;
        }, {});

        const options = {
            series: Object.values(statusCounts),
            labels: Object.keys(statusCounts),
            colors: ['#ffc434', '#55c6e8', '#28a745'],
            chart: {
                type: 'pie',
                height: 200,
                fontFamily: 'Nunito, sans-serif',
            },
            legend: {
                position: 'bottom',
                fontFamily: 'Nunito, sans-serif',
                fontSize: '11px',
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: '50%'
                    }
                }
            },
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        height: 150
                    }
                }
            }]
        };

        this.charts.statusChart = new ApexCharts(
            document.querySelector("#statusChart"),
            options
        );
        this.charts.statusChart.render();
    }

    setupEventListeners() {
        // Add any additional event listeners here
        window.addEventListener('resize', () => {
            Object.values(this.charts).forEach(chart => {
                if (chart && typeof chart.resize === 'function') {
                    chart.resize();
                }
            });
        });
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed';
        errorDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        errorDiv.innerHTML = `
            <strong>Error!</strong> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(errorDiv);

        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
}

// Global demo functions
function refreshDemoData() {
    if (window.demoManager) {
        window.demoManager.loadData().then(() => {
            window.demoManager.updateDemoData();
            showNotification('Data refreshed successfully!', 'success');
        });
    }
}

function addDemoTask() {
    const input = document.getElementById('newTaskInput');
    const taskText = input.value.trim();
    
    if (taskText) {
        if (window.demoManager) {
            const newTask = {
                id: window.demoManager.demoTasks.length + 1,
                task: taskText,
                status: 'Pending'
            };
            window.demoManager.demoTasks.push(newTask);
            window.demoManager.renderDemoTasks();
            window.demoManager.initializeStatusChart();
            input.value = '';
            showNotification('Task added successfully!', 'success');
        }
    } else {
        showNotification('Please enter a task description', 'warning');
    }
}

function updateTaskStatus() {
    const statusSelect = document.getElementById('statusSelect');
    const newStatus = statusSelect.value;
    
    if (window.demoManager && window.demoManager.demoTasks.length > 0) {
        // Update the first task's status for demo purposes
        window.demoManager.demoTasks[0].status = newStatus;
        window.demoManager.renderDemoTasks();
        window.demoManager.initializeStatusChart();
        showNotification(`Task status updated to ${newStatus}`, 'success');
    }
}

function showChartDemo() {
    showNotification('Charts are interactive! Try hovering over data points and resizing the window.', 'info');
}

function showSearchDemo() {
    showNotification('Search functionality is demonstrated on the Orders Management page.', 'info');
}

function showResponsiveDemo() {
    showNotification('Try resizing your browser window to see the responsive design in action!', 'info');
}

function showDataStructure() {
    const dataStructure = `
Data Structure (data.json):
{
  "totalUsers": 5234,
  "totalSales": 12900,
  "revenue": 75800,
  "recentOrders": [...],
  "tasks": [...]
}
    `;
    
    const modal = new bootstrap.Modal(document.createElement('div'));
    modal.element.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Data Structure</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <pre class="code-block">${dataStructure}</pre>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    `;
    modal.show();
}

function showNotification(message, type = 'info') {
    const alertClass = `alert-${type}`;
    const notification = document.createElement('div');
    notification.className = `alert ${alertClass} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 4000);
}

// Initialize demo when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.demoManager = new DemoManager();
});

// Export functions to global scope
window.refreshDemoData = refreshDemoData;
window.addDemoTask = addDemoTask;
window.updateTaskStatus = updateTaskStatus;
window.showChartDemo = showChartDemo;
window.showSearchDemo = showSearchDemo;
window.showResponsiveDemo = showResponsiveDemo;
window.showDataStructure = showDataStructure;
