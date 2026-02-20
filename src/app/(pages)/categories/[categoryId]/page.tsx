import AddToCart from "@/components/AddToCart/AddToCart"
import { Card, CardDescription, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/Helpers/formatCurrency"
import { Star, StarHalf } from "lucide-react"
import Image from "next/image"

export default async function CategoryPage({ params, }: { params: Promise<{ categoryId: string }> }) {

    const { categoryId } = await params

    const categoryResponse = await fetch("https://ecommerce.routemisr.com/api/v1/categories/" + categoryId )    

    const category = (await categoryResponse.json()).data

    const productsResponse = await fetch("https://ecommerce.routemisr.com/api/v1/products?category[in]=" + categoryId)

    const products = (await productsResponse.json()).data || []


    return <>
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <h1 className="text-3xl font-bold mb-2 text-center mt-10">
                {category?.name}
            </h1>
            <p className="text-muted-foreground mb-6 text-center">
                Products from this category
            </p>
            {/* Products */}
            {products.length === 0 ? (
                <p className="text-center font-semibold text-2xl">
                    No products found
                </p>
            ) : (

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-8">
                    {products.map((product: any) => (
                        <Card key={product._id} className="overflow-hidden pt-0 flex flex-col">

                            {/* Image */}
                            <div className="relative w-full h-48">
                                <Image
                                    src={product.imageCover}
                                    alt={product.title}
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            <div className="p-4 flex flex-col gap-3">
                                <CardDescription>{product.brand?.name}</CardDescription>
                                <CardTitle className="line-clamp-1">{product.title}</CardTitle>
                                <CardDescription>{product.category?.name}</CardDescription>
                                {/* star */}
                                <div className="flex items-center gap-1">
                                    <Star className="size-4 text-amber-400 fill-amber-400" />
                                    <Star className="size-4 text-amber-400 fill-amber-400" />
                                    <Star className="size-4 text-amber-400 fill-amber-400" />
                                    <Star className="size-4 text-amber-400 fill-amber-400" />
                                    <StarHalf className="size-4 text-amber-400 fill-amber-400" />

                                    <span className="text-sm text-muted-foreground">
                                        ({product.ratingsQuantity})
                                    </span>
                                </div>

                                {/* Price */}
                                <p className="font-semibold">
                                    {formatCurrency(product.price)}
                                </p>

                                {/* Add To Cart */}
                                <AddToCart productId={product._id} />

                            </div>

                        </Card>

                    ))}

                </div>

            )}

        </div>


    </>
}