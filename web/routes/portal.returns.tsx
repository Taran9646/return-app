import { useState } from "react";
import {
  Page,
  Card,
  Form,
  FormLayout,
  TextField,
  Button,
  Banner,
  BlockStack,
  Text,
} from "@shopify/polaris";
import { useAction } from "@gadgetinc/react";
import { api } from "../api";

export default function PortalReturns() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [returnReason, setReturnReason] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [{ data, error }, createReturnRequest] = useAction(api.returnRequest.create);

  const resetForm = () => {
    setOrderNumber("");
    setEmail("");
    setReturnReason("");
    setAdditionalNotes("");
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      // Trim inputs for more flexible matching
      const trimmedOrderNumber = orderNumber.trim();
      const trimmedEmail = email.trim().toLowerCase();

      console.log("Validating order:", trimmedOrderNumber);
      console.log("Validating customer with email:", trimmedEmail);

      // Validate the order and customer via backend route
      const response = await fetch("/api/validate-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderNumber: trimmedOrderNumber,
          email: trimmedEmail,
        }),
      });

      if (!response.ok) {
        if (response.status === 404) {
          const errorData = await response.json();
          setErrorMessage(errorData.error || "Order or customer not found. Please check your information and try again.");
        } else {
          setErrorMessage("An error occurred while validating your order. Please try again later.");
        }
        setIsSubmitting(false);
        return;
      }

      const validationResult = await response.json();
      const { orderId, customerId, shopId } = validationResult;

      console.log("Order validated successfully");

      // Create the return request
      await createReturnRequest({
        order: {
          _link: orderId,
        },
        customer: {
          _link: customerId,
        },
        shop: {
          _link: shopId,
        },
        returnReason: returnReason.trim(),
        returnStatus: "pending",
      });

      console.log("Return request created successfully");

      setSuccessMessage(
        `Your return request has been submitted successfully! We'll review your request and get back to you soon at ${trimmedEmail}.`
      );
      resetForm();
    } catch (err) {
      setErrorMessage(
        `An error occurred while submitting your return request. Please try again or contact support if the problem persists.`
      );
      console.error("Error submitting return request:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Page title="Submit a Return Request">
      <BlockStack gap="400">
        <Banner tone="info">
          <Text as="p" variant="bodyMd">
            <strong>Important:</strong> Orders must be synced from Shopify before you can submit a return request. 
            If you recently placed your order, please wait a few minutes for it to sync to our system.
          </Text>
        </Banner>

        <Card>
          <BlockStack gap="400">
            <Text as="h2" variant="headingMd">
              Return Process
            </Text>
            <Text as="p" variant="bodyMd">
              Thank you for your purchase! If you need to return an item, please fill out the form below.
              We'll review your request and get back to you within 1-2 business days.
            </Text>
            <Text as="p" variant="bodyMd">
              Please have your order number and the email address used for your purchase ready.
            </Text>
          </BlockStack>
        </Card>

        {successMessage && (
          <Banner tone="success" onDismiss={() => setSuccessMessage("")}>
            <Text as="p" variant="bodyMd">
              {successMessage}
            </Text>
          </Banner>
        )}

        {errorMessage && (
          <Banner tone="critical" onDismiss={() => setErrorMessage("")}>
            <Text as="p" variant="bodyMd">
              {errorMessage}
            </Text>
          </Banner>
        )}

        <Card>
          <Form onSubmit={handleSubmit}>
            <FormLayout>
              <TextField
                label="Order Number"
                value={orderNumber}
                onChange={setOrderNumber}
                autoComplete="off"
                requiredIndicator
                placeholder="#1001"
                helpText="Enter your order number exactly as shown in Shopify (e.g., '#1001', '#1002'). The # symbol is required."
              />

              <TextField
                label="Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
                requiredIndicator
                placeholder="customer@example.com"
                helpText="Enter the email address that was used when placing the order. Must match the customer email from the order."
              />

              <TextField
                label="Return Reason"
                value={returnReason}
                onChange={setReturnReason}
                multiline={4}
                autoComplete="off"
                requiredIndicator
                helpText="Please explain why you'd like to return this item"
              />

              <TextField
                label="Additional Notes"
                value={additionalNotes}
                onChange={setAdditionalNotes}
                multiline={3}
                autoComplete="off"
                helpText="Any additional information that might help us process your return (optional)"
              />

              <Button
                variant="primary"
                onClick={handleSubmit}
                disabled={!orderNumber || !email || !returnReason || isSubmitting}
                loading={isSubmitting}
              >
                Submit Return Request
              </Button>
            </FormLayout>
          </Form>
        </Card>


      </BlockStack>
    </Page>
  );
}