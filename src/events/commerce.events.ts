export const COMMERCE_EVENTS = {
  USER_CREATED: 'commerce.user.created',
  ORDER_CREATED: 'commerce.order.created',
  ORDER_CONFIRMED: 'commerce.order.confirmed',
  ORDER_SHIPPED: 'commerce.order.shipped',
  ORDER_CANCELLED: 'commerce.order.cancelled',
  PAYMENT_COMPLETED: 'commerce.payment.completed',
  PAYMENT_FAILED: 'commerce.payment.failed',
} as const;

export interface UserCreatedEvent {
  userId: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface OrderCreatedEvent {
  orderId: string;
  userId: string;
  orderNumber: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  shippingAddress: Record<string, any>;
}

export interface OrderShippedEvent {
  orderId: string;
  userId: string;
  orderNumber: string;
  trackingNumber: string;
  carrier: string;
}

export interface OrderCancelledEvent {
  orderId: string;
  userId: string;
  orderNumber: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
  reason?: string;
}

export interface PaymentCompletedEvent {
  orderId: string;
  userId: string;
  paymentId: string;
  amount: number;
  currency: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}

export interface OrderConfirmedEvent {
  orderId: string;
  userId: string;
  orderNumber: string;
  totalAmount: number;
}

export interface PaymentFailedEvent {
  orderId: string;
  userId: string;
  orderNumber: string;
  amount: number;
  error: string;
}
