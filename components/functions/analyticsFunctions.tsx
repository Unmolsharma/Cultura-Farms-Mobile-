type SliceData = {
    value: number;
    color: string;
    label: string;
    empiricalValue: number;
  };

  // getMonthlyTrends returns an array like this [{"count": 4, "expenditureType": "Fertilizer", "mostCommonName": "John", "totalAmount": 413}, {"count": 1, "expenditureType": "Seeds", "mostCommonName": "Corn Seeds ", "totalAmount": 99}, {"count": 3, "expenditureType": "Herbicide", "mostCommonName": "Super", "totalAmount": 392}]  
  type TrendItem = {
    count: number;
    expenditureType: string;
    mostCommonName: string;
    totalAmount: number;
  };
  
  function sortTrendsByAmount(trends: TrendItem[] | null): TrendItem[] {
    if (!trends) return []
    return trends.sort((a, b) => b.totalAmount - a.totalAmount);
  }

export { sortTrendsByAmount }