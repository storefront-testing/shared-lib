export const CATALOG_EVENTS = {
  PRODUCT_CREATED: 'catalog.product.created',
  PRODUCT_UPDATED: 'catalog.product.updated',
  PRODUCT_DELETED: 'catalog.product.deleted',
  STOCK_RESERVED: 'catalog.stock.reserved',
  STOCK_FAILED: 'catalog.stock.failed',
  INVENTORY_LOW_STOCK: 'catalog.inventory.low_stock',
} as const;

export interface StockReservedEvent {
  orderId: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}

export interface StockFailedEvent {
  orderId: string;
  reason: string;
  failedItems: Array<{
    productId: string;
    requested: number;
    available: number;
  }>;
}

export interface LowStockEvent {
  productId: string;
  productName: string;
  currentStock: number;
  threshold: number;
}
