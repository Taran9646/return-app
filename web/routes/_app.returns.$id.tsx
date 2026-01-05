import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useFindOne, useAction } from "@gadgetinc/react";
import {
  Page,
  Card,
  Text,
  Badge,
  Button,
  BlockStack,
  InlineStack,
  Modal,
} from "@shopify/polaris";
import { api } from "../api";

export default function ReturnRequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [approveModalOpen, setApproveModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);

  const [{ data: returnRequest, fetching, error }] = useFindOne(
    api.returnRequest,
    id!,
    {
      select: {
        id: true,
        returnReason: true,
        returnStatus: true,
        createdAt: true,
        updatedAt: true,
        order: {
          name: true,
          totalPrice: true,
          createdAt: true,
        },
        customer: {
          email: true,
          firstName: true,
          lastName: true,
        },
        shop: {
          name: true,
        },
      },
    }
  );

  const [{ fetching: approveFetching, error: approveError }, approve] =
    useAction(api.returnRequest.approve);
  const [{ fetching: rejectFetching, error: rejectError }, reject] =
    useAction(api.returnRequest.reject);

  const handleApprove = async () => {
    try {
      await approve({ id: id! });
      shopify.toast.show("Return request approved successfully");
      setApproveModalOpen(false);
      navigate("/returns");
    } catch (err) {
      console.error("Error approving return request:", err);
    }
  };

  const handleReject = async () => {
    try {
      await reject({ id: id! });
      shopify.toast.show("Return request rejected successfully");
      setRejectModalOpen(false);
      navigate("/returns");
    } catch (err) {
      console.error("Error rejecting return request:", err);
    }
  };

  if (fetching) {
    return (
      <Page title="Return Request Details">
        <Card>
          <Text as="p" variant="bodyMd">
            Loading...
          </Text>
        </Card>
      </Page>
    );
  }

  if (error) {
    return (
      <Page title="Return Request Details">
        <Card>
          <Text as="p" variant="bodyMd" tone="critical">
            Error loading return request: {error.message}
          </Text>
        </Card>
      </Page>
    );
  }

  if (!returnRequest) {
    return (
      <Page title="Return Request Details">
        <Card>
          <Text as="p" variant="bodyMd">
            Return request not found
          </Text>
        </Card>
      </Page>
    );
  }

  const isPending = returnRequest.returnStatus === "pending";
  const statusBadgeTone =
    returnRequest.returnStatus === "approved"
      ? "success"
      : returnRequest.returnStatus === "rejected"
      ? "critical"
      : "attention";

  return (
    <>
      <Page
        title="Return Request Details"
        backAction={{ content: "Returns", url: "/returns" }}
      >
        <BlockStack gap="400">
          <Card>
            <BlockStack gap="400">
              <InlineStack align="space-between" blockAlign="center">
                <Text as="h2" variant="headingMd">
                  Return Details
                </Text>
                <Badge tone={statusBadgeTone}>
                  {returnRequest.returnStatus}
                </Badge>
              </InlineStack>
              <BlockStack gap="200">
                <Text as="p" variant="bodyMd">
                  <strong>Reason:</strong> {returnRequest.returnReason}
                </Text>
                <Text as="p" variant="bodyMd">
                  <strong>Created:</strong>{" "}
                  {new Date(returnRequest.createdAt).toLocaleString()}
                </Text>
                <Text as="p" variant="bodyMd">
                  <strong>Updated:</strong>{" "}
                  {new Date(returnRequest.updatedAt).toLocaleString()}
                </Text>
              </BlockStack>
            </BlockStack>
          </Card>

          {returnRequest.order && (
            <Card>
              <BlockStack gap="400">
                <Text as="h2" variant="headingMd">
                  Order Information
                </Text>
                <BlockStack gap="200">
                  <Text as="p" variant="bodyMd">
                    <strong>Order:</strong> {returnRequest.order.name}
                  </Text>
                  <Text as="p" variant="bodyMd">
                    <strong>Total:</strong> ${returnRequest.order.totalPrice}
                  </Text>
                  <Text as="p" variant="bodyMd">
                    <strong>Order Date:</strong>{" "}
                    {new Date(returnRequest.order.createdAt).toLocaleString()}
                  </Text>
                </BlockStack>
              </BlockStack>
            </Card>
          )}

          {returnRequest.customer && (
            <Card>
              <BlockStack gap="400">
                <Text as="h2" variant="headingMd">
                  Customer Information
                </Text>
                <BlockStack gap="200">
                  <Text as="p" variant="bodyMd">
                    <strong>Name:</strong> {returnRequest.customer.firstName}{" "}
                    {returnRequest.customer.lastName}
                  </Text>
                  <Text as="p" variant="bodyMd">
                    <strong>Email:</strong> {returnRequest.customer.email}
                  </Text>
                </BlockStack>
              </BlockStack>
            </Card>
          )}

          {isPending && (
            <Card>
              <InlineStack gap="400">
                <Button
                  variant="primary"
                  onClick={() => setApproveModalOpen(true)}
                  loading={approveFetching}
                >
                  Approve
                </Button>
                <Button
                  onClick={() => setRejectModalOpen(true)}
                  loading={rejectFetching}
                  tone="critical"
                >
                  Reject
                </Button>
              </InlineStack>
              {approveError && (
                <Text as="p" variant="bodyMd" tone="critical">
                  Error approving: {approveError.message}
                </Text>
              )}
              {rejectError && (
                <Text as="p" variant="bodyMd" tone="critical">
                  Error rejecting: {rejectError.message}
                </Text>
              )}
            </Card>
          )}
        </BlockStack>
      </Page>

      <Modal
        open={approveModalOpen}
        onClose={() => setApproveModalOpen(false)}
        title="Approve Return Request"
        primaryAction={{
          content: "Approve",
          onAction: handleApprove,
          loading: approveFetching,
        }}
        secondaryActions={[
          {
            content: "Cancel",
            onAction: () => setApproveModalOpen(false),
          },
        ]}
      >
        <Modal.Section>
          <Text as="p" variant="bodyMd">
            Are you sure you want to approve this return request?
          </Text>
        </Modal.Section>
      </Modal>

      <Modal
        open={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Reject Return Request"
        primaryAction={{
          content: "Reject",
          onAction: handleReject,
          loading: rejectFetching,
          destructive: true,
        }}
        secondaryActions={[
          {
            content: "Cancel",
            onAction: () => setRejectModalOpen(false),
          },
        ]}
      >
        <Modal.Section>
          <Text as="p" variant="bodyMd">
            Are you sure you want to reject this return request?
          </Text>
        </Modal.Section>
      </Modal>
    </>
  );
}