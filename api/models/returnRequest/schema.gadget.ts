import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "returnRequest" model, go to https://returnplus.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "OMPh2FiKd6fF",
  fields: {
    customer: {
      type: "belongsTo",
      parent: { model: "shopifyCustomer" },
      storageKey: "T8IjxBufGUDl::lCgDcV5mlkwO",
    },
    order: {
      type: "belongsTo",
      parent: { model: "shopifyOrder" },
      storageKey: "icuwYIRox0lv::ETGBkxsBI7_7",
    },
    returnReason: {
      type: "string",
      validations: { required: true },
      storageKey: "RowRFRQiWV3w::Ip0FNGEBJAFM",
    },
    returnStatus: {
      type: "enum",
      acceptMultipleSelections: false,
      acceptUnlistedOptions: false,
      options: ["pending", "approved", "rejected"],
      validations: { required: true },
      storageKey: "aaT2ZxyB-HmK::2JHEOzVqJ438",
    },
    shop: {
      type: "belongsTo",
      parent: { model: "shopifyShop" },
      storageKey: "OMPh2FiKd6fF-BelongsTo-Shop",
    },
  },
};
