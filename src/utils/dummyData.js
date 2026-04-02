/* =========================================
   DUMMY DATA
========================================= */
export const dummyDashboardData = {
  todaySales: 12450,
  monthlySales: 238000,
  todayOrders: 48,
  pendingOrders: 6,
  lowStockCount: 3,
  todayWastageCost: 450,

  topItems: [
    { _id: 'Cappuccino', quantity: 120 },
    { _id: 'Chicken Sandwich', quantity: 95 },
    { _id: 'Cold Coffee', quantity: 82 },
    { _id: 'French Fries', quantity: 75 },
    { _id: 'Veg Burger', quantity: 64 }
  ],

  recentOrders: [
    { _id: 'ORD001', table: 4, amount: 450, status: 'paid' },
    { _id: 'ORD002', table: 2, amount: 720, status: 'preparing' },
    { _id: 'ORD003', table: 6, amount: 380, status: 'paid' },
    { _id: 'ORD004', table: 1, amount: 560, status: 'pending' },
    { _id: 'ORD005', table: 3, amount: 910, status: 'paid' }
  ]
}
