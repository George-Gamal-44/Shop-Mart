"use client"

import { formatCurrency } from "@/Helpers/formatCurrency"
import { Button } from "../ui/button"
import { CartRes } from "@/Interfaces/CartInterfaces"
import { useState } from "react"
import { Loader2 } from "lucide-react"
import {
    clearCartAction,
    deleteProductAction,
    updateCartAction,
} from "@/actions/cartActions"
import Link from "next/link"
import toast from "react-hot-toast"
import CheckOutSession from "../CheckOutSession/CheckOutSession"



export default function Cart({ cartData }: { cartData: CartRes | null }) {

    const [cart, setCart] = useState<CartRes | null>(cartData || null);

    const [isloadingId, setisLoadingId] = useState<string | null>(null);

    dispatchEvent(new CustomEvent('cartUpdate', { detail: cartData?.numOfCartItems ?? 0 })
    );


    // Delete
    async function deleteCartProduct(productId: string) {
        setisLoadingId(productId)

        const response: CartRes = await deleteProductAction(productId)

        if (response?.status === "success") {
            setCart(response)
            toast.success("Product Removed");

            dispatchEvent(new CustomEvent('cartUpdate', { detail: response.numOfCartItems }));
        }

        setisLoadingId(null)
    }


    // Clear
    async function clearCart() {
        setisLoadingId("clear")

        const response: CartRes = await clearCartAction()

        if (response.message === "success") {
            setCart(null);

            dispatchEvent(new CustomEvent('cartUpdate', { detail: 0 })
            );

        }

        setisLoadingId(null)
    }


    // Update
    async function updateProductCount(productId: string, count: number) {
        setisLoadingId(productId)

        const response: CartRes = await updateCartAction(productId, count)

        if (response?.status === "success") {
            setCart(response)
            toast.success("Product Count Updated")
        }

        setisLoadingId(null)
    }



    // ✅ Empty Cart
    if (!cart || !cart.data || cart.numOfCartItems === 0) {
        return (
            <div className="min-h-[60vh] flex justify-center items-center flex-col">
                <h2 className="text-2xl">Your Cart Is Empty</h2>

                <Link href={"/products"}>
                    <Button className="mt-2 cursor-pointer">
                        Add Products
                    </Button>
                </Link>
            </div>
        )
    }



    return (
        <div className="container mx-auto px-4 py-6 mt-10">

            <h1 className="text-3xl font-bold tracking-tight">
                Shopping Cart
            </h1>

            <p className="text-muted-foreground mt-1">
                {cart?.numOfCartItems || 0} items in your cart
            </p>


            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start mt-6">

                {/* Items */}
                <div className="lg:col-span-2 space-y-4">

                    {cart?.data?.products?.map((item) => (

                        <div
                            key={item._id}
                            className="relative flex gap-4 rounded-xl border p-4 shadow-sm bg-card"
                        >

                            {isloadingId === item.product._id && (
                                <div className="absolute inset-0 bg-white/80 flex justify-center items-center">
                                    <Loader2 className="animate-spin" />
                                </div>
                            )}

                            <img
                                src={item.product.imageCover}
                                alt={item.product.title}
                                className="w-24 h-24 rounded-lg object-cover md:w-28 md:h-28"
                            />

                            <div className="flex-1">

                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">

                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-base md:text-lg line-clamp-2">
                                            {item.product.title}
                                        </h3>

                                        <p className="text-sm text-muted-foreground mt-1">
                                            {item.product.brand?.name} · {item.product.category?.name}
                                        </p>
                                    </div>

                                    <div className="text-right shrink-0">
                                        <div className="font-semibold">
                                            {formatCurrency(item.price)}
                                        </div>
                                    </div>

                                </div>


                                <div className="mt-3 flex items-center justify-between">

                                    {/* Count */}
                                    <div className="flex items-center gap-2">

                                        <button
                                            disabled={item.count === 1}
                                            className="size-8 rounded-lg border hover:bg-accent"
                                            onClick={() =>
                                                updateProductCount(item.product._id, item.count - 1)
                                            }
                                        >
                                            -
                                        </button>

                                        <span className="w-6 text-center font-medium">
                                            {item.count}
                                        </span>

                                        <button
                                            disabled={item.count === item.product.quantity}
                                            className="size-8 rounded-lg border hover:bg-accent"
                                            onClick={() =>
                                                updateProductCount(item.product._id, item.count + 1)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>


                                    {/* Remove */}
                                    <button
                                        className="text-destructive hover:underline text-sm cursor-pointer"
                                        onClick={() => deleteCartProduct(item.product._id)}
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>
                        </div>

                    ))}

                </div>



                {/* Summary */}
                <div className="lg:col-span-1 sticky top-18">

                    <div className="rounded-xl border p-5 shadow-sm bg-card">

                        <h2 className="text-lg font-semibold">
                            Order Summary
                        </h2>

                        <div className="mt-4 space-y-2">

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">
                                    Subtotal
                                </span>

                                <span className="font-semibold">
                                    {formatCurrency(cart?.data?.totalCartPrice || 0)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">
                                    Shipping
                                </span>

                                <span className="text-emerald-600 font-medium">
                                    Free
                                </span>
                            </div>

                        </div>


                        <div className="my-4 border-t" />


                        <div className="flex items-center justify-between">
                            <span className="text-base font-semibold">
                                Total
                            </span>

                            <span className="text-base font-bold">
                                {formatCurrency(cart?.data?.totalCartPrice || 0)}
                            </span>
                        </div>


                        <button className="w-full mt-4 rounded-lg border py-2 hover:bg-accent transition cursor-pointer">
                            Continue Shopping
                        </button>

                        <CheckOutSession cartId={cart?.cartId} />

                    </div>



                    {/* Clear */}
                    <Button
                        onClick={clearCart}
                        variant={"outline"}
                        className="text-destructive hover:text-destructive mt-2 ms-auto flex cursor-pointer"
                    >
                        {isloadingId === "clear" && (
                            <Loader2 className="animate-spin mr-2" />
                        )}
                        Clear Cart
                    </Button>

                </div>

            </div>

        </div>
    )
}