"""Make the small summary file behind the sales dashboard page.

Input : retail.duckdb from the online-retail-analysis project (table clean_sales).
Data  : Online Retail II (Daqing Chen), UCI Machine Learning Repository, CC BY 4.0.
Output: src/data/sales-dashboard.json (totals only, no customer IDs).

Run:  python scripts/build_sales_data.py path/to/retail.duckdb
"""
import json
import sys
from pathlib import Path

import duckdb

OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "sales-dashboard.json"
# December 2011 ends on day 9, so it is not shown as a month (same rule as the project).
MONTHS_END = "2011-12-01"


def view(con, where, params):
    """Totals, top countries and top products for one selection of rows."""
    revenue, orders, customers = con.execute(
        f"SELECT SUM(revenue), COUNT(DISTINCT invoice), COUNT(DISTINCT customer_id) "
        f"FROM clean_sales WHERE {where}", params).fetchone()
    countries = con.execute(
        f"SELECT country, SUM(revenue) r FROM clean_sales WHERE {where} "
        f"GROUP BY country ORDER BY r DESC, country LIMIT 5", params).fetchall()
    products = con.execute(
        f"SELECT MAX(description), SUM(revenue) r FROM clean_sales WHERE {where} "
        f"GROUP BY stockcode ORDER BY r DESC, stockcode LIMIT 5", params).fetchall()
    return {
        "revenue": round(revenue),
        "orders": orders,
        "customers": customers,
        "countries": [[name, round(r)] for name, r in countries],
        "products": [[name.strip(), round(r)] for name, r in products],
    }


def main(db):
    con = duckdb.connect(db, read_only=True)
    months = [row[0] for row in con.execute(
        "SELECT DISTINCT strftime(invoicedate, '%Y-%m') AS m FROM clean_sales "
        "WHERE invoicedate < ? ORDER BY m", [MONTHS_END]).fetchall()]
    data = {
        "currency": "GBP",
        "all": view(con, "TRUE", []),
        "months": [{"month": m, **view(con, "strftime(invoicedate, '%Y-%m') = ?", [m])}
                   for m in months],
    }
    OUT.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")

    total = data["all"]
    print(f"revenue {total['revenue']:,}  orders {total['orders']:,}  customers {total['customers']:,}")
    print("top product:", total["products"][0])
    print("months:", len(months), months[0], "to", months[-1])
    for m in data["months"]:
        if m["month"] in ("2010-11", "2011-11"):
            print(m["month"], f"{m['revenue']:,}")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
