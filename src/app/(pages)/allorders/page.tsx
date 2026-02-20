// "use client"

// import { useEffect } from "react";


// export default function AllOrders() {

//     async function getOrders() {
//         const response = await fetch("https://ecommerce.routemisr.com/api/v1/orders/user/" + localStorage.getItem("cartId") );
//         const data = await response.json();
//         console.log(data);


//     }

//     useEffect(() => {
//         getOrders();
//     } ,[] )

// return <>
//     <h2>AllOrders</h2>

//     </>
// }


"use client";

import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function AllOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    async function getOrders() {
        const response = await fetch(
            "https://ecommerce.routemisr.com/api/v1/orders/user/" + localStorage.getItem("cartId"));
        const data = await response.json();
        setOrders(data);
        setLoading(false);
    }

    useEffect(() => {
        getOrders();
    }, []);

    if (loading) return <h2><Loader2 className="animate-spin" /></h2>;

    return <>
        <div className="container mx-auto p-4 mt-10">
            <h2 className="text-2xl font-bold mb-6 text-center mt-2">All Orders</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.map((order) => (
                    <div
                        key={order._id}
                        className="border rounded-xl p-4 shadow">
                        <h3 className="font-semibold mb-2">Order ID: {order._id.slice(-6)} </h3>

                        <p>Total: {order.totalOrderPrice} EGP</p>
                        <p>Payment: {order.paymentMethodType}</p>

                        <div className="space-y-2 mt-3">
                            {order.cartItems.map((item) => (
                                <div key={item._id} className="flex gap-3 border p-2 rounded">
                                    <img
                                        src={item.product.imageCover}
                                        alt={item.product.title}
                                        className="w-20 h-20 object-cover" />
                                    <div>
                                        <p>{item.product.title}</p>
                                        <p>Qty: {item.count}</p>
                                        <p>{item.price} EGP</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

    </>
}