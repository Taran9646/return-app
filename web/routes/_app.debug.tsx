import { useState } from "react";
import { Page, Card, DataTable, BlockStack, Text, Button } from "@shopify/polaris";
import { useFindMany } from "@gadgetinc/react";
import { api } from "../api";

export default function DebugPage() {
  const [copySuccess, setCopySuccess] = useState(false);

  const [{ data: orders, fetching: fetchingOrders, error: ordersError }] = useFindMany(api.shopifyOrder, {
    first: 10,
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      customer: {
        email: true,
      },
    },
  });

  const [{ data: customers, fetching: fetchingCustomers, error: customersError }] = useFindMany(api.shopifyCustomer, {
    first: 10,
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
    },
  });

  const handleCopyOrders = async () => {
    if (!orders) return;

    const orderDetails = orders.map((order) => ({
      id: order.id,
      name: order.name,
      email: order.email,
      customerEmail: order.customer?.email,
      createdAt: order.createdAt,
    }));

    try {
      await navigator.clipboard.writeText(JSON.stringify(orderDetails, null, 2));
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const orderRows =
    orders?.map((order) => [
      order.name || "-",
      order.email || "-",
      order.customer?.email || "-",
      order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "-",
    ]) || [];

  const customerRows =
    customers?.map((customer) => [
      customer.email || "-",
      customer.firstName || "-",
      customer.lastName || "-",
    ]) || [];

  return (
    <Page title="Debug: Orders & Customers">
      <BlockStack gap="400">
        <Card>
          <BlockStack gap="400">
            <BlockStack gap="200">
              <Text as="h2" variant="headingMd">
                Orders
              </Text>
              <Button onClick={handleCopyOrders} disabled={!orders || orders.length === 0}>
                {copySuccess ? "Copied!" : "Copy Order Details"}
              </Button>
            </BlockStack>
            {fetchingOrders && <Text as="p">Loading orders...</Text>}
            {ordersError && <Text as="p" tone="critical">Error loading orders: {ordersError.message}</Text>}
            {orders && orders.length > 0 && (
              <DataTable
                columnContentTypes={["text", "text", "text", "text"]}
                headings={["Order Name", "Order Email", "Customer Email", "Created At"]}
                rows={orderRows}
              />
            )}
            {orders && orders.length === 0 && <Text as="p">No orders found</Text>}
          </BlockStack>
        </Card>

        <Card>
          <BlockStack gap="400">
            <Text as="h2" variant="headingMd">
              Customers
            </Text>
            {fetchingCustomers && <Text as="p">Loading customers...</Text>}
            {customersError && <Text as="p" tone="critical">Error loading customers: {customersError.message}</Text>}
            {customers && customers.length > 0 && (
              <DataTable
                columnContentTypes={["text", "text", "text"]}
                headings={["Email", "First Name", "Last Name"]}
                rows={customerRows}
              />
            )}
            {customers && customers.length === 0 && <Text as="p">No customers found</Text>}
          </BlockStack>
        </Card>
      </BlockStack>
    </Page>
  );
}