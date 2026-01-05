import { useFindMany } from "@gadgetinc/react";
import {
  Page,
  Card,
  Text,
  Badge,
  BlockStack,
  InlineStack,
  Box,
  DataTable,
} from "@shopify/polaris";
import { Link } from "react-router";
import { api } from "../api";

export default function Dashboard() {
  const [{ data, fetching, error }] = useFindMany(api.returnRequest, {
    sort: { createdAt: "Descending" },
    first: 10,
    select: {
      id: true,
      returnReason: true,
      returnStatus: true,
      createdAt: true,
      order: {
        name: true,
      },
      customer: {
        email: true,
      },
    },
  });

  if (fetching) {
    return (
      <Page title="Return Management Dashboard">
        <Text as="p" variant="bodyMd">
          Loading...
        </Text>
      </Page>
    );
  }

  if (error) {
    return (
      <Page title="Return Management Dashboard">
        <Text as="p" variant="bodyMd">
          Error loading data: {error.message}
        </Text>
      </Page>
    );
  }

  const totalCount = data?.length || 0;
  const pendingCount =
    data?.filter((request) => request.returnStatus === "pending").length || 0;
  const approvedCount =
    data?.filter((request) => request.returnStatus === "approved").length || 0;
  const rejectedCount =
    data?.filter((request) => request.returnStatus === "rejected").length || 0;

  const getStatusBadgeTone = (status: string) => {
    switch (status) {
      case "pending":
        return "warning";
      case "approved":
        return "success";
      case "rejected":
        return "critical";
      default:
        return "info";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const tableRows =
    data?.map((request) => [
      request.order?.name || "N/A",
      request.customer?.email || "N/A",
      request.returnReason,
      <Badge tone={getStatusBadgeTone(request.returnStatus)}>
        {request.returnStatus}
      </Badge>,
      formatDate(request.createdAt),
    ]) || [];

  return (
    <Page title="Return Management Dashboard">
      <BlockStack gap="500">
        <InlineStack gap="400">
          <Box width="25%">
            <Card>
              <BlockStack gap="200">
                <Text as="h2" variant="headingMd">
                  Total Returns
                </Text>
                <Text as="p" variant="heading2xl">
                  {totalCount}
                </Text>
              </BlockStack>
            </Card>
          </Box>
          <Box width="25%">
            <Card>
              <BlockStack gap="200">
                <Text as="h2" variant="headingMd">
                  Pending
                </Text>
                <Text as="p" variant="heading2xl">
                  {pendingCount}
                </Text>
              </BlockStack>
            </Card>
          </Box>
          <Box width="25%">
            <Card>
              <BlockStack gap="200">
                <Text as="h2" variant="headingMd">
                  Approved
                </Text>
                <Text as="p" variant="heading2xl">
                  {approvedCount}
                </Text>
              </BlockStack>
            </Card>
          </Box>
          <Box width="25%">
            <Card>
              <BlockStack gap="200">
                <Text as="h2" variant="headingMd">
                  Rejected
                </Text>
                <Text as="p" variant="heading2xl">
                  {rejectedCount}
                </Text>
              </BlockStack>
            </Card>
          </Box>
        </InlineStack>

        <Card>
          <BlockStack gap="400">
            <Text as="h2" variant="headingLg">
              Recent Return Requests
            </Text>
            <DataTable
              columnContentTypes={[
                "text",
                "text",
                "text",
                "text",
                "text",
              ]}
              headings={[
                "Order Name",
                "Customer Email",
                "Reason",
                "Status",
                "Date",
              ]}
              rows={tableRows}
            />
          </BlockStack>
        </Card>

        <InlineStack gap="300">
          <Link to="/returns">View All Returns</Link>
          <Link to="/settings">Settings</Link>
        </InlineStack>
      </BlockStack>
    </Page>
  );
}