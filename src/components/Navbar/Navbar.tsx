import Link from "next/link";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ShoppingCartIcon, UserIcon } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import LogOut from "../LogOut/LogOut";
import CartIcon from "../CartIcon/CartIcon";
import { CartRes } from "@/Interfaces/CartInterfaces";

export default async function Navbar() {
    const session = await getServerSession(authOptions);

    let data: CartRes | null = null;

    if (session) {
        const response = await fetch(
            "https://ecommerce.routemisr.com/api/v1/cart",
            {
                headers: {
                    token: session.token as string,
                },
            }
        );

        data = await response.json();

    }



    return <>
        <nav className="fixed z-50  top-0 inset-x-0 bg-accent/90 shadow py-2">
            <div className="container mx-auto px-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 font-semibold">

                {/* Logo */}
                <div className="flex items-center justify-between w-full md:w-auto">
                    <h2 className="text-2xl flex items-center gap-2">
                        <Link
                            href="/"
                            className="px-3 py-0.5 rounded-lg text-white bg-black"
                        >
                            S
                        </Link>
                        <Link href="/">ShopMart</Link>
                    </h2>
                </div>

                {/* Menu */}
                <div className="w-full md:w-auto">
                    <NavigationMenu>
                        <NavigationMenuList className="flex flex-col md:flex-row gap-4 md:gap-6">

                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link href="/products">Products</Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link href="/brands">Brands</Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuLink asChild>
                                    <Link href="/categories">Categories</Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>

                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/* Icons */}
                <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-5 mt-3 md:mt-0">

                    {/* User */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <UserIcon className="size-6 cursor-pointer" />
                        </DropdownMenuTrigger>

                        <DropdownMenuContent>
                            <DropdownMenuGroup>

                                <DropdownMenuLabel>
                                    {session?.user?.name || "My Account"}
                                </DropdownMenuLabel>

                                {session ? (
                                    <>
                                        <Link href="/change-password">
                                            {/* <DropdownMenuItem>
                                                Change Password
                                            </DropdownMenuItem> */}
                                        </Link>
                                        <Link href="/allorders">
                                            <DropdownMenuItem>
                                                Orders
                                            </DropdownMenuItem>
                                        </Link>

                                        <LogOut />
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login">
                                            <DropdownMenuItem>Login</DropdownMenuItem>
                                        </Link>

                                        <Link href="/register">
                                            <DropdownMenuItem>Register</DropdownMenuItem>
                                        </Link>
                                    </>
                                )}

                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>




                    {/* Cart */}
                    {session && data && <CartIcon cartData={data?.numOfCartItems } cartId={data?.data.cartOwner} />}

                    

                    


                </div>
            </div>
        </nav>

    </>
}