import { Page, Badge, Button } from "@shopify/polaris";
import { AutoTable } from "@gadgetinc/react/auto/polaris";
import { api } from "../api";
import { useNavigate } from "react-router";

export default function ReturnsIndexPage() {
  const navigate = useNavigate();

  return (
    <Page title="Return Requests">
      <AutoTable
        model={api.returnRequest}
        columns={[
          "id",
          "order.name",
          "customer.email",
          "returnReason",
          {
            header: "Status",
            render: ({ record }) => {
              const statusToneMap = {
                pending: "attention",
                approved: "success",
                rejected: "critical",
              } as const;

              const tone = statusToneMap[record.returnStatus as keyof typeof statusToneMap] || "info";

              return <Badge tone={tone}>{record.returnStatus}</Badge>;
            },
          },
          "createdAt",
          {
            header: "Actions",
            render: ({ record }) => (
              <Button onClick={() => navigate(`/returns/${record.id}`)}>
                View
              </Button>
            ),
          },
        ]}
      />
    </Page>
  );
}