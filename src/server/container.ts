/**
 * Composition root: wires repositories into services once per process.
 * Route handlers and server components import these singletons rather than
 * constructing object graphs themselves.
 */
import { AdminRepository } from "@/features/admin/admin.repository";
import { AdminService } from "@/features/admin/admin.service";
import { BranchRepository } from "@/features/branches/branch.repository";
import { BranchService } from "@/features/branches/branch.service";
import { ConsultationRepository } from "@/features/consultations/consultation.repository";
import { ConsultationService } from "@/features/consultations/consultation.service";
import { ContactRepository } from "@/features/contact/contact.repository";
import { ContactService } from "@/features/contact/contact.service";
import { NewsletterRepository } from "@/features/newsletter/newsletter.repository";
import { NewsletterService } from "@/features/newsletter/newsletter.service";
import { OrderRepository } from "@/features/orders/order.repository";
import { OrderService } from "@/features/orders/order.service";
import { ProductRepository } from "@/features/products/product.repository";
import { ProductService } from "@/features/products/product.service";

const branchRepository = new BranchRepository();
const productRepository = new ProductRepository();
const consultationRepository = new ConsultationRepository();
const orderRepository = new OrderRepository();
const contactRepository = new ContactRepository();
const newsletterRepository = new NewsletterRepository();
const adminRepository = new AdminRepository();

export const branchService = new BranchService(branchRepository);
export const productService = new ProductService(productRepository);
export const consultationService = new ConsultationService(consultationRepository, branchRepository);
export const orderService = new OrderService(orderRepository, productRepository, branchRepository);
export const contactService = new ContactService(contactRepository);
export const newsletterService = new NewsletterService(newsletterRepository);
export const adminService = new AdminService(adminRepository, consultationRepository, orderRepository, contactRepository);
