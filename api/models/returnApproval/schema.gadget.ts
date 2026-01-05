import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "returnApproval" model, go to https://returnplus.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "BwhqhquK-Far",
  fields: {
    approvalStatus: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["pending", "approved", "rejected"],
      validations: { required: true },
      storageKey: "mXo_VJq9I3-D::xhFKLKiuT2zH",
    },
    approvedBy: {
      type: "string",
      storageKey: "UA5nJ3DJg97-::mQmnOPirDRjr",
    },
    returnRequest: {
      type: "belongsTo",
      parent: { model: "returnRequest" },
      storageKey: "ohcYbhjtiTNK::Ar-nLWht-NE8",
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey: "BwhqhquK-Far-BelongsTo-Shop",
    },
  },
};
