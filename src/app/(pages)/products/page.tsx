import { formatCurrency } from '@/Helpers/formatCurrency';
import { ProductsRsponse } from '@/Interfaces/productInterface';
import AddToCart from '@/components/AddToCart/AddToCart';
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {  Star, StarHalf } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';


export default async function Products() {

    const response = await fetch("https://ecommerce.routemisr.com/api/v1/products");
    const data: ProductsRsponse = await response.json();

    return <>
        <h2 className='text-3xl font-bold mb-6 text-center mt-18'>Products</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
            {data.data.map((product) => <div key={product.id} className="p-2">
                <Card className='overflow-hidden pt-0'>
                    <Link href={'/products/' + product.id}>
                        <div className='-m-1 -mt-6'>
                            <Image  src={product.imageCover} alt={product.title} width={200} height={150} className="relative z-20 w-full object-cover  " />
                        </div>
                        <CardHeader className='mt-5'>
                            <CardDescription>{product.brand.name}</CardDescription>
                            <CardTitle className='line-clamp-1'>{product.title}</CardTitle>
                            <CardDescription>{product.category.name}</CardDescription>
                        </CardHeader>
                        <CardContent >
                            <div className='flex gap-2'>
                                <div className="flex">
                                    <Star  className='text-amber-400 fill-amber-400' />
                                    <Star className='text-amber-400 fill-amber-400' />
                                    <Star className='text-amber-400 fill-amber-400' />
                                    <Star className='text-amber-400 fill-amber-400' />
                                    <StarHalf className='text-amber-400 fill-amber-400' />
                                </div>
                                <p >{product.ratingsAverage}</p>
                            </div>
                            <p>{formatCurrency(product.price)} </p>
                        </CardContent>
                    </Link>
                    <AddToCart productId={product.id} />
                </Card>
            </div>)}
        </div>
    </>
}
