// Orders Management JavaScript
// Handles orders display, search, filtering, and management

class OrdersManager {
    constructor() {
        this.orders = [];
        this.filteredOrders = [];
        this.currentPage = 1;
        this.ordersPerPage = 12;
        this.init();
    }

    async init() {
        try {
            await this.loadOrders();
            this.setupEventListeners();
            this.updateSummaryCards();
            this.renderOrders();
            this.updateHeroOrderCount();
        } catch (error) {
            console.error('Error initializing orders manager:', error);
            this.showError('Failed to load orders data');
        }
    }

    async loadOrders() {
        try {
            // In a real application, this would fetch from an API
            // For now, we'll generate sample data based on the data.json structure
            const response = await fetch('/publlic/data.json');
            if (response.ok) {
                const data = await response.json();
                // Generate additional sample orders
                this.orders = this.generateSampleOrders(data);
            } else {
                this.orders = this.generateSampleOrders();
            }
        } catch (error) {
            console.error('Error loading orders:', error);
            this.orders = this.generateSampleOrders();
        }
        
        this.filteredOrders = [...this.orders];
    }

    generateSampleOrders(data = null) {
        const baseOrders = data ? data.recentOrders : [];
        const sampleOrders = [
            { id: 1, customer: "John Doe", total: 350, status: "Completed", date: "2024-01-15", items: 3 },
            { id: 2, customer: "Jane Smith", total: 420, status: "Pending", date: "2024-01-16", items: 2 },
            { id: 3, customer: "Michael Lee", total: 280, status: "Completed", date: "2024-01-14", items: 1 },
            { id: 4, customer: "Sarah Johnson", total: 650, status: "Processing", date: "2024-01-17", items: 4 },
            { id: 5, customer: "David Wilson", total: 320, status: "Completed", date: "2024-01-13", items: 2 },
            { id: 6, customer: "Emily Brown", total: 180, status: "Cancelled", date: "2024-01-12", items: 1 },
            { id: 7, customer: "Robert Davis", total: 890, status: "Completed", date: "2024-01-11", items: 5 },
            { id: 8, customer: "Lisa Miller", total: 450, status: "Pending", date: "2024-01-18", items: 3 },
            { id: 9, customer: "James Garcia", total: 275, status: "Processing", date: "2024-01-19", items: 2 },
            { id: 10, customer: "Maria Rodriguez", total: 520, status: "Completed", date: "2024-01-10", items: 4 },
            { id: 11, customer: "Thomas Anderson", total: 380, status: "Pending", date: "2024-01-20", items: 2 },
            { id: 12, customer: "Jennifer Taylor", total: 720, status: "Completed", date: "2024-01-09", items: 6 }
        ];

        return [...baseOrders, ...sampleOrders];
    }

    setupEventListeners() {
        // Search functionality
        const searchInput = document.getElementById('searchOrders');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.filterOrders(e.target.value);
            });
        }

        // Status filter
        const statusFilter = document.getElementById('statusFilter');
        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => {
                this.filterOrders(document.getElementById('searchOrders').value, e.target.value);
            });
        }
    }

    filterOrders(searchTerm = '', statusFilter = '') {
        this.filteredOrders = this.orders.filter(order => {
            const matchesSearch = searchTerm === '' || 
                order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.id.toString().includes(searchTerm) ||
                order.status.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === '' || order.status === statusFilter;
            
            return matchesSearch && matchesStatus;
        });

        this.currentPage = 1;
        this.renderOrders();
        this.updateSummaryCards();
        this.updateHeroOrderCount();
    }

    renderOrders() {
        const container = document.getElementById('ordersContainer');
        if (!container) return;

        const startIndex = (this.currentPage - 1) * this.ordersPerPage;
        const endIndex = startIndex + this.ordersPerPage;
        const ordersToShow = this.filteredOrders.slice(startIndex, endIndex);

        container.innerHTML = '';

        if (ordersToShow.length === 0) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="empty-state">
                        <i class="bi bi-search"></i>
                        <h4>No orders found</h4>
                        <p>Try adjusting your search criteria or filters.</p>
                    </div>
                </div>
            `;
            return;
        }

        ordersToShow.forEach(order => {
            const orderCard = this.createOrderCard(order);
            container.appendChild(orderCard);
        });

        // Show/hide load more button
        this.toggleLoadMoreButton();
    }

    createOrderCard(order) {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6 col-lg-4 mb-4';
        
        const statusClass = this.getStatusClass(order.status);
        const statusIcon = this.getStatusIcon(order.status);
        
        col.innerHTML = `
            <div class="order-card h-100">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <h6 class="mb-0">Order #${order.id}</h6>
                    <span class="status-badge ${statusClass}">
                        <i class="bi ${statusIcon} me-1"></i>${order.status}
                    </span>
                </div>
                <div class="customer-info">
                    <div class="d-flex align-items-center mb-3">
                        <img src="assets/static/images/faces/${(order.id % 8) + 1}.jpg" 
                             alt="${order.customer}" 
                             class="customer-avatar me-3">
                        <div>
                            <h6 class="mb-0">${order.customer}</h6>
                            <small class="text-muted">${order.date}</small>
                        </div>
                    </div>
                    <div class="order-stats">
                        <div class="row text-center">
                            <div class="col-6 stat-item">
                                <div class="stat-value text-primary">$${order.total}</div>
                                <div class="stat-label">Total</div>
                            </div>
                            <div class="col-6 stat-item">
                                <div class="stat-value text-info">${order.items}</div>
                                <div class="stat-label">Items</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="action-buttons">
                    <div class="d-flex gap-2">
                        <button class="action-btn btn btn-outline-primary flex-fill" onclick="viewOrderDetails(${order.id})">
                            <i class="bi bi-eye me-1"></i>View
                        </button>
                        <button class="action-btn btn btn-outline-secondary flex-fill" onclick="editOrder(${order.id})">
                            <i class="bi bi-pencil me-1"></i>Edit
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        return col;
    }

    getStatusClass(status) {
        switch (status.toLowerCase()) {
            case 'completed':
                return 'bg-success';
            case 'pending':
                return 'bg-warning';
            case 'processing':
                return 'bg-info';
            case 'cancelled':
                return 'bg-danger';
            default:
                return 'bg-secondary';
        }
    }

    getStatusIcon(status) {
        switch (status.toLowerCase()) {
            case 'completed':
                return 'bi-check-circle';
            case 'pending':
                return 'bi-clock';
            case 'processing':
                return 'bi-gear';
            case 'cancelled':
                return 'bi-x-circle';
            default:
                return 'bi-question-circle';
        }
    }

    updateSummaryCards() {
        const totalOrders = this.filteredOrders.length;
        const pendingOrders = this.filteredOrders.filter(order => order.status === 'Pending').length;
        const completedOrders = this.filteredOrders.filter(order => order.status === 'Completed').length;
        const totalRevenue = this.filteredOrders.reduce((sum, order) => sum + order.total, 0);

        // Update summary cards
        const elements = {
            totalOrdersCount: totalOrders,
            pendingOrdersCount: pendingOrders,
            completedOrdersCount: completedOrders,
            totalRevenue: `$${totalRevenue.toLocaleString()}`
        };

        Object.entries(elements).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        });
    }

    updateHeroOrderCount() {
        const heroOrderCount = document.getElementById('heroOrderCount');
        if (heroOrderCount) {
            heroOrderCount.textContent = this.filteredOrders.length;
        }
    }

    toggleLoadMoreButton() {
        const loadMoreContainer = document.getElementById('loadMoreContainer');
        if (!loadMoreContainer) return;

        const hasMoreOrders = this.currentPage * this.ordersPerPage < this.filteredOrders.length;
        loadMoreContainer.style.display = hasMoreOrders ? 'block' : 'none';
    }

    loadMoreOrders() {
        this.currentPage++;
        this.renderOrders();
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

// Global functions for order management
function viewOrderDetails(orderId) {
    const order = window.ordersManager.orders.find(o => o.id === orderId);
    if (!order) return;

    const modal = new bootstrap.Modal(document.getElementById('orderDetailsModal'));
    const content = document.getElementById('orderDetailsContent');
    
    content.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header">
                        <h6><i class="bi bi-info-circle me-2"></i>Order Information</h6>
                    </div>
                    <div class="card-body">
                        <p><strong>Order ID:</strong> #${order.id}</p>
                        <p><strong>Date:</strong> ${order.date}</p>
                        <p><strong>Status:</strong> <span class="status-badge ${window.ordersManager.getStatusClass(order.status)}">${order.status}</span></p>
                        <p><strong>Total:</strong> $${order.total}</p>
                        <p><strong>Items:</strong> ${order.items}</p>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card">
                    <div class="card-header">
                        <h6><i class="bi bi-person me-2"></i>Customer Information</h6>
                    </div>
                    <div class="card-body">
                        <p><strong>Name:</strong> ${order.customer}</p>
                        <p><strong>Email:</strong> customer${order.id}@example.com</p>
                        <p><strong>Phone:</strong> +1 (555) 123-${order.id.toString().padStart(4, '0')}</p>
                    </div>
                </div>
            </div>
        </div>
        <hr>
        <div class="row">
            <div class="col-12">
                <div class="card">
                    <div class="card-header">
                        <h6><i class="bi bi-box me-2"></i>Order Items</h6>
                    </div>
                    <div class="card-body">
                        <div class="table-responsive">
                            <table class="table table-sm">
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th>Quantity</th>
                                        <th>Price</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Sample Product ${order.id}</td>
                                        <td>1</td>
                                        <td>$${Math.floor(order.total / order.items)}</td>
                                        <td>$${Math.floor(order.total / order.items)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.show();
}

function editOrder(orderId) {
    showNotification(`Edit order ${orderId} - This would open an edit form in a real application`, 'info');
}

function updateOrderStatus() {
    showNotification('Order status updated successfully!', 'success');
    bootstrap.Modal.getInstance(document.getElementById('orderDetailsModal')).hide();
}

function exportOrders() {
    const orders = window.ordersManager.filteredOrders;
    const csvContent = convertToCSV(orders);
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orders_export_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showNotification('Orders exported successfully!', 'success');
}

function convertToCSV(orders) {
    const headers = ['Order ID', 'Customer', 'Total', 'Status', 'Date', 'Items'];
    const csvRows = [headers.join(',')];
    
    orders.forEach(order => {
        const row = [
            order.id,
            `"${order.customer}"`,
            order.total,
            order.status,
            order.date,
            order.items
        ];
        csvRows.push(row.join(','));
    });
    
    return csvRows.join('\n');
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

// Initialize orders manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ordersManager = new OrdersManager();
});

// Export functions to global scope
window.viewOrderDetails = viewOrderDetails;
window.editOrder = editOrder;
window.updateOrderStatus = updateOrderStatus;
window.exportOrders = exportOrders;
window.loadMoreOrders = function() {
    if (window.ordersManager) {
        window.ordersManager.loadMoreOrders();
    }
};
