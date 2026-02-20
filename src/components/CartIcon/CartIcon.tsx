// "use client"

// import { ShoppingCartIcon } from 'lucide-react'
// import Link from 'next/link'
// import { useEffect, useState } from 'react'


// export default function CartIcon({ cartData, cartId }: { cartData: number, cartId: string }) {


//     if (cartId) {

//         localStorage.setItem('cartId', cartId)
//     }


//     const [cartNum, setCartNum] = useState(cartData)



//     useEffect(() => {

//         function handler(e: CustomEvent) {
//             setCartNum(e.detail)
//         }
//         window.addEventListener('cartUpdate', handler as EventListener)

//     }, [])
//     return <>

//         <Link href="/cart" className="relative cursor-pointer">
//             <ShoppingCartIcon className="size-6" />
//             <span className="absolute -top-2 start-5/6 text-xs size-4 bg-accent-foreground text-accent flex justify-center items-center rounded-full">
//                 {cartNum}
//             </span>
//         </Link>

//     </>
// }



"use client";

import { ShoppingCartIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartIcon({cartData,cartId,}: {cartData: number;cartId: string;}) {
    const [cartNum, setCartNum] = useState(cartData);

    // ✅ تخزين cartId في localStorage بشكل آمن
    useEffect(() => {
        if (cartId) {
            localStorage.setItem("cartId", cartId);
        }
    }, [cartId]);

    // ✅ تحديث العدد من event
    useEffect(() => {
        function handler(e: CustomEvent) {
            setCartNum(e.detail);
        }

        window.addEventListener("cartUpdate", handler as EventListener);

        return () => {
            window.removeEventListener("cartUpdate", handler as EventListener);
        };
    }, []);

    return (
        <Link href="/cart" className="relative cursor-pointer">
            <ShoppingCartIcon className="size-6" />

            <span className="absolute -top-2 start-5/6 text-xs size-4 bg-accent-foreground text-accent flex justify-center items-center rounded-full">
                {cartNum}
            </span>
        </Link>
    );
}
