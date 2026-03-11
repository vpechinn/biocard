fetch("/api/stats")
  .then((res) => res.json())
  .then((data) => {
    const users = document.getElementById("users");
    const sales = document.getElementById("sales");
    const revenue = document.getElementById("revenue");

    const aUsers = document.getElementById("a-users");
    const aSales = document.getElementById("a-sales");
    const aRevenue = document.getElementById("a-revenue");

    if (users) users.textContent = data.users;
    if (sales) sales.textContent = data.sales;
    if (revenue) revenue.textContent = data.revenue;

    if (aUsers) aUsers.textContent = data.users;
    if (aSales) aSales.textContent = data.sales;
    if (aRevenue) aRevenue.textContent = data.revenue;
  });
