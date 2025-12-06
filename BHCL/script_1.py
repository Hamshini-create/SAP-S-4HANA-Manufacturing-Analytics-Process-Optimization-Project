
# ANALYSIS LAYER
print("\n" + "=" * 80)
print("CRITICAL ANALYSIS METRICS")
print("=" * 80 + "\n")

# 1. Materials Below Reorder Level
below_reorder = material_master[material_master['Current_Stock'] < material_master['Reorder_Level']].copy()
below_reorder['Shortage'] = below_reorder['Reorder_Level'] - below_reorder['Current_Stock']
below_reorder = below_reorder.sort_values('Shortage', ascending=False)

print("1. MATERIALS BELOW REORDER LEVEL")
print("-" * 80)
print(f"Total Materials: {len(below_reorder)} / {len(material_master)}")
print(f"Critical Level: {len(below_reorder[below_reorder['Shortage'] > 200])} materials >200 units short\n")
print(below_reorder[['Material_ID', 'Name', 'Current_Stock', 'Reorder_Level', 'Shortage', 'Plant']].head(10))
print("\n")

# 2. Production Delays Analysis
delayed_orders = production_orders[production_orders['Delay_Days'] > 0]
delayed_pct = (len(delayed_orders) / len(production_orders)) * 100
avg_delay = delayed_orders['Delay_Days'].mean()

print("2. PRODUCTION DELAYS")
print("-" * 80)
print(f"Total Orders: {len(production_orders)}")
print(f"Delayed Orders: {len(delayed_orders)} ({delayed_pct:.1f}%)")
print(f"Average Delay: {avg_delay:.1f} days")
print(f"Max Delay: {delayed_orders['Delay_Days'].max()} days\n")
print(delayed_orders[['Order_No', 'Material_ID', 'Planned_Qty', 'Produced_Qty', 'Delay_Days', 'Status']].head(10))
print("\n")

# 3. Production Performance by Material
prod_performance = production_orders.copy()
prod_performance['Fulfillment_%'] = (prod_performance['Produced_Qty'] / prod_performance['Planned_Qty'] * 100).round(1)
prod_perf_summary = prod_performance.groupby('Status').agg({
    'Order_No': 'count',
    'Fulfillment_%': 'mean',
    'Delay_Days': 'mean'
}).round(2)
prod_perf_summary.columns = ['Count', 'Avg_Fulfillment_%', 'Avg_Delay_Days']

print("3. PRODUCTION PERFORMANCE BY STATUS")
print("-" * 80)
print(prod_perf_summary)
print("\n")

# 4. Vendor Performance Analysis
po_with_vendor = purchase_orders.merge(vendor_master[['Vendor_ID', 'On_Time_%', 'Rating']], on='Vendor_ID')
po_with_vendor['Days_Delay'] = (po_with_vendor['Delivery_Date'] - po_with_vendor['PO_Date']).dt.days

vendor_perf = po_with_vendor.groupby('Vendor_ID').agg({
    'PO_No': 'count',
    'Value': 'sum',
    'Status': lambda x: (x == 'Delivered').sum() / len(x) * 100
}).round(2)
vendor_perf.columns = ['PO_Count', 'Total_Value', 'Delivery_Rate_%']
vendor_perf = vendor_perf.sort_values('Delivery_Rate_%', ascending=False)

print("4. VENDOR PERFORMANCE (Top 10 by Delivery Rate)")
print("-" * 80)
print(vendor_perf.head(10))
print("\n")

# 5. Quality Metrics
quality_inspection['Rejection_%'] = (quality_inspection['Rejected_Qty'] / quality_inspection['Inspected_Qty'] * 100).round(2)
overall_rejection = quality_inspection['Rejection_%'].mean()
overall_defect_rate = (quality_inspection['Rejected_Qty'].sum() / quality_inspection['Inspected_Qty'].sum() * 100).round(2)

print("5. QUALITY METRICS")
print("-" * 80)
print(f"Total Inspections: {len(quality_inspection)}")
print(f"Total Inspected Qty: {quality_inspection['Inspected_Qty'].sum()}")
print(f"Total Rejected Qty: {quality_inspection['Rejected_Qty'].sum()}")
print(f"Overall Rejection Rate: {overall_defect_rate}%")
print(f"Average Rejection_%: {overall_rejection:.2f}%\n")

defect_summary = quality_inspection.groupby('Defect_Type').agg({
    'Inspection_ID': 'count',
    'Rejected_Qty': 'sum'
}).sort_values('Rejected_Qty', ascending=False)
defect_summary.columns = ['Count', 'Rejected_Units']
print("Defects by Type:")
print(defect_summary)
print("\n")

# 6. Top Performing Materials (by quality)
mat_quality = quality_inspection.groupby('Material_ID').agg({
    'Inspected_Qty': 'sum',
    'Rejected_Qty': 'sum'
})
mat_quality['Rejection_%'] = (mat_quality['Rejected_Qty'] / mat_quality['Inspected_Qty'] * 100).round(2)
mat_quality = mat_quality.sort_values('Rejection_%', ascending=False)

print("6. MATERIALS WITH HIGHEST REJECTION RATE")
print("-" * 80)
print(mat_quality.head(10))
print("\n")

# 7. Inventory Value Analysis
inventory_value = material_master.copy()
inventory_value['Stock_Value'] = inventory_value['Current_Stock'] * inventory_value['Price']
inventory_summary = inventory_value.groupby('Type').agg({
    'Material_ID': 'count',
    'Current_Stock': 'sum',
    'Stock_Value': 'sum'
}).round(2)
inventory_summary.columns = ['Material_Count', 'Total_Stock_Units', 'Stock_Value']

print("7. INVENTORY VALUE BY MATERIAL TYPE")
print("-" * 80)
print(inventory_summary)
print(f"\nTotal Inventory Value: ₹{inventory_value['Stock_Value'].sum():,.2f}")
print("\n")

# 8. PO Value Distribution and Status
po_status_analysis = purchase_orders.groupby('Status').agg({
    'PO_No': 'count',
    'Value': ['sum', 'mean'],
    'Qty': 'sum'
}).round(2)

print("8. PURCHASE ORDER STATUS ANALYSIS")
print("-" * 80)
print(po_status_analysis)
print(f"\nTotal PO Value: ₹{purchase_orders['Value'].sum():,.2f}")
print("\n")

# 9. Plant-wise Performance
plant_inventory = material_master.groupby('Plant').agg({
    'Material_ID': 'count',
    'Current_Stock': 'sum',
    'Price': 'sum'
}).round(2)

print("9. PLANT-WISE INVENTORY SUMMARY")
print("-" * 80)
print(plant_inventory)
print("\n")

# Export analysis data for dashboards
analysis_data = {
    'below_reorder': below_reorder[['Material_ID', 'Name', 'Current_Stock', 'Reorder_Level', 'Shortage']].head(15).to_dict('records'),
    'delayed_orders': delayed_orders[['Order_No', 'Material_ID', 'Delay_Days']].head(10).to_dict('records'),
    'prod_performance': prod_perf_summary.to_dict(),
    'vendor_perf': vendor_perf.head(15).to_dict(),
    'quality_metrics': {
        'overall_rejection': float(overall_defect_rate),
        'total_inspections': len(quality_inspection),
        'defect_types': defect_summary.to_dict()
    }
}

print("\n✓ Analysis complete - Ready for dashboard generation")
