# BHCL SAP S/4HANA Manufacturing Analytics Project

A replica of an SAP S/4HANA embedded analytics solution for a PSU-style manufacturing company (BHCL).  
The project simulates real SAP MM, PP, QM data and builds interactive dashboards to analyze inventory, production, vendor performance, and quality issues.

---

## 1. Project Overview

This project models how a heavy manufacturing PSU (similar to BHEL/BHCL) could use SAP S/4HANA-style analytics to:

- Monitor real-time KPIs across inventory, production, vendors, and quality
- Identify root causes of production delays and quality problems
- Quantify financial impact (rejection cost, delays, working capital)
- Support data-driven decisions for plant management

The solution uses **simulated SAP-like datasets** and a **BI dashboard tool** (e.g., Power BI / Tableau / SAC-style design) to demonstrate end‑to‑end thinking:  
**business process → data model → analysis → dashboards → actions**.

> Note: All data is synthetic and created for learning and demonstration purposes only.

---

## 2. Tech Stack & SAP Context

**Technology / Tools**

- Data: CSV / Excel files
- Analytics: Excel / SQL-style logic / DAX (if Power BI)
- Visualization: Power BI (or equivalent BI tool)
- Documentation: Markdown (this README), project report

**SAP Functional Context**

The datasets are designed to reflect common SAP S/4HANA modules:

- **SAP MM (Materials Management)** – Material Master, stock levels, reorder data
- **SAP PP (Production Planning)** – Production orders, schedules, delays
- **SAP QM (Quality Management)** – Inspection lots, defects, rejections
- **SAP Procurement / Vendor Management** – Vendor performance, on‑time delivery

This makes the project relevant for SAP S/4HANA analytics, embedded analytics, and SAP Analytics Cloud style scenarios.

---

## 3. Features

- Simulated SAP-like data model across MM, PP, QM, and vendors
- 4 main dashboards:
  - Inventory Cockpit
  - Production Performance
  - Vendor Performance
  - Quality Analytics
- 15+ KPIs, including:
  - Production delay percentage
  - Rejection rate
  - Cost of poor quality
  - Materials below reorder level
  - Vendor reliability and on‑time delivery
- Root cause analysis connecting:
  - Inventory shortages → Vendor issues → Production delays → Quality problems
- 30‑day action plan with high‑level value/ROI estimates

---

## 4. Data Model

All data is stored in CSV / Excel files inside the `data/` folder.

### 4.1. Datasets

- `Material_Master.csv`  
  Represents material master and inventory information (SAP MM).  
  Example fields:
  - `Material_ID`
  - `Material_Description`
  - `Plant`
  - `Current_Stock`
  - `Reorder_Level`
  - `Safety_Stock`
  - `Lead_Time_Days`
  - `ABC_Class`
  - `Unit_Cost`

- `Vendor_Master.csv`  
  Represents vendor master and performance metrics.  
  Example fields:
  - `Vendor_ID`
  - `Vendor_Name`
  - `On_Time_Delivery_Pct`
  - `Avg_Lead_Time`
  - `Total_Spend`
  - `Defect_Rate`
  - `Reliability_Score`

- `Purchase_Orders.csv`  
  Represents purchase orders and delivery performance.  
  Example fields:
  - `PO_Number`
  - `Vendor_ID`
  - `Material_ID`
  - `PO_Qty`
  - `Delivery_Date_Planned`
  - `Delivery_Date_Actual`
  - `Delay_Days`

- `Production_Orders.csv`  
  Represents production orders and schedule adherence (SAP PP).  
  Example fields:
  - `Order_ID`
  - `Material_ID`
  - `Planned_Start`
  - `Planned_Finish`
  - `Actual_Start`
  - `Actual_Finish`
  - `Status` (On Time / Delayed)
  - `Work_Center`

- `Quality_Inspections.csv`  
  Represents quality inspection lots and defects (SAP QM).  
  Example fields:
  - `Inspection_Lot`
  - `Material_ID`
  - `Vendor_ID`
  - `Inspected_Qty`
  - `Rejected_Qty`
  - `Defect_Type`
  - `Rejection_Reason`
  - `Inspection_Date`

### 4.2. Relationships

- `Material_ID` links:
  - `Material_Master` ↔ `Production_Orders` ↔ `Purchase_Orders` ↔ `Quality_Inspections`
- `Vendor_ID` links:
  - `Vendor_Master` ↔ `Purchase_Orders` ↔ `Quality_Inspections`

This star‑like structure replicates how SAP S/4HANA exposes data via virtual data models and CDS views for embedded analytics.

---

## 5. Dashboards

The `dashboards/` folder contains the BI report file (e.g., `BHCL_Analytics.pbix`).

### 5.1. Inventory Cockpit

Shows overall inventory health and stock risk.

Typical visuals:

- KPI cards:
  - Total materials
  - Materials below reorder level
  - Total stock value
- Charts:
  - Current stock vs reorder level by material
  - Materials by ABC class
- Insights:
  - Identify critical materials at risk of stockout
  - Review safety stock levels and lead times

### 5.2. Production Performance

Focuses on production order delays and schedule adherence.

Typical visuals:

- KPI cards:
  - % of delayed production orders
  - Average delay days
- Charts:
  - Delayed vs on‑time orders
  - Delay days by material or work center
- Insights:
  - Highlight chronic delays and bottleneck work centers
  - Understand how delays link back to material or vendor issues

### 5.3. Vendor Performance

Evaluates vendor reliability and delivery quality.

Typical visuals:

- KPI cards:
  - Number of active vendors
  - Count of “reliable” vendors above a certain score
- Charts:
  - On‑time delivery percentage by vendor
  - Defect rate by vendor
- Insights:
  - Identify strategic vs problematic vendors
  - Support vendor consolidation and negotiation decisions

### 5.4. Quality Analytics

Analyzes defects, rejection rates, and cost of poor quality.

Typical visuals:

- KPI cards:
  - Overall rejection rate
  - Estimated monthly rejection cost
- Charts:
  - Defects by material
  - Defects by cause / reason
  - Vendor-wise rejection patterns
- Insights:
  - Prioritize materials and vendors causing major quality problems
  - Estimate financial impact of poor quality

---

## 6. How to Run the Project

1. **Clone the repository**


2. **Open the data**

- Navigate to the `data/` folder.
- Review the CSV/Excel files to understand the structure.

3. **Open the dashboard**

- Open `dashboards/BHCL_Analytics.pbix` in Power BI Desktop  
  (or the equivalent file in your BI tool).

4. **Refresh data**

- Click **Refresh** to ensure all relationships and measures are loaded.
- Use slicers and filters to explore materials, vendors, and periods.

---

## 7. Project Structure


---

## 8. Use Cases

This project can be used for:

- SAP S/4HANA / BI interview discussions  
- University / academic projects on ERP analytics  
- Demonstrations of manufacturing analytics concepts  
- Practice for data modeling, KPI design, and dashboard building

It is especially relevant for roles like:

- SAP Trainee / Junior SAP Consultant
- SAP MM/PP/QM Support Analyst
- BI / Analytics Engineer
- Operations / Manufacturing Analyst

---

## 9. Limitations & Notes

- All data is synthetic and for educational/demo use only.
- The project focuses on **analytics & process understanding**, not on actual SAP system configuration.
- In a real implementation, data would be sourced from SAP S/4HANA tables and CDS views, and dashboards might be built in SAP Analytics Cloud or Embedded Analytics apps.

---

## 10. Future Enhancements

Potential next steps:

- Connect to a live SAP or HANA demo system
- Rebuild dashboards in SAP Analytics Cloud
- Add more KPIs (OEE, throughput, capacity utilization)
- Implement role‑based views (plant manager vs quality engineer)
- Add predictive elements (forecasting defects or delays)

---

## 11. Contact

Created by: **[Your Name]**  
Interests: SAP S/4HANA, Manufacturing Analytics, BI Engineering  

Feel free to fork, experiment, or open issues for suggestions and improvements.
