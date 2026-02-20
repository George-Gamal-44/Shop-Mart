import Image from "next/image"
import Link from "next/link"


export default async function Brands() {

    const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands",
        { cache: "no-store" } )

    const data: BrandResponse = await response.json()


    return (

        <div className="container mx-auto px-4 py-8">

            <h1 className="text-3xl font-bold mb-6 text-center mt-10">
                Brands
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

                {data.data.map((brand) => (

                    <Link
                        key={brand._id}
                        href={`/brands/${brand._id}`}
                    >

                        <div className="border rounded-xl p-16 shadow-sm hover:shadow-md transition bg-card flex flex-col items-center justify-center cursor-pointer">

                            <Image
                                src={brand.image}
                                alt={brand.name}
                                width={200}
                                height={120}
                                className="object-contain h-24"
                            />

                            <p className="mt-3 font-medium text-center">
                                {brand.name}
                            </p>

                        </div>

                    </Link>

                ))}

            </div>

        </div>

    )
}