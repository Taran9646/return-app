import {
  BlockStack,
  Box,
  Button,
  Card,
  InlineStack,
  Page,
  Text,
} from "@shopify/polaris";
import { Link } from "react-router";

export default function Index() {
  return (
    <Page title="ReturnPlus">
      <BlockStack gap="400">
        <Card>
          <BlockStack gap="200">
            <Text variant="headingMd" as="h2">
              Welcome to ReturnPlus
            </Text>
            <Text variant="bodyMd" as="p">
              Manage your return requests and streamline your return process.
            </Text>
          </BlockStack>
        </Card>

        <Card>
          <BlockStack gap="400">
            <Box>
              <Text variant="headingMd" as="h2">
                For Merchants (Admin)
              </Text>
            </Box>
            <BlockStack gap="300">
              <Box>
                <BlockStack gap="200">
                  <Text variant="headingSm" as="h3">
                    Admin Dashboard
                  </Text>
                  <Text variant="bodyMd" as="p">
                    View and manage all return requests, approve or reject returns, and access analytics.
                  </Text>
                  <InlineStack>
                    <Link to="/dashboard">
                      <Button>Go to Dashboard</Button>
                    </Link>
                  </InlineStack>
                </BlockStack>
              </Box>
            </BlockStack>
          </BlockStack>
        </Card>

        <Card>
          <BlockStack gap="400">
            <Box>
              <Text variant="headingMd" as="h2">
                For Customers (Portal)
              </Text>
            </Box>
            <BlockStack gap="300">
              <Box>
                <BlockStack gap="200">
                  <Text variant="headingSm" as="h3">
                    Customer Return Portal
                  </Text>
                  <Text variant="bodyMd" as="p">
                    Submit new return requests and view the status of your returns.
                  </Text>
                  <InlineStack>
                    <Link to="/portal/returns">
                      <Button>Access Portal</Button>
                    </Link>
                  </InlineStack>
                </BlockStack>
              </Box>
              <Box>
                <BlockStack gap="200">
                  <Text variant="headingSm" as="h3">
                    Track Returns
                  </Text>
                  <Text variant="bodyMd" as="p">
                    Check the status of your return requests using your order number.
                  </Text>
                  <InlineStack>
                    <Link to="/portal/returns/track">
                      <Button>Track Return</Button>
                    </Link>
                  </InlineStack>
                </BlockStack>
              </Box>
            </BlockStack>
          </BlockStack>
        </Card>
      </BlockStack>
    </Page>
  );
}
