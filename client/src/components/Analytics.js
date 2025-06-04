import React, { useMemo } from 'react';
import { Progress } from 'antd';

const Analytics = ({ allTransactions }) => {
  const categories = ['salary', 'tip', 'project', 'food', 'movie', 'bills', 'medical', 'fee', 'tax'];

  const categoryNames = {
    salary: "Salary",
    tip: "Tip",
    project: "Project",
    food: "Food",
    movie: "Movie",
    bills: "Bills",
    medical: "Medical",
    fee: "Fee",
    tax: "Tax",
  };

  // Total transactions calculation
  const totalTransaction = allTransactions?.length || 0;

  // Income/Expense transactions
  const totalIncomeTransactions = useMemo(() => {
    return allTransactions.filter((transaction) => transaction.type.toLowerCase() === 'income');
  }, [allTransactions]);

  const totalExpenseTransactions = useMemo(() => {
    return allTransactions.filter((transaction) => transaction.type.toLowerCase() === 'expense');
  }, [allTransactions]);

  // Percent calculations
  const totalIncomePercent = totalTransaction > 0 
    ? (totalIncomeTransactions.length / totalTransaction) * 100 
    : 0;

  const totalExpensePercent = totalTransaction > 0
    ? (totalExpenseTransactions.length / totalTransaction) * 100
    : 0;

  // Turnover calculations
  const totalTurnover = useMemo(() => {
    return allTransactions.reduce((acc, transaction) => acc + Number(transaction.amount), 0);
  }, [allTransactions]);

  const totalIncomeTurnover = useMemo(() => {
    return totalIncomeTransactions.reduce((acc, transaction) => acc + Number(transaction.amount), 0);
  }, [totalIncomeTransactions]);

  const totalExpenseTurnover = useMemo(() => {
    return totalExpenseTransactions.reduce((acc, transaction) => acc + Number(transaction.amount), 0);
  }, [totalExpenseTransactions]);

  const totalIncomeTurnoverPercent = totalTurnover === 0 ? 0 : (totalIncomeTurnover / totalTurnover) * 100;
  const totalExpenseTurnoverPercent = totalTurnover === 0 ? 0 : (totalExpenseTurnover / totalTurnover) * 100;

  return (
    <>
      {/* Original Total Transactions and Turnover Cards */}
      <div className="row m-3">
        <div className="col-md-6">
          <div className="card">
            <div className="card-header">
              Total Transactions: {totalTransaction}
            </div>
            <div className="card-body">
              <h5 className="text-success">Income Transactions: {totalIncomeTransactions.length}</h5>
              <h5 className="text-danger">Expense Transactions: {totalExpenseTransactions.length}</h5>
              <h6>Income %: {totalIncomePercent.toFixed(2)}%</h6>
              <h6>Expense %: {totalExpensePercent.toFixed(2)}%</h6>
              <div className="d-flex justify-content-center">
                <Progress
                  type="circle"
                  strokeColor="#ff4d4f"
                  className="mx-2"
                  percent={totalIncomePercent.toFixed(0)}
                />
                <Progress
                  type="circle"
                  strokeColor="#ff4d4f"
                  className="mx-2"
                  percent={totalExpensePercent.toFixed(0)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-header">Total Turnover: ₹{totalTurnover}</div>
            <div className="card-body">
              <h5 className="text-success">Income Turnover: ₹{totalIncomeTurnover}</h5>
              <h5 className="text-danger">Expense Turnover: ₹{totalExpenseTurnover}</h5>
              <h6>Income %: {totalIncomeTurnoverPercent.toFixed(2)}%</h6>
              <h6>Expense %: {totalExpenseTurnoverPercent.toFixed(2)}%</h6>
              <div className="d-flex justify-content-center">
                <Progress
                  type="circle"
                  strokeColor="#ff4d4f"
                  className="mx-2"
                  percent={totalIncomeTurnoverPercent.toFixed(0)}
                />
                <Progress
                  type="circle"
                  strokeColor="#ff4d4f"
                  className="mx-2"
                  percent={totalExpenseTurnoverPercent.toFixed(0)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Updated Category Sections */}
      <div className="row mt-3">
        <div className="col-md-6">
          <div className="category-section">
            <h4 className="category-header">Categorywise Income</h4>
            {categories.map((category) => {
              const categoryIncomeTransactions = allTransactions.filter(
                transaction => transaction.type.toLowerCase() === 'income' && 
                              transaction.category?.toLowerCase() === category
              );
              
              const categoryIncomeTurnover = categoryIncomeTransactions.reduce(
                (acc, transaction) => acc + Number(transaction.amount),
                0
              );

              return (
                categoryIncomeTransactions.length > 0 && (
                  <div className="category-card" key={category}>
                    <h5>{categoryNames[category]}</h5>
                    <Progress
                      percent={
                        totalIncomeTurnover === 0
                          ? 0
                          : ((categoryIncomeTurnover / totalIncomeTurnover) * 100).toFixed(0)
                      }
                      strokeColor="#ff4d4f"
                    />
                  </div>
                )
              );
            })}
          </div>
        </div>

        <div className="col-md-6">
          <div className="category-section">
            <h4 className="category-header">Categorywise Expense</h4>
            {categories.map((category) => {
              const categoryExpenseTransactions = allTransactions.filter(
                transaction => transaction.type.toLowerCase() === 'expense' && 
                              transaction.category?.toLowerCase() === category
              );
              
              const categoryExpenseTurnover = categoryExpenseTransactions.reduce(
                (acc, transaction) => acc + Number(transaction.amount),
                0
              );

              return (
                categoryExpenseTransactions.length > 0 && (
                  <div className="category-card" key={category}>
                    <h5>{categoryNames[category]}</h5>
                    <Progress
                      percent={
                        totalExpenseTurnover === 0
                          ? 0
                          : ((categoryExpenseTurnover / totalExpenseTurnover) * 100).toFixed(0)
                      }
                      strokeColor="#ff4d4f"
                    />
                  </div>
                )
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;