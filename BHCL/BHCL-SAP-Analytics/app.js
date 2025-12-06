// Data
const data = {
  inventory: {
    belowReorder: [
      { material_id: 'MAT1044', name: 'Welding Rod', current_stock: 35, reorder_level: 468, shortage: 433, plant: 'BHCL-Mumbai' },
      { material_id: 'MAT1027', name: 'Belt Conveyor', current_stock: 14, reorder_level: 429, shortage: 415, plant: 'BHCL-Kolkata' },
      { material_id: 'MAT1019', name: 'Gasket Sheet', current_stock: 4, reorder_level: 387, shortage: 383, plant: 'BHCL-Kolkata' },
      { material_id: 'MAT1042', name: 'Paint Thinner', current_stock: 170, reorder_level: 441, shortage: 271, plant: 'BHCL-Kolkata' },
      { material_id: 'MAT1046', name: 'Safety Glove', current_stock: 159, reorder_level: 428, shortage: 269, plant: 'BHCL-Mumbai' },
      { material_id: 'MAT1010', name: 'Nickel Plate', current_stock: 98, reorder_level: 353, shortage: 255, plant: 'BHCL-Delhi' },
      { material_id: 'MAT1002', name: 'Aluminum Plate 5mm', current_stock: 200, reorder_level: 451, shortage: 251, plant: 'BHCL-Mumbai' },
      { material_id: 'MAT1020', name: 'Washer Pack', current_stock: 217, reorder_level: 416, shortage: 199, plant: 'BHCL-Mumbai' },
      { material_id: 'MAT1005', name: 'Stainless Steel Sheet', current_stock: 47, reorder_level: 211, shortage: 164, plant: 'BHCL-Bangalore' },
      { material_id: 'MAT1033', name: 'Hose Assembly', current_stock: 240, reorder_level: 394, shortage: 154, plant: 'BHCL-Delhi' }
    ],
    byPlant: [
      { plant: 'BHCL-Mumbai', stock_units: 6419, materials: 15 },
      { plant: 'BHCL-Bangalore', stock_units: 5569, materials: 11 },
      { plant: 'BHCL-Kolkata', stock_units: 5444, materials: 14 },
      { plant: 'BHCL-Delhi', stock_units: 4953, materials: 10 }
    ],
    byType: [
      { type: 'Component', value: 11921877.59, units: 3848 },
      { type: 'Raw Material', value: 15362165.33, units: 5670 },
      { type: 'Consumable', value: 10834129.93, units: 5663 },
      { type: 'Semi-finished', value: 15281500.99, units: 7204 }
    ]
  },
  production: {
    byStatus: [
      { status: 'Completed', count: 26, fulfillment: 173.25, avg_delay: 6.5 },
      { status: 'In Progress', count: 15, fulfillment: 187.04, avg_delay: 9.07 },
      { status: 'Delayed', count: 6, fulfillment: 162.87, avg_delay: 7.17 },
      { status: 'On Hold', count: 3, fulfillment: 42.07, avg_delay: 3.33 }
    ],
    delayedOrders: [
      { order_no: 'PROD1001', material_id: 'MAT1004', planned_qty: 999, produced_qty: 887, delay_days: 13, status: 'Delayed' },
      { order_no: 'PROD1006', material_id: 'MAT1034', planned_qty: 884, produced_qty: 395, delay_days: 8, status: 'Delayed' },
      { order_no: 'PROD1011', material_id: 'MAT1026', planned_qty: 645, produced_qty: 1886, delay_days: 0, status: 'Delayed' },
      { order_no: 'PROD1013', material_id: 'MAT1003', planned_qty: 152, produced_qty: 1146, delay_days: 13, status: 'In Progress' },
      { order_no: 'PROD1015', material_id: 'MAT1012', planned_qty: 304, produced_qty: 298, delay_days: 19, status: 'In Progress' }
    ]
  },
  vendor: {
    performance: [
      { vendor_id: 'VEN103', name: 'Bronze Castings', po_count: 1, delivery_rate: 100.0, rating: 3.3 },
      { vendor_id: 'VEN108', name: 'Brass Components', po_count: 1, delivery_rate: 100.0, rating: 4.4 },
      { vendor_id: 'VEN106', name: 'Copper Suppliers', po_count: 2, delivery_rate: 100.0, rating: 4.7 },
      { vendor_id: 'VEN112', name: 'Oil Distributors', po_count: 2, delivery_rate: 100.0, rating: 4.7 },
      { vendor_id: 'VEN119', name: 'Pump Makers', po_count: 2, delivery_rate: 100.0, rating: 3.8 },
      { vendor_id: 'VEN101', name: 'Steel Traders Ltd', po_count: 1, delivery_rate: 100.0, rating: 4.8 },
      { vendor_id: 'VEN102', name: 'Aluminum Industries', po_count: 1, delivery_rate: 80.0, rating: 4.1 },
      { vendor_id: 'VEN104', name: 'Iron Works Co', po_count: 1, delivery_rate: 85.0, rating: 3.4 }
    ],
    poStatus: [
      { status: 'Delivered', count: 30, value: 1392155.96, percent: 60.4 },
      { status: 'In Transit', count: 11, value: 544130.60, percent: 23.6 },
      { status: 'Pending', count: 6, value: 174790.18, percent: 7.6 },
      { status: 'Cancelled', count: 3, value: 195863.75, percent: 8.5 }
    ]
  },
  quality: {
    byMaterial: [
      { material_id: 'MAT1026', inspected: 295, rejected: 88, rejection_percent: 29.83 },
      { material_id: 'MAT1030', inspected: 500, rejected: 117, rejection_percent: 23.40 },
      { material_id: 'MAT1019', inspected: 388, rejected: 61, rejection_percent: 15.72 },
      { material_id: 'MAT1014', inspected: 1010, rejected: 153, rejection_percent: 15.15 },
      { material_id: 'MAT1031', inspected: 324, rejected: 46, rejection_percent: 14.20 },
      { material_id: 'MAT1004', inspected: 697, rejected: 96, rejection_percent: 13.77 },
      { material_id: 'MAT1041', inspected: 577, rejected: 71, rejection_percent: 12.31 }
    ],
    defectTypes: [
      { type: 'Dimension Mismatch', count: 17, units: 771, percent: 32.8 },
      { type: 'Material Flaw', count: 8, units: 457, percent: 19.4 },
      { type: 'Surface Defect', count: 9, units: 497, percent: 21.1 },
      { type: 'No Defect', count: 13, units: 590, percent: 25.1 },
      { type: 'Assembly Error', count: 3, units: 38, percent: 1.6 }
    ]
  }
};

// Chart colors
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

let charts = {};

// Dashboard switching
function switchDashboard(dashboard) {
  document.querySelectorAll('.dashboard-section').forEach(section => {
    section.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  document.getElementById(dashboard).classList.add('active');
  event.target.classList.add('active');
}

// Initialize Inventory Dashboard
function initInventoryDashboard() {
  // Below Reorder Table
  const table = document.querySelector('#belowReorderTable tbody');
  data.inventory.belowReorder.forEach(item => {
    const row = table.insertRow();
    row.innerHTML = `
      <td>${item.material_id}</td>
      <td>${item.name}</td>
      <td>${item.current_stock}</td>
      <td>${item.reorder_level}</td>
      <td style="color: var(--color-error); font-weight: 600;">${item.shortage}</td>
      <td>${item.plant}</td>
    `;
  });

  // Critical Shortages Alert
  const criticalList = document.getElementById('criticalShortages');
  data.inventory.belowReorder.filter(item => item.shortage > 200).forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.material_id} (${item.name}): ${item.shortage} units short at ${item.plant}`;
    criticalList.appendChild(li);
  });

  // Plant Stock Chart
  const ctx1 = document.getElementById('plantStockChart').getContext('2d');
  charts.plantStock = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: data.inventory.byPlant.map(p => p.plant),
      datasets: [{
        label: 'Stock Units',
        data: data.inventory.byPlant.map(p => p.stock_units),
        backgroundColor: chartColors.slice(0, 4)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Type Value Chart
  const ctx2 = document.getElementById('typeValueChart').getContext('2d');
  charts.typeValue = new Chart(ctx2, {
    type: 'pie',
    data: {
      labels: data.inventory.byType.map(t => t.type),
      datasets: [{
        data: data.inventory.byType.map(t => t.value),
        backgroundColor: chartColors.slice(0, 4)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: function(context) {
              const value = (context.parsed / 1000000).toFixed(2);
              return `${context.label}: ₹${value}M`;
            }
          }
        }
      }
    }
  });
}

// Initialize Production Dashboard
function initProductionDashboard() {
  // Delayed Orders Table
  const table = document.querySelector('#delayedOrdersTable tbody');
  data.production.delayedOrders.forEach(item => {
    const row = table.insertRow();
    const statusClass = item.status === 'Delayed' ? 'status-delayed' : 'status-progress';
    row.innerHTML = `
      <td>${item.order_no}</td>
      <td>${item.material_id}</td>
      <td>${item.planned_qty}</td>
      <td>${item.produced_qty}</td>
      <td style="color: var(--color-error); font-weight: 600;">${item.delay_days}</td>
      <td><span class="status-badge ${statusClass}">${item.status}</span></td>
    `;
  });

  // Order Status Chart
  const ctx1 = document.getElementById('orderStatusChart').getContext('2d');
  charts.orderStatus = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: data.production.byStatus.map(s => s.status),
      datasets: [{
        label: 'Order Count',
        data: data.production.byStatus.map(s => s.count),
        backgroundColor: chartColors.slice(0, 4)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Delay Distribution Chart
  const ctx2 = document.getElementById('delayDistChart').getContext('2d');
  charts.delayDist = new Chart(ctx2, {
    type: 'line',
    data: {
      labels: data.production.byStatus.map(s => s.status),
      datasets: [{
        label: 'Avg Delay (Days)',
        data: data.production.byStatus.map(s => s.avg_delay),
        borderColor: chartColors[0],
        backgroundColor: chartColors[0] + '30',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: true }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// Initialize Vendor Dashboard
function initVendorDashboard() {
  // Vendor Performance Table
  const table = document.querySelector('#vendorPerfTable tbody');
  data.vendor.performance.forEach(item => {
    const row = table.insertRow();
    row.innerHTML = `
      <td>${item.vendor_id}</td>
      <td>${item.name}</td>
      <td>${item.po_count}</td>
      <td style="color: ${item.delivery_rate === 100 ? 'var(--color-success)' : 'var(--color-warning)'}; font-weight: 600;">${item.delivery_rate.toFixed(1)}%</td>
      <td>${item.rating.toFixed(1)} ⭐</td>
    `;
  });

  // Vendor Performance Chart
  const ctx1 = document.getElementById('vendorPerfChart').getContext('2d');
  charts.vendorPerf = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: data.vendor.performance.map(v => v.vendor_id),
      datasets: [{
        label: 'On-Time Delivery %',
        data: data.vendor.performance.map(v => v.delivery_rate),
        backgroundColor: chartColors[0]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { 
          beginAtZero: true,
          max: 100
        }
      }
    }
  });

  // PO Status Chart
  const ctx2 = document.getElementById('poStatusChart').getContext('2d');
  charts.poStatus = new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: data.vendor.poStatus.map(s => s.status),
      datasets: [{
        data: data.vendor.poStatus.map(s => s.count),
        backgroundColor: chartColors.slice(0, 4)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: function(context) {
              const status = data.vendor.poStatus[context.dataIndex];
              return `${context.label}: ${status.count} (${status.percent}%)`;
            }
          }
        }
      }
    }
  });
}

// Initialize Quality Dashboard
function initQualityDashboard() {
  // Quality Material Table
  const table = document.querySelector('#qualityMaterialTable tbody');
  data.quality.byMaterial.forEach(item => {
    const row = table.insertRow();
    const rejColor = item.rejection_percent > 15 ? 'var(--color-error)' : 'var(--color-warning)';
    row.innerHTML = `
      <td>${item.material_id}</td>
      <td>${item.inspected}</td>
      <td>${item.rejected}</td>
      <td style="color: ${rejColor}; font-weight: 600;">${item.rejection_percent.toFixed(2)}%</td>
    `;
  });

  // Defect Type Chart
  const ctx1 = document.getElementById('defectTypeChart').getContext('2d');
  const defectData = data.quality.defectTypes.filter(d => d.type !== 'No Defect');
  charts.defectType = new Chart(ctx1, {
    type: 'bar',
    data: {
      labels: defectData.map(d => d.type),
      datasets: [{
        label: 'Defect Units',
        data: defectData.map(d => d.units),
        backgroundColor: chartColors.slice(0, 4)
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });

  // Quality Pass Chart
  const ctx2 = document.getElementById('qualityPassChart').getContext('2d');
  const totalInspected = data.quality.byMaterial.reduce((sum, m) => sum + m.inspected, 0);
  const totalRejected = data.quality.byMaterial.reduce((sum, m) => sum + m.rejected, 0);
  const passed = totalInspected - totalRejected;
  
  charts.qualityPass = new Chart(ctx2, {
    type: 'doughnut',
    data: {
      labels: ['Pass', 'Fail'],
      datasets: [{
        data: [passed, totalRejected],
        backgroundColor: [chartColors[1], chartColors[2]]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' },
        tooltip: {
          callbacks: {
            label: function(context) {
              const percent = ((context.parsed / totalInspected) * 100).toFixed(2);
              return `${context.label}: ${context.parsed} units (${percent}%)`;
            }
          }
        }
      }
    }
  });

  // Material Rejection Chart
  const ctx3 = document.getElementById('materialRejectionChart').getContext('2d');
  const top10 = data.quality.byMaterial.slice(0, 10);
  charts.materialRejection = new Chart(ctx3, {
    type: 'bar',
    data: {
      labels: top10.map(m => m.material_id),
      datasets: [{
        label: 'Rejection %',
        data: top10.map(m => m.rejection_percent),
        backgroundColor: chartColors[2]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { 
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          }
        }
      }
    }
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
  initInventoryDashboard();
  initProductionDashboard();
  initVendorDashboard();
  initQualityDashboard();
});