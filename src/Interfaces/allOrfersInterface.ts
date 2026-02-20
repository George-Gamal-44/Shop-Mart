interface Product {
    imageCover: string;
    title: string;
}

interface CartItem {
    _id: string;
    count: number;
    price: number;
    product: Product;
}

interface Order {
    _id: string;
    totalOrderPrice: number;
    paymentMethodType: string;
    cartItems: CartItem[];
}