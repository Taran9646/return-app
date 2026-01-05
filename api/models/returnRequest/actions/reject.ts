import { applyParams, save, ActionOptions } from "gadget-server";
import { preventCrossShopDataAccess } from "gadget-server/shopify";

export const run: ActionRun = async ({ params, record, logger, api, connections }) => {
  applyParams(params, record);
  await preventCrossShopDataAccess(params, record);
  
  // Validate that the return request is in pending status
  if (record.returnStatus !== "pending") {
    throw new Error("Can only reject pending requests");
  }
  
  // Update the status to rejected
  record.returnStatus = "rejected";
  
  await save(record);
};

export const onSuccess: ActionOnSuccess = async ({ params, record, logger, api, connections }) => {
  // Create a return approval record
  await api.returnApproval.create({
    returnRequest: {
      _link: record.id,
    },
    approvalStatus: "rejected",
    approvedBy: "admin",
    shop: {
      _link: record.shopId,
    },
  });
};

export const params = {
  rejectionReason: { type: "string" },
};

export const options: ActionOptions = {
  actionType: "custom",
  triggers: {
    api: true,
  },
};
