# 📊 E-commerce Retention & Revenue Analysis — SQL + Power BI

## 📌 Project Overview

An end-to-end data analytics project focused on understanding customer behaviour, revenue fluctuations, customer churn, and product performance using SQL and Power BI.

The main objective is to identify potential revenue risks, understand customer purchasing patterns, and recommend strategies to improve customer retention and revenue stability.

---

## 🎯 Business Problem

The e-commerce business experiences fluctuations in monthly revenue and a high customer churn rate.

This project aims to understand:

- Why monthly revenue is unstable.
- How many customers return to make repeat purchases.
- How much revenue depends on high-value customers.
- Which products generate high revenue and repeat purchases.
- Which countries contribute the most revenue.

---

## 🗂 Dataset

**Source:** UCI Online Retail II Dataset

**Dataset URL:** [https://archive.ics.uci.edu/ml/datasets/Online+Retail](https://archive.ics.uci.edu/dataset/502/online+retail+ii)

**Records analyzed:** 541k+ transactions

### Dataset Columns

- InvoiceNo
- CustomerID
- InvoiceDate
- StockCode
- Description
- Quantity
- UnitPrice
- Country

---

## 🛠 Tools & Technologies

| Tool | Purpose |
|---|---|
| SQL | Data cleaning, transformation and analysis |
| CTEs & Window Functions | Advanced data analysis |
| DAX | Business metrics and KPI calculations |
| Power BI | Dashboard development and visualization |
| GitHub | Project documentation and version control |

---

## ⚙️ Project Workflow

1. Cleaned transactional data and handled missing customer IDs.
2. Calculated revenue using quantity and unit price.
3. Analyzed monthly revenue trends.
4. Segmented customers into one-time and repeat customers.
5. Identified inactive customers using their last purchase date.
6. Analyzed customer revenue contribution and product-level retention.
7. Developed three interactive Power BI dashboards.
8. Identified business insights and recommended retention strategies.

---

## 📊 Dashboards

### 1️⃣ Executive Overview

Provides a high-level view of overall business performance.

**Key Metrics:**

- Total Revenue
- Total Customers
- Customer Churn Rate
- Repeat Customer Rate
- Monthly Revenue Trend
- Revenue by Country
- One-Time vs Repeat Customers

**Key Finding:**

Approximately 51% of customers were classified as churned based on the defined inactivity threshold. Monthly revenue fluctuated between approximately £400K and £1.1M, highlighting potential revenue stability risks.

---

### 2️⃣ Customer Intelligence

Focuses on understanding customer purchasing behaviour and revenue contribution.

**Key Visualizations:**

- Top 10 Customers by Revenue
- Order Frequency Distribution
- Customer Retention Rate
- Customer Revenue vs Order Frequency

**Key Finding:**

A significant portion of revenue is concentrated among a small group of high-value customers. This highlights the importance of retaining valuable customers and encouraging repeat purchases.

---

### 3️⃣ Product & Revenue Leverage

Identifies products that contribute to both revenue and repeat purchasing behaviour.

**Key Visualizations:**

- Top 10 Products by Revenue
- Customers vs Product Retention
- Product Retention vs Product Revenue

**Key Finding:**

Some products generate both high revenue and strong repeat purchasing behaviour. These products can be considered for promotions, product bundles, and inventory prioritization.

---

## 💡 Business Insights & Recommendations

### Insight 1 — High Customer Churn

**Finding:**

Approximately 51% of customers were classified as inactive based on their last purchase date.

**Business Recommendation:**

- Introduce targeted customer reactivation campaigns.
- Provide personalized product recommendations.
- Encourage one-time customers to make a second purchase.

**Expected Benefit:**

Improved customer engagement and potential growth in repeat purchases.

---

### Insight 2 — Geographic Revenue Concentration

**Finding:**

A large portion of total revenue comes from the United Kingdom, creating dependency on a single market.

**Business Recommendation:**

- Strengthen customer retention in the UK.
- Run controlled marketing experiments in secondary markets.
- Evaluate customer behaviour before expanding internationally.

**Expected Benefit:**

Reduced geographic dependency and better allocation of marketing resources.

---

### Insight 3 — Customer Revenue Concentration

**Finding:**

High-value customers contribute a significant portion of overall revenue.

**Business Recommendation:**

- Introduce personalized loyalty programs for high-value customers.
- Identify valuable customers who have become inactive.
- Prioritize these customers in reactivation campaigns.

**Expected Benefit:**

Reduced customer-related revenue risk and improved customer loyalty.

---

### Insight 4 — Product-Level Retention

**Finding:**

Certain products combine high revenue contribution with strong repeat purchasing behaviour.

**Business Recommendation:**

- Prioritize these products in marketing campaigns.
- Create relevant product bundles.
- Consider product demand and repeat purchases during inventory planning.

**Expected Benefit:**

Potential improvement in repeat purchases and revenue performance.

---

## 📐 Analytical Methodology

- **Revenue:** Quantity × Unit Price.
- **Customer Churn:** Customers whose last purchase occurred before June 1, 2011.
- **Repeat Customers:** Customers who placed more than one distinct order.
- **Product Retention:** Customers who purchased the same product across multiple distinct months.
- **Revenue Concentration:** Revenue contribution from high-value customers.

---

## ⚠️ Project Limitations

- Customer churn is based on a fixed inactivity threshold rather than confirmed customer loss.
- Product retention measures multi-month repurchase behaviour.
- Transactions with missing customer IDs are excluded from customer analysis.
- Returns and cancellations may influence revenue and purchasing metrics.
- The analysis identifies historical patterns and potential business risks, not direct causal relationships.
- Business recommendations are proposed strategies and have not been implemented or experimentally validated.

---

## 📁 Repository Structure

    ecommerce-sql-powerbi-analysis/
    │
    ├── sql/
    │   └── ecommerce_analysis.sql
    │
    ├── powerbi/
    │   └── ecommerce_dashboard.pbix
    │
    ├── screenshots/
    │   ├── executive_overview.png
    │   ├── customer_intelligence.png
    │   └── product_leverage.png
    │
    └── README.md

---

## 📷 Dashboard Preview

Screenshots of all three Power BI dashboards are available in the screenshots folder.

---

## 🧠 Skills Demonstrated

- SQL data cleaning and transformation
- CTEs and window functions
- Customer churn and retention analysis
- Customer segmentation
- Revenue concentration analysis
- Product performance analysis
- Power BI dashboard development
- DAX calculations
- Business problem-solving
- Data storytelling

---

## 📌 Conclusion

This project demonstrates how transactional data can be used to understand customer behaviour, identify revenue risks, and support business decisions.

The analysis highlights opportunities to improve customer retention, protect revenue from high-value customers, and prioritize products with strong repeat purchasing behaviour.

---

## 👤 Author

**Srinith Samala**

Aspiring Data Analyst

SQL | Power BI | Python | Business Analytics
