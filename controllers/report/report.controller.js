import { getOverviewData ,getCurrentMonthCategoryTotals} from "../../services/report/report.service.js";
 
export const getOverview = async (req, res) => {
  try {
    const overview = await getOverviewData();

    const totalSpent = Number(overview.totalSpent) || 0;
    const averagePerDay = Number(overview.averagePerDay) || 0;

    let categories = "-";
    if (Array.isArray(overview.uniqueCategories) && overview.uniqueCategories.length > 0) {
      categories = overview.uniqueCategories.join(", ");
    } else if (overview.uniqueCategories) {
      categories = overview.uniqueCategories.toString();
    }

    const data = {
      totalSpent: `₹${totalSpent.toFixed(2)}`,
      averagePerDay: `₹${averagePerDay.toFixed(2)}`,
      topCategory: overview.topCategory || "-",
      categories: categories
    };

    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getCategoryTotals = async (req, res) => {
  try {
    const totals = await getCurrentMonthCategoryTotals();
    res.status(200).json(totals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};
