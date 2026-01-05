import { RouteHandler } from "gadget-server";

interface ValidateOrderBody {
  orderNumber: string;
  email: string;
}

const route: RouteHandler<{ Body: ValidateOrderBody }> = async ({ request, reply, api, logger }) => {
  try {
    const { orderNumber, email } = request.body;
    
    if (!orderNumber || !email) {
      await reply.code(400).send({
        error: 'Missing required fields',
        message: 'Both order number and email are required.'
      });
      return;
    }

    const normalizedOrderNumber = orderNumber.trim();
    const normalizedEmail = email.trim().toLowerCase();

    logger.info({ orderNumber: normalizedOrderNumber, email: normalizedEmail }, 'Validating order and customer');

    const order = await api.shopifyOrder.maybeFindFirst({
      filter: {
        name: { equals: normalizedOrderNumber }
      },
      select: {
        id: true,
        name: true,
        shopId: true,
        customerId: true
      }
    });

    if (!order) {
      await reply.code(404).send({
        error: 'Order not found',
        message: 'We couldn\'t find an order with that order number. Please check your information and try again.'
      });
      return;
    }

    logger.info({ customerId: order.customerId, email: normalizedEmail }, 'Searching for customer');

    const customer = await api.shopifyCustomer.maybeFindFirst({
      filter: {
        email: { equals: normalizedEmail }
      },
      select: {
        id: true,
        email: true
      }
    });

    if (!customer) {
      await reply.code(404).send({
        error: 'Customer not found',
        message: 'We couldn\'t find a customer with that email address. Please check your information and try again.'
      });
      return;
    }

    await reply.code(200).send({
      orderId: order.id,
      customerId: customer.id,
      shopId: order.shopId,
      orderName: order.name,
      customerEmail: customer.email
    });
  } catch (error) {
    await reply.code(500).send({
      error: 'Internal server error',
      message: 'An unexpected error occurred. Please try again later.'
    });
  }
};

route.options = {
  schema: {
    body: {
      type: 'object',
      properties: {
        orderNumber: { type: 'string' },
        email: { type: 'string' }
      },
      required: ['orderNumber', 'email']
    }
  },
  cors: {
    origin: true
  }
};

export default route;