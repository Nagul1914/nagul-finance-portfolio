import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Nagul Meera Shaik | Financial Data Analyst Portfolio",
  description:
    "Financial Data Analyst and Financial Analyst portfolio focused on FP&A, variance analysis, KPI reporting, SQL, Python, Power BI, Tableau, Snowflake, and financial services analytics.",
  keywords: [
    "Financial Analyst",
    "Financial Data Analyst",
    "FP&A Analyst",
    "Power BI",
    "Tableau",
    "SQL",
    "Python",
    "Variance Analysis",
    "Budgeting and Forecasting",
    "KPI Reporting",
    "P&L Analysis"
  ],
  authors: [{ name: "Nagul Meera Shaik" }],
  openGraph: {
    title: "Nagul Meera Shaik | Financial Data Analyst Portfolio",
    description:
      "Finance analytics portfolio covering FP&A, KPI dashboards, forecasting, transaction monitoring, and financial reporting.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} bg-paper text-ink antialiased dark:bg-ink dark:text-white`}>
        {children}
      </body>
    </html>
  );
}
