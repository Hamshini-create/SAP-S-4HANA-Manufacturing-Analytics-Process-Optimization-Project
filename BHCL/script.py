
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import json

np.random.seed(42)

# 1. MATERIAL MASTER (50 rows)
material_master = pd.DataFrame({
    'Material_ID': [f'MAT{str(i).zfill(4)}' for i in range(1001, 1051)],
    'Name': [
        'Steel Casting 50mm', 'Aluminum Plate 5mm', 'Bronze Rod 25mm', 'Cast Iron Block', 'Stainless Steel Sheet',
        'Copper Wire 10mm', 'Mild Steel Pipe', 'Brass Fitting', 'Titanium Alloy', 'Nickel Plate',
        'Zinc Coating Solution', 'Lubricating Oil', 'Hydraulic Fluid', 'Coolant Concentrate', 'Sealant Epoxy',
        'Bearing Assembly', 'Coupling Unit', 'Seal Kit', 'Gasket Sheet', 'Washer Pack',
        'Bolt M10 x 30', 'Nut M10', 'Spring Coil', 'Pin Dowel', 'Chain Link',
        'Pulley Assembly', 'Belt Conveyor', 'Motor Shaft', 'Gearbox Unit', 'Valve Assembly',
        'Pump Housing', 'Filter Element', 'Hose Assembly', 'Cable Loom', 'Connector Pin',
        'Capacitor 100µF', 'Resistor 1kΩ', 'Transistor NPN', 'Relay Module', 'Control Board',
        'Paint Enamel Red', 'Paint Thinner', 'Grinding Wheel', 'Welding Rod', 'Electrode',
        'Safety Glove', 'Work Boot', 'Safety Helmet', 'Apron Industrial', 'Cloth Wiping'
    ] + ['Material ' + str(i) for i in range(6, 6)],
    'Type': np.random.choice(['Raw Material', 'Component', 'Consumable', 'Semi-finished'], 50),
    'Plant': np.random.choice(['BHCL-Delhi', 'BHCL-Mumbai', 'BHCL-Bangalore', 'BHCL-Kolkata'], 50),
    'Reorder_Level': np.random.randint(50, 500, 50),
    'Current_Stock': np.random.randint(0, 800, 50),
    'Price': np.random.uniform(100, 5000, 50).round(2)
})

print("=" * 80)
print("MATERIAL MASTER (50 rows)")
print("=" * 80)
print(material_master.head(15))
print(f"\nTotal Materials: {len(material_master)}")
print("\n")

# 2. VENDOR MASTER (50 rows)
vendor_master = pd.DataFrame({
    'Vendor_ID': [f'VEN{str(i).zfill(3)}' for i in range(101, 151)],
    'Name': [
        'Steel Traders Ltd', 'Aluminum Industries', 'Bronze Castings', 'Iron Works Co', 'Stainless Solutions',
        'Copper Suppliers', 'Pipe Manufacturing', 'Brass Components', 'Titanium Tech', 'Nickel Processors',
        'Chemical Solutions', 'Oil Distributors', 'Fluid Tech', 'Coolant Makers', 'Epoxy Chemicals',
        'Bearing Manufacturers', 'Coupling Experts', 'Seal Specialists', 'Gasket Works', 'Hardware Traders',
        'Fasteners Plus', 'Nut Suppliers', 'Spring Factory', 'Pin Manufacturing', 'Chain Makers',
        'Pulley Works', 'Conveyor Systems', 'Motor Suppliers', 'Gearbox Company', 'Valve Manufacturers',
        'Pump Makers', 'Filter Specialists', 'Hose Distributors', 'Cable Makers', 'Connector Tech',
        'Electronics Supply', 'Resistor Company', 'Transistor Makers', 'Relay Specialists', 'Board Manufacturers',
        'Paint Suppliers', 'Chemical Traders', 'Grinding Tools', 'Welding Experts', 'Electrode Makers',
        'Safety Equipment Co', 'Footwear Plus', 'Helmet Manufacturers', 'Apparel Industrial', 'Cleaning Supplies'
    ],
    'City': np.random.choice(['Delhi', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 'Pune', 'Ahmedabad'], 50),
    'Rating': np.random.uniform(2.5, 5.0, 50).round(1),
    'On_Time_%': np.random.uniform(65, 99, 50).round(1)
})

print("=" * 80)
print("VENDOR MASTER (50 rows)")
print("=" * 80)
print(vendor_master.head(15))
print(f"\nTotal Vendors: {len(vendor_master)}")
print("\n")

# 3. PURCHASE ORDERS (50 rows)
base_date = datetime(2025, 11, 1)
purchase_orders = pd.DataFrame({
    'PO_No': [f'PO{str(i).zfill(5)}' for i in range(50001, 50051)],
    'Vendor_ID': np.random.choice(vendor_master['Vendor_ID'], 50),
    'Material_ID': np.random.choice(material_master['Material_ID'], 50),
    'Qty': np.random.randint(10, 500, 50),
    'PO_Date': [base_date - timedelta(days=np.random.randint(1, 60)) for _ in range(50)],
    'Delivery_Date': [base_date - timedelta(days=np.random.randint(0, 30)) for _ in range(50)],
    'Status': np.random.choice(['Delivered', 'In Transit', 'Pending', 'Cancelled'], 50, p=[0.65, 0.20, 0.10, 0.05]),
    'Value': np.random.uniform(5000, 100000, 50).round(2)
})

purchase_orders['PO_Date'] = pd.to_datetime(purchase_orders['PO_Date'])
purchase_orders['Delivery_Date'] = pd.to_datetime(purchase_orders['Delivery_Date'])

print("=" * 80)
print("PURCHASE ORDERS (50 rows)")
print("=" * 80)
print(purchase_orders.head(15))
print(f"\nTotal POs: {len(purchase_orders)}")
print("\n")

# 4. PRODUCTION ORDERS (50 rows)
production_orders = pd.DataFrame({
    'Order_No': [f'PROD{str(i).zfill(4)}' for i in range(1001, 1051)],
    'Material_ID': np.random.choice(material_master['Material_ID'], 50),
    'Planned_Qty': np.random.randint(100, 2000, 50),
    'Produced_Qty': np.random.randint(50, 2000, 50),
    'Delay_Days': np.random.randint(-5, 20, 50),
    'Status': np.random.choice(['Completed', 'In Progress', 'Delayed', 'On Hold'], 50, p=[0.55, 0.30, 0.10, 0.05])
})

print("=" * 80)
print("PRODUCTION ORDERS (50 rows)")
print("=" * 80)
print(production_orders.head(15))
print(f"\nTotal Production Orders: {len(production_orders)}")
print("\n")

# 5. QUALITY INSPECTION (50 rows)
quality_inspection = pd.DataFrame({
    'Inspection_ID': [f'QI{str(i).zfill(5)}' for i in range(80001, 80051)],
    'Material_ID': np.random.choice(material_master['Material_ID'], 50),
    'Inspected_Qty': np.random.randint(100, 1000, 50),
    'Rejected_Qty': np.random.randint(0, 100, 50),
    'Defect_Type': np.random.choice(['Dimension Mismatch', 'Surface Defect', 'Material Flaw', 'Assembly Error', 'No Defect'], 50, p=[0.25, 0.20, 0.15, 0.10, 0.30])
})

print("=" * 80)
print("QUALITY INSPECTION (50 rows)")
print("=" * 80)
print(quality_inspection.head(15))
print(f"\nTotal Inspections: {len(quality_inspection)}")
print("\n")

# Save all datasets
datasets = {
    'material_master': material_master,
    'vendor_master': vendor_master,
    'purchase_orders': purchase_orders,
    'production_orders': production_orders,
    'quality_inspection': quality_inspection
}

print("✓ All datasets generated successfully")
