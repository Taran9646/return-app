import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyReturn" model, go to https://returnplus.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-Return",
  fields: {
    approvalStatus: {
      type: "enum",
      shopifyMetafield: {
        privateMetafield: false,
        namespace: "return_attributes",
        key: "approval_status",
        metafieldType: "single_line_text_field",
        allowMultipleEntries: false,
      },
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["pending", "approved", "rejected"],
      validations: { required: true },
      storageKey: "FNC6bVNBzLv5::FcQqBEjYqDfT",
    },
  },
  shopify: {
    fields: {
      decline: { filterIndex: false, searchIndex: false },
      name: { filterIndex: false, searchIndex: false },
      order: { searchIndex: false },
      shop: { searchIndex: false },
      status: { filterIndex: false, searchIndex: false },
      totalExchangeLineItems: {
        filterIndex: false,
        searchIndex: false,
      },
      totalQuantity: { filterIndex: false, searchIndex: false },
    },
  },
};
