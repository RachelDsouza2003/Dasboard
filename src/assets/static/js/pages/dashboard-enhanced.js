// Enhanced Dashboard JavaScript
// Integrates with data.json and provides dynamic data binding

class DashboardManager {
    constructor() {
        this.data = null;
        this.charts = {};
        this.init();
    }

    async init() {
        try {
            await this.loadData();
            this.updateDashboard();
            this.initializeCharts();
            this.setupEventListeners();
            this.updateLastUpdated();
        } catch (error) {
            console.error('Error initializing dashboard:', error);
            this.showError('Failed to load dashboard data');
        }
    }

    async loadData() {
        try {
            const response = await fetch('/publlic/data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.data = await response.json();
        } catch (error) {
            console.error('Error loading data:', error);
            // Fallback to sample data if fetch fails
            this.data = {
                totalUsers: 5234,
                totalSales: 12900,
                revenue: 75800,
                recentOrders: [
                    { id: 1, customer: "John Doe", total: 350, status: "Completed" },
                    { id: 2, customer: "Jane Smith", total: 420, status: "Pending" },
                    { id: 3, customer: "Michael Lee", total: 280, status: "Completed" }
                ],
                tasks: [
                    { id: 1, task: "Update landing page", status: "In Progress" },
                    { id: 2, task: "Review PR #42", status: "Pending" },
                    { id: 3, task: "Deploy to production", status: "Completed" }
                ]
            };
        }
    }

    updateDashboard() {
        this.updateStats();
        this.updateRecentOrders();
        this.updateTasks();
        this.updateQuickStats();
    }

    updateStats() {
        if (this.data) {
            document.getElementById('totalUsers').textContent = this.data.totalUsers.toLocaleString();
            document.getElementById('totalSales').textContent = this.data.totalSales.toLocaleString();
            document.getElementById('revenue').textContent = `$${this.data.revenue.toLocaleString()}`;
            
            // Calculate conversion rate
            const conversionRate = this.data.totalUsers > 0 ? 
                ((this.data.totalSales / this.data.totalUsers) * 100).toFixed(1) : 0;
            document.getElementById('conversionRate').textContent = `${conversionRate}%`;
        }
    }

    updateRecentOrders() {
        const tableBody = document.getElementById('recentOrdersTable');
        if (!tableBody || !this.data) return;

        tableBody.innerHTML = '';
        
        this.data.recentOrders.forEach(order => {
            const row = document.createElement('tr');
            const statusClass = this.getStatusClass(order.status);
            
            row.innerHTML = `
                <td><strong>#${order.id}</strong></td>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="assets/static/images/faces/${(order.id % 8) + 1}.jpg" 
                             alt="${order.customer}" 
                             class="customer-avatar me-3">
                        <span class="font-bold">${order.customer}</span>
                    </div>
                </td>
                <td><strong>$${order.total}</strong></td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
                <td>
                    <button class="action-btn btn btn-sm btn-outline-primary" onclick="viewOrder(${order.id})">
                        <i class="bi bi-eye"></i>
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    updateTasks() {
        const container = document.getElementById('tasksContainer');
        const taskCount = document.getElementById('taskCount');
        if (!container || !this.data) return;

        container.innerHTML = '';
        
        // Update task count
        if (taskCount) {
            taskCount.textContent = this.data.tasks.length;
        }
        
        this.data.tasks.forEach(task => {
            const taskElement = document.createElement('div');
            const statusClass = this.getStatusClass(task.status);
            
            taskElement.className = 'task-item';
            taskElement.innerHTML = `
                <div class="d-flex align-items-center justify-content-between">
                    <div class="d-flex align-items-center">
                        <div class="avatar avatar-lg me-3">
                            <i class="bi bi-check2-circle text-success fs-4"></i>
                        </div>
                        <div class="flex-grow-1">
                            <h6 class="mb-1">${task.task}</h6>
                            <span class="status-badge ${statusClass}">${task.status}</span>
                        </div>
                    </div>
                    <div class="dropdown">
                        <button class="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                            <i class="bi bi-three-dots"></i>
                        </button>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="#" onclick="editTask(${task.id})">
                                <i class="bi bi-pencil me-2"></i>Edit
                            </a></li>
                            <li><a class="dropdown-item" href="#" onclick="deleteTask(${task.id})">
                                <i class="bi bi-trash me-2"></i>Delete
                            </a></li>
                        </ul>
                    </div>
                </div>
            `;
            container.appendChild(taskElement);
        });
    }

    updateQuickStats() {
        if (!this.data) return;

        const pendingOrders = this.data.recentOrders.filter(order => order.status === 'Pending').length;
        const completedOrders = this.data.recentOrders.filter(order => order.status === 'Completed').length;

        document.getElementById('pendingOrders').textContent = pendingOrders;
        document.getElementById('completedOrders').textContent = completedOrders;
    }

    updateLastUpdated() {
        const lastUpdatedElement = document.getElementById('lastUpdated');
        if (lastUpdatedElement) {
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: '2-digit', 
                minute: '2-digit',
                hour12: true 
            });
            lastUpdatedElement.textContent = timeString;
        }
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

    initializeCharts() {
        this.initializeSalesChart();
        this.initializeVisitorsProfileChart();
    }

    initializeSalesChart() {
        const options = {
            annotations: {
                position: "back",
            },
            dataLabels: {
                enabled: false,
            },
            chart: {
                type: "bar",
                height: 300,
                toolbar: {
                    show: false,
                },
                fontFamily: 'Nunito, sans-serif',
            },
            fill: {
                opacity: 1,
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    type: 'vertical',
                    shadeIntensity: 0.1,
                    gradientToColors: undefined,
                    inverseColors: true,
                    opacityFrom: 1,
                    opacityTo: 0.9,
                    stops: [0, 50, 100],
                }
            },
            plotOptions: {
                bar: {
                    borderRadius: 8,
                    horizontal: false,
                    columnWidth: '60%',
                },
            },
            series: [
                {
                    name: "Sales",
                    data: [65, 59, 80, 81, 56, 55, 40, 45, 60, 70, 85, 90],
                },
            ],
            colors: ["#667eea"],
            xaxis: {
                categories: [
                    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
                    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
                ],
                labels: {
                    style: {
                        colors: '#6c757d',
                        fontSize: '12px',
                        fontFamily: 'Nunito, sans-serif',
                    }
                }
            },
            yaxis: {
                labels: {
                    formatter: function (val) {
                        return "$" + val + "k";
                    },
                    style: {
                        colors: '#6c757d',
                        fontSize: '12px',
                        fontFamily: 'Nunito, sans-serif',
                    }
                },
            },
            tooltip: {
                y: {
                    formatter: function (val) {
                        return "$" + val + "k";
                    },
                },
                theme: 'light',
                style: {
                    fontSize: '12px',
                    fontFamily: 'Nunito, sans-serif',
                }
            },
            grid: {
                borderColor: '#f1f1f1',
                strokeDashArray: 5,
            },
            responsive: [{
                breakpoint: 768,
                options: {
                    chart: {
                        height: 250
                    }
                }
            }]
        };

        this.charts.salesOverview = new ApexCharts(
            document.querySelector("#chart-sales-overview"),
            options
        );
        this.charts.salesOverview.render();
    }

    initializeVisitorsProfileChart() {
        const options = {
            series: [70, 30],
            labels: ["Male", "Female"],
            colors: ["#667eea", "#764ba2"],
            chart: {
                type: "donut",
                width: "100%",
                height: "350px",
                fontFamily: 'Nunito, sans-serif',
            },
            legend: {
                position: "bottom",
                fontFamily: 'Nunito, sans-serif',
                fontSize: '12px',
            },
            plotOptions: {
                pie: {
                    donut: {
                        size: "40%",
                        labels: {
                            show: true,
                            name: {
                                show: true,
                                fontSize: '14px',
                                fontFamily: 'Nunito, sans-serif',
                                color: '#6c757d',
                            },
                            value: {
                                show: true,
                                fontSize: '16px',
                                fontFamily: 'Nunito, sans-serif',
                                color: '#2c3e50',
                                formatter: function (val) {
                                    return val + "%";
                                }
                            }
                        }
                    },
                },
            },
            responsive: [
                {
                    breakpoint: 480,
                    options: {
                        chart: {
                            width: 200,
                            height: 250,
                        },
                        legend: {
                            position: "bottom",
                        },
                    },
                },
            ],
        };

        this.charts.visitorsProfile = new ApexCharts(
            document.getElementById("chart-visitors-profile"),
            options
        );
        this.charts.visitorsProfile.render();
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

        // Auto-refresh data every 30 seconds
        setInterval(() => {
            this.updateLastUpdated();
        }, 30000);
    }

    showError(message) {
        // Create a simple error notification
        const errorDiv = document.createElement('div');
        errorDiv.className = 'alert alert-danger alert-dismissible fade show position-fixed';
        errorDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        errorDiv.innerHTML = `
            <strong>Error!</strong> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(errorDiv);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
}

// Global functions for task management
function addNewTask() {
    const taskName = prompt('Enter new task name:');
    if (taskName && taskName.trim()) {
        // In a real application, this would make an API call
        showNotification(`Task "${taskName}" added successfully!`, 'success');
        // Refresh the dashboard
        if (window.dashboardManager) {
            window.dashboardManager.updateTasks();
        }
    }
}

function editTask(taskId) {
    const newTaskName = prompt('Enter new task name:');
    if (newTaskName && newTaskName.trim()) {
        showNotification(`Task ${taskId} updated successfully!`, 'success');
        // Refresh the dashboard
        if (window.dashboardManager) {
            window.dashboardManager.updateTasks();
        }
    }
}

function deleteTask(taskId) {
    if (confirm('Are you sure you want to delete this task?')) {
        showNotification(`Task ${taskId} deleted successfully!`, 'success');
        // Refresh the dashboard
        if (window.dashboardManager) {
            window.dashboardManager.updateTasks();
        }
    }
}

function viewOrder(orderId) {
    showNotification(`View order ${orderId} - This would open an order details modal in a real application`, 'info');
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

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboardManager = new DashboardManager();
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DashboardManager;
}
