/* =====================================================
   EDIT YOUR PROJECTS HERE
   - images: put your screenshots in the "images" folder
     and list the file names below (png, jpg or webp).
   - If a file is missing, a sample dashboard shows instead.
   ===================================================== */
const PROJECTS = [
  {
    title: "Sales performance dashboard",
    filter: ["powerbi"],
    tools: ["Power BI", "DAX", "SQL"],
    color: "#F2C811",
    images: ["images/sales-dashboard-1.png", "images/sales-dashboard-2.png"],
    summary: "Interactive dashboard tracking revenue, profit and regional performance.",
    result: "Result: cut weekly reporting time by 60%.",
    problem: "Managers were building sales reports by hand every week, which was slow and often had errors.",
    steps: ["Pulled sales data from SQL Server", "Cleaned and modelled the tables in Power Query", "Wrote DAX measures for revenue, profit and growth", "Built pages with slicers for region, product and month"],
    insights: ["Two regions produced over half of total revenue", "Profit dropped on heavily discounted products", "Sales peaked in the last two weeks of each month"],
    link: "#", linkLabel: "Open live report"
  },
  {
    title: "Customer churn analysis",
    filter: ["python"],
    tools: ["Python", "Pandas", "Matplotlib"],
    color: "#E8943A",
    images: ["images/churn-1.png"],
    summary: "Explored customer behaviour to find the factors that predict churn.",
    result: "Result: identified the top 3 churn drivers.",
    problem: "The company was losing customers and did not know why.",
    steps: ["Loaded and inspected the dataset with Pandas", "Handled missing values and fixed data types", "Compared churned and active customers with charts", "Ranked the factors linked to churn"],
    insights: ["Customers on monthly contracts left the most", "Churn was highest in the first 6 months", "Support complaints were a strong warning sign"],
    link: "#", linkLabel: "View on GitHub"
  },
  {
    title: "Retail database analysis",
    filter: ["sql"],
    tools: ["SQL", "CTEs", "Window functions"],
    color: "#2F6FB5",
    images: ["images/sql-1.png"],
    summary: "Queries that answer business questions on sales, stock and customers.",
    result: "Result: 25 reusable queries documented.",
    problem: "The team needed quick answers from a large retail database without waiting for reports.",
    steps: ["Studied the table relationships", "Wrote joins and aggregations for key questions", "Used CTEs and window functions for rankings and running totals", "Documented every query with comments"],
    insights: ["Top 10% of customers gave most of the revenue", "Several products were overstocked", "Repeat purchases rose after a loyalty offer"],
    link: "#", linkLabel: "View queries"
  },
  {
    title: "Budget and expense tracker",
    filter: ["excel"],
    tools: ["Excel", "Pivot tables", "XLOOKUP"],
    color: "#217346",
    images: ["images/excel-1.png"],
    summary: "Excel model tracking spending against budget by category.",
    result: "Result: one-click monthly summary.",
    problem: "Spending was recorded in many sheets, so nobody could see where the money went.",
    steps: ["Combined the sheets with Power Query", "Built pivot tables by category and month", "Added slicers and charts", "Used conditional formatting to flag overspending"],
    insights: ["Three categories caused most overspending", "Costs rose steadily in the last quarter"],
    link: "#", linkLabel: "Download workbook"
  },
  {
    title: "Data cleaning pipeline",
    filter: ["python", "sql"],
    tools: ["Python", "SQL", "Automation"],
    color: "#5B7DB1",
    images: ["images/pipeline-1.png"],
    summary: "Python script that pulls raw data from SQL and writes a clean table.",
    result: "Result: 98% data quality score.",
    problem: "Raw data had duplicates, blanks and inconsistent formats that broke every report.",
    steps: ["Connected Python to the database", "Removed duplicates and standardised formats", "Filled or flagged missing values", "Saved the clean table back automatically"],
    insights: ["Cleaning removed about 12% duplicate rows", "Reports now refresh without manual fixes"],
    link: "#", linkLabel: "View on GitHub"
  },
  {
    title: "HR analytics report",
    filter: ["excel", "powerbi"],
    tools: ["Excel", "Power BI"],
    color: "#7A9A2E",
    images: ["images/hr-1.png"],
    summary: "Report on hiring, attrition and department headcount.",
    result: "Result: attrition trends visible at a glance.",
    problem: "Leaders had no clear view of why employees were leaving.",
    steps: ["Prepared the HR data in Excel", "Loaded it into Power BI", "Created measures for attrition rate and tenure", "Designed a one-page summary view"],
    insights: ["Attrition was highest in the first year", "One department had double the company average"],
    link: "#", linkLabel: "View project"
  }
];