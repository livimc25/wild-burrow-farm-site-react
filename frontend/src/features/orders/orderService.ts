export interface OrderFormPayload {
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  zip: string;
  phoneNumber: string;
  preferredDeliveryDate: string;
}

export interface OrderSubmissionResult {
  success: boolean;
  message: string;
}

export async function submitOrder(payload: OrderFormPayload): Promise<OrderSubmissionResult> {
  // TODO: Replace this stub with a real backend request once the API endpoint is available.
  // TODO: Add the real request payload shape, headers, and error mapping here.

  await new Promise((resolve) => window.setTimeout(resolve, 400));

  if (payload.zip === '00000') {
    return {
      success: false,
      message: 'We could not place your order right now. Please try again later.',
    };
  }

  return {
    success: true,
    message: 'Your order has been received and will be prepared for delivery.',
  };
}
