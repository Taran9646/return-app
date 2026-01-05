export const run: ActionRun = async ({ params, logger, api, connections }) => {
  const orders = await api.shopifyOrder.findMany({
    first: 20,
    sort: { createdAt: "Descending" },
    select: {
      id: true,
      name: true,
      email: true,
      shopId: true,
      createdAt: true
    }
  });

  return orders;
};
