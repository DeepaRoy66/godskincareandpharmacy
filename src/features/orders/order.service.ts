import { ValidationError } from "@/server/errors";
import { createReference } from "@/server/reference";
import type { BranchRepository } from "@/features/branches/branch.repository";
import type { ProductRepository } from "@/features/products/product.repository";
import type { OrderRepository, InsertOrderItem } from "./order.repository";
import type { CreateOrderInput, OrderConfirmation } from "./order.types";

export class OrderService {
  constructor(
    private readonly orders: OrderRepository,
    private readonly products: ProductRepository,
    private readonly branches: BranchRepository,
  ) {}

  /**
   * Creates an order request. Prices are always taken from the database —
   * never from client-supplied values.
   */
  create(input: CreateOrderInput): OrderConfirmation {
    const branch = this.branches.findById(input.branchId);
    if (!branch) {
      throw new ValidationError([{ field: "branchId", message: "Please choose one of our branches." }]);
    }

    // Merge duplicate product lines before checking stock.
    const quantityByProduct = new Map<number, number>();
    for (const item of input.items) {
      quantityByProduct.set(item.productId, (quantityByProduct.get(item.productId) ?? 0) + item.quantity);
    }

    const productIds = [...quantityByProduct.keys()];
    const products = this.products.findByIds(productIds);
    const productById = new Map(products.map((product) => [product.id, product]));

    const lines: InsertOrderItem[] = [];
    const stockErrors: { field: string; message: string }[] = [];

    for (const [productId, quantity] of quantityByProduct) {
      const product = productById.get(productId);
      if (!product) {
        stockErrors.push({ field: "items", message: "One of the products in your bag is no longer available." });
        continue;
      }
      if (quantity > 10) {
        stockErrors.push({ field: "items", message: `You can order up to 10 units of ${product.name}.` });
        continue;
      }
      if (product.stock < quantity) {
        stockErrors.push({
          field: "items",
          message:
            product.stock === 0
              ? `${product.name} is out of stock right now.`
              : `Only ${product.stock} unit(s) of ${product.name} are left in stock.`,
        });
        continue;
      }

      lines.push({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity,
        lineTotal: product.price * quantity,
      });
    }

    if (stockErrors.length > 0) throw new ValidationError(stockErrors);

    const total = lines.reduce((sum, line) => sum + line.lineTotal, 0);
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    const reference = createReference("ORD");

    const id = this.orders.createWithItems(
      {
        reference,
        customerName: input.customerName,
        phone: input.phone,
        branchId: input.branchId,
        fulfillment: input.fulfillment,
        note: input.note?.trim() || null,
        total,
        itemCount,
      },
      lines,
    );

    const created = this.orders.findById(id);
    if (!created) throw new Error("Order was inserted but could not be read back.");

    return {
      reference: created.reference,
      total: created.total,
      itemCount: created.itemCount,
      status: created.status,
      branchName: created.branchName,
      fulfillment: created.fulfillment,
    };
  }
}
