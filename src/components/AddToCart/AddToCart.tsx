"use client"
import { CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { Heart, Loader, ShoppingCart } from 'lucide-react'
import { json } from 'stream/consumers'
import { CartRes } from '@/Interfaces/CartInterfaces'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { addToCartAction } from '@/actions/addtoCartaction'
import { useRouter } from 'next/navigation'

export default function AddToCart({ productId }: { productId: string }) {

    const [isLoading, setLoading] = useState(false);

    const router = useRouter()
    async function addToCatr(productId: string) {

        setLoading(true);
        try {
            const res = await addToCartAction(productId);
            if (res == null) {
                router.push("/login")
            }
            toast.success(res.message + '')
            dispatchEvent(new CustomEvent('cartUpdate', { detail: res.numOfCartItems })
            );


        } catch (err) {
            console.log(err);
        }
        setLoading(false);
    }
    return <>
        <CardFooter className='gap-5'>

            <Button disabled={isLoading} onClick={() => addToCatr(productId)} className='grow gap-2'>
                {isLoading ? <Loader className='animate-spin' /> : <ShoppingCart />}  Add To Cart</Button>
            <Heart />
        </CardFooter>
    </>
}
