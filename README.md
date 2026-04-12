# 📊 E-commerce Analytics — SQL + Power BI

An end-to-end data analytics project that analyzes **customer behavior, product performance, and revenue dynamics** using **SQL for data modeling** and **Power BI for visualization**.

This project simulates how a real data analyst supports **marketing, product, and leadership teams** with data-driven insights.

---

## 🚀 Business Questions Answered

This project was built to answer real business problems.

### 👥 Customer
- Who are our highest-value customers?
- How many customers are one-time vs repeat?
- What is the churn rate?
- How skewed is revenue toward VIP customers?

### 💰 Revenue
- How does revenue change month-to-month?
- Which countries generate the most revenue?
- How dependent is the business on new customers?

### 📦 Product
- Which products generate the most revenue?
- Which products have high customer retention?
- Which products combine **high retention + high revenue** (leverage products)?

---

## 🗂 Dataset

**Source:** UCI Online Retail Dataset  
**URL:** https://archive.ics.uci.edu/ml/datasets/Online+Retail  

**Columns**
- InvoiceNo  
- CustomerID  
- InvoiceDate  
- StockCode  
- Description  
- Quantity  
- UnitPrice  
- Country  

---

## 🛠 Tech Stack

| Layer | Tool |
|------|------|
| Data Cleaning | SQL |
| Data Modeling | SQL |
| Business Logic | SQL + DAX |
| Visualization | Power BI |
| Reporting | Power BI Dashboards |
| Version Control | GitHub |

---

## 📊 Dashboards Built

The Power BI report contains **three business-focused pages**.

---

### 1️⃣ Executive Overview  
High-level view for leadership:

- Total Revenue  
- Total Customers  
- Churn %  
- Repeat %  
- Monthly Revenue Trend  
- Revenue by Country  
- One-Time vs Repeat Customers  

**Key Insight:**  
Almost **50% of customers churn**, meaning revenue is highly dependent on **new customer acquisition** instead of loyalty.

---

### 2️⃣ Customer Intelligence  
Deep-dive into customer behavior:

- Top 10 Customers by Revenue  
- Order Frequency Distribution  
- Customer Retention Rate  
- Revenue vs Orders (VIP vs casual buyers)

**Key Insight:**  
Revenue is **heavily skewed toward a small group of high-value customers**, creating a strong opportunity for **VIP retention strategies**.

---

### 3️⃣ Product & Revenue Leverage  
Identifies product-level business leverage:

- Top 10 Products by Revenue  
- Customers vs Product Retention  
- Product Retention vs Product Revenue  

**Key Insight:**  
Only a **small number of products** combine **high retention + high revenue**, making them ideal for **promotions, bundles, and inventory prioritization**.

---

📁 Repository Structure
ecommerce-sql-powerbi-analysis/
│
├── sql/
│   └── ecommerce_analysis.sql      # All SQL queries used
│
├── powerbi/
│   └── ecommerce_dashboard.pbix    # Power BI file
│
├── screenshots/
│   ├── executive_overview.png
│   ├── customer_intelligence.png
│   └── product_leverage.png
│
└── README.md


---

## 📷 Dashboard Preview

Screenshots of all three dashboard pages are included in the `/screenshots` folder.

---

## 🧠 What This Project Demonstrates

- Writing **real business SQL**, not toy queries  
- Customer segmentation (one-time vs repeat vs churn)  
- Retention and loyalty analysis  
- Revenue concentration & VIP detection  
- Product-level leverage modeling  
- Executive-ready Power BI dashboards  

This mirrors how analytics teams operate in real companies.

---

## Business Interpretation & Recommendations
Insight 1 = Engagement problem 
1)Insight:
Most low-value customers churn within 7 days because interact with only one product category and show low engagement beyond their first order.

Why this is happening (data-backed reasoning):
Customer-level analysis shows churned users have significantly fewer product interactions and category diversity compared to retained customers.

Business Decision:
Improve early-stage product discovery instead of relying on discounts to drive repeat purchases.

Action:
Introduce personalized product recommendations and category highlights within the first week after purchase, focusing on related or complementary products.

Expected Impact:
Increasing product discovery could improve repeat purchase rates by 5–8%, leading to higher customer lifetime value without additional acquisition spend


Insight 2 — Country imbalance

Insight:
Revenue is heavily concentrated in one country, while other countries show lower repeat rates and contribution.

Why (data-backed):
Customer cohorts outside the dominant country have lower order frequency and higher early churn within the first 30 days.

Business Decision:
Adopt an ROI-driven international strategy instead of equal expansion.

Action:
Focus marketing and retention efforts on the dominant country and run controlled experiments in one secondary country.

Expected Impact:
Improved marketing ROI and reduced wasted spend in low-performing regions.


🔹 Insight 3 — Monetary problem

Insight:
Customers with low first-order value are significantly more likely to churn.

Why (data-backed):
Data shows repeat customers have higher initial order value compared to churned users.

Business Decision:
Increase first-order value to improve long-term retention.

Action:
Introduce bundles or minimum-order incentives for first-time buyers.

Expected Impact:
Higher initial engagement leading to increased repeat purchase probability.

## 📬 Author

**Srinith Samala**  
Aspiring Data Analyst  
SQL • Power BI • Business Analytics  