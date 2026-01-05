import { useState } from "react";
import { Link } from "react-router";
import {
  Page,
  Card,
  Text,
  BlockStack,
  TextField,
  Checkbox,
  Button,
  Banner,
  InlineStack,
  Box,
} from "@shopify/polaris";

export default function SettingsPage() {
  const [returnWindowDays, setReturnWindowDays] = useState("30");
  const [requireApproval, setRequireApproval] = useState(true);
  const [autoApprove, setAutoApprove] = useState(false);
  const [returnInstructions, setReturnInstructions] = useState("");
  const [notificationEmail, setNotificationEmail] = useState("");

  return (
    <Page
      title="Return Settings"
      backAction={{ content: "Dashboard", url: "/" }}
    >
      <BlockStack gap="400">
        <Banner tone="info">
          <Text as="p" variant="bodyMd">
            Settings management will be available soon. Configure your return
            policies to streamline the return process for your customers.
          </Text>
        </Banner>

        <Card>
          <BlockStack gap="400">
            <Text as="h2" variant="headingMd">
              Return Policy Configuration
            </Text>

            <TextField
              label="Return window (days)"
              type="number"
              value={returnWindowDays}
              onChange={setReturnWindowDays}
              autoComplete="off"
              helpText="Number of days customers have to request a return after receiving their order"
            />

            <Checkbox
              label="Require manual approval for returns"
              checked={requireApproval}
              onChange={setRequireApproval}
              helpText="When enabled, all return requests must be manually reviewed and approved before processing"
            />

            <Checkbox
              label="Auto-approve eligible returns"
              checked={autoApprove}
              onChange={setAutoApprove}
              helpText="Automatically approve returns that meet your criteria (e.g., within return window, valid reason)"
            />

            <TextField
              label="Return instructions"
              value={returnInstructions}
              onChange={setReturnInstructions}
              multiline={4}
              autoComplete="off"
              helpText="Instructions shown to customers when they request a return (e.g., where to ship items, packaging requirements)"
            />

            <TextField
              label="Notification email"
              type="email"
              value={notificationEmail}
              onChange={setNotificationEmail}
              autoComplete="email"
              helpText="Email address to receive notifications about new return requests"
            />

            <Box paddingBlockStart="200">
              <InlineStack gap="300" align="start">
                <Button variant="primary" disabled>
                  Save settings
                </Button>
                <Link to="/">
                  <Button>Back to Dashboard</Button>
                </Link>
              </InlineStack>
            </Box>
          </BlockStack>
        </Card>
      </BlockStack>
    </Page>
  );
}