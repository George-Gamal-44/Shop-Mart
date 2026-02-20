import AddToCart from "@/components/AddToCart/AddToCart";
import Slider from "@/components/Slider/Slider";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/Helpers/formatCurrency";
import { Product } from "@/Interfaces/productInterface";
import { Star, StarHalf } from "lucide-react";
import { Params } from "next/dist/server/request/params";

export default async function ProductDetails({ params }: { params: Params }) {


    
    const { productId } = await params;
    
    
    const response = await fetch(`${process.env.BASE_URL}/products/` + productId);
    const { data: product }: { data: Product } = await response.json();
    console.log("hello");




    return <>
        <h2 className="text-2xl font-semibold text-center p-4 mt-10">Product Details</h2>

        <Card className="grid grid-cols-1 md:grid-cols-3 items-center">
            <div>
            <Slider images={product.images} title={product.title}/>
            </div>
            <div className="col-span-2 p-4 space-y-5">
                <CardHeader className='mt-5'>
                    <CardDescription>{product.brand.name}</CardDescription>
                    <CardTitle className=''>{product.title}</CardTitle>
                    <CardAction>{product.category.name}</CardAction>
                    <CardDescription>{product.description}</CardDescription>
                </CardHeader>
                <CardContent >
                    <div className='flex gap-2'>
                        <div className="flex">
                            <Star className='text-amber-400 fill-amber-400' />
                            <Star className='text-amber-400 fill-amber-400' />
                            <Star className='text-amber-400 fill-amber-400' />
                            <Star className='text-amber-400 fill-amber-400' />
                            <StarHalf className='text-amber-400 fill-amber-400' />
                        </div>
                        <p>{product.ratingsAverage}</p>
                    </div>
                    <p>{formatCurrency(product.price)} </p>
                </CardContent>
                <AddToCart productId={product.id}/>

            </div>

        </Card>

    </>
}

