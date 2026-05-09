export interface ShippingAddress {
    fullName: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
}
export interface OrderItem {
    product: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}
export interface CreateOrderBody {
    items: OrderItem[];
    subtotal: number;
    shipping?: number;
    tax?: number;
    shippingAddress: ShippingAddress;
}
export interface PaginatedQuery {
    page?: string;
    limit?: string;
    sort?: string;
    category?: string;
    featured?: string;
    search?: string;
    inStock?: string;
}
export interface AuthRegisterBody {
    name: string;
    email: string;
    password: string;
}
export interface AuthLoginBody {
    email: string;
    password: string;
}
export interface ReviewBody {
    rating: number;
    comment: string;
}
//# sourceMappingURL=index.d.ts.map