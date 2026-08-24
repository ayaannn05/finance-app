export const calculateNetWorth = (assets: number, liabilities: number) => assets - liabilities;

export const calculateSavingsRate = (income: number, expenses: number) => {
  if (income <= 0) return 0;
  const savings = income - expenses;
  return Math.max(0, (savings / income) * 100);
};

export const calculateBudgetUsage = (spent: number, budget: number) => {
  if (budget <= 0) return 0;
  return (spent / budget) * 100;
};
