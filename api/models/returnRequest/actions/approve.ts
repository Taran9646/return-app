import { applyParams, save, ActionOptions, assert } from "gadget-server";
import { preventCrossShopDataAccess } from "gadget-server/shopify";

export const run: ActionRun = async ({ params, record, logger, api, connections }) => {
  applyParams(params, record);
  await preventCrossShopDataAccess(params, record);
  
  // Validate that the return status is pending
  assert(record.returnStatus === "pending", "Can only approve pending requests");
  
  // Update the status to approved
  record.returnStatus = "approved";
  
  await save(record);
};

export const onSuccess: ActionOnSuccess = async ({ params, record, logger, api, connections }) => {
  await api.returnApproval.create({
    returnRequest: { _link: record.id },
    approvalStatus: "approved",
    approvedBy: "admin",
    shop: { _link: record.shopId }
  });
};

export const options: ActionOptions = {
  actionType: "custom",
  triggers: {
    api: true
  }
};
