import Link from "next/link"
import Image from "next/image"

async function getCategories() {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories")

    const data = await res.json()
    return data.data || []
}

export default async function Categories() {

    const categories = await getCategories()

    return <>

        <div className="container mx-auto px-4 py-8">

            <h1 className="text-3xl font-bold mb-6 text-center mt-10">
                Categories
            </h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

                {categories.map((category: any) => (

                    <Link
                        key={category._id}
                        href={`/categories/${category._id}`}
                        className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-card flex flex-col items-center"
                    >

                        <div className="relative w-full h-32">
                            <Image
                                src={category.image}
                                alt={category.name}
                                fill
                                className="object-contain"
                            />
                        </div>

                        <p className="mt-3 font-medium text-center">
                            {category.name}
                        </p>

                    </Link>

                ))}

            </div>

        </div>

    </>

}