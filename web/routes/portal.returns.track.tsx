import { useState } from "react";
import { Page, Card, TextField, Button, Banner, BlockStack, Text, Badge } from "@shopify/polaris";
import { useFindMany } from "@gadgetinc/react";
import { api } from "../api";
import { Link } from "react-router";

export default function TrackReturn() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [searchCriteria, setSearchCriteria] = useState<{ orderName: string; email: string } | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [{ data, fetching, error }] = useFindMany(api.returnRequest, {
    filter: searchCriteria
      ? {
          AND: [
            {
              order: {
                name: {
                  equals: searchCriteria.orderName,
                },
              },
            },
            {
              customer: {
                email: {
                  equals: searchCriteria.email,
                },
              },
            },
          ],
        }
      : undefined,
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
    first: 10,
  });

  const handleTrack = () => {
    if (orderNumber.trim() && email.trim()) {
      setSearchCriteria({ orderName: orderNumber.trim(), email: email.trim() });
      setHasSearched(true);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge tone="success">Approved</Badge>;
      case "rejected":
        return <Badge tone="critical">Rejected</Badge>;
      case "pending":
        return <Badge tone="attention">Pending</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusMessage = (status: string) => {
    switch (status) {
      case "approved":
        return "Your return request has been approved. You should receive further instructions via email.";
      case "rejected":
        return "Your return request has been rejected. Please contact customer support for more information.";
      case "pending":
        return "Your return request is being reviewed. We'll notify you once a decision has been made.";
      default:
        return "";
    }
  };

  return (
    <Page title="Track Return Request">
      <BlockStack gap="400">
        <Card>
          <BlockStack gap="400">
            <Text as="h2" variant="headingMd">
              Enter your order details
            </Text>
            <TextField
              label="Order Number"
              value={orderNumber}
              onChange={setOrderNumber}
              placeholder="#1001"
              autoComplete="off"
            />
            <TextField
              label="Email Address"
              value={email}
              onChange={setEmail}
              type="email"
              placeholder="customer@example.com"
              autoComplete="email"
            />
            <Button onClick={handleTrack} variant="primary" loading={fetching} disabled={!orderNumber.trim() || !email.trim()}>
              Track Return
            </Button>
          </BlockStack>
        </Card>

        {hasSearched && !fetching && (
          <>
            {error && (
              <Banner tone="critical" title="Error">
                <Text as="p" variant="bodyMd">
                  An error occurred while searching for your return request. Please try again.
                </Text>
              </Banner>
            )}

            {!error && data && data.length === 0 && (
              <Banner tone="info" title="No return found">
                <BlockStack gap="200">
                  <Text as="p" variant="bodyMd">
                    No return request found for this order and email combination.
                  </Text>
                  <Text as="p" variant="bodyMd">
                    Please check your order number and email address, or{" "}
                    <Link to="/portal/returns/submit">submit a new return request</Link>.
                  </Text>
                </BlockStack>
              </Banner>
            )}

            {!error && data && data.length > 0 && (
              <BlockStack gap="400">
                {data.map((returnRequest) => (
                  <Card key={returnRequest.id}>
                    <BlockStack gap="400">
                      <BlockStack gap="200">
                        <Text as="h3" variant="headingMd">
                          Return Request Details
                        </Text>
                        <Text as="p" variant="bodyMd">
                          Order: {returnRequest.order?.name}
                        </Text>
                      </BlockStack>

                      <BlockStack gap="200">
                        <Text as="p" variant="bodyMd">
                          <strong>Status:</strong> {getStatusBadge(returnRequest.returnStatus)}
                        </Text>
                        <Text as="p" variant="bodyMd">
                          <strong>Reason:</strong> {returnRequest.returnReason}
                        </Text>
                        <Text as="p" variant="bodyMd">
                          <strong>Date Submitted:</strong>{" "}
                          {new Date(returnRequest.createdAt).toLocaleDateString()}
                        </Text>
                      </BlockStack>

                      {getStatusMessage(returnRequest.returnStatus) && (
                        <Banner tone={returnRequest.returnStatus === "approved" ? "success" : returnRequest.returnStatus === "rejected" ? "critical" : "info"}>
                          <Text as="p" variant="bodyMd">
                            {getStatusMessage(returnRequest.returnStatus)}
                          </Text>
                        </Banner>
                      )}
                    </BlockStack>
                  </Card>
                ))}

                <Text as="p" variant="bodyMd">
                  <Link to="/portal/returns/submit">Submit a new return request</Link>
                </Text>
              </BlockStack>
            )}
          </>
        )}
      </BlockStack>
    </Page>
  );
}