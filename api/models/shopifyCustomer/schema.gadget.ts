import type { GadgetModel } from "gadget-server";

// This file describes the schema for the "shopifyCustomer" model, go to https://returnplus.gadget.app/edit to view/edit your model in Gadget
// For more information on how to update this file http://docs.gadget.dev

export const schema: GadgetModel = {
  type: "gadget/model-schema/v2",
  storageKey: "DataModel-Shopify-Customer",
  fields: {},
  shopify: {
    fields: {
      acceptsMarketing: { searchIndex: false },
      acceptsMarketingUpdatedAt: {
        filterIndex: false,
        searchIndex: false,
      },
      amountSpent: { filterIndex: false, searchIndex: false },
      canDelete: { filterIndex: false, searchIndex: false },
      currency: { filterIndex: false, searchIndex: false },
      dataSaleOptOut: { filterIndex: false, searchIndex: false },
      displayName: { filterIndex: false, searchIndex: false },
      email: true,
      emailMarketingConsent: { searchIndex: false },
      firstName: { filterIndex: false },
      hasTimelineComment: { filterIndex: false, searchIndex: false },
      lastName: { filterIndex: false },
      lastOrder: { searchIndex: false },
      lastOrderName: { filterIndex: false, searchIndex: false },
      legacyResourceId: { filterIndex: false, searchIndex: false },
      lifetimeDuration: { filterIndex: false, searchIndex: false },
      locale: { filterIndex: false, searchIndex: false },
      marketingOptInLevel: { filterIndex: false, searchIndex: false },
      multipassIdentifier: { filterIndex: false, searchIndex: false },
      note: { filterIndex: false },
      numberOfOrders: { filterIndex: false, searchIndex: false },
      orders: true,
      phone: true,
      productSubscriberStatus: {
        filterIndex: false,
        searchIndex: false,
      },
      shop: { searchIndex: false },
      shopifyCreatedAt: { filterIndex: false, searchIndex: false },
      shopifyState: { filterIndex: false, searchIndex: false },
      shopifyUpdatedAt: { filterIndex: false, searchIndex: false },
      smsMarketingConsent: { searchIndex: false },
      statistics: { searchIndex: false },
      tags: { filterIndex: false },
      taxExempt: { filterIndex: false, searchIndex: false },
      taxExemptions: { filterIndex: false, searchIndex: false },
      unsubscribeUrl: { filterIndex: false, searchIndex: false },
      validEmailAddress: { filterIndex: false, searchIndex: false },
      verifiedEmail: { filterIndex: false, searchIndex: false },
    },
  },
};
