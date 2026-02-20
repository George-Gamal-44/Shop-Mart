import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return <>
        <footer className="bg-white border-t border-gray-200 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* ShopMart Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center mb-4">
                            <div className="w-8 h-8 bg-black flex items-center justify-center mr-3">
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <span className="text-xl font-bold text-black">
                                ShopMart
                            </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                            Your one-stop destination for the latest technology, fashion,
                            and lifestyle products. Quality guaranteed with fast shipping
                            and excellent customer service.
                        </p>
                        <div className="space-y-3">
                            <div className="flex items-center text-gray-600 text-sm">
                                <MapPin className="w-4 h-4 mr-2" />
                                <span>123 Shop Street, Octoper City, DC 12345</span>
                            </div>
                            <div className="flex items-center text-gray-600 text-sm">
                                <Phone className="w-4 h-4 mr-2" />
                                <span>(+20) 01093333333</span>
                            </div>
                            <div className="flex items-center text-gray-600 text-sm">
                                <Mail className="w-4 h-4 mr-2" />
                                <span>support@shopmart.com</span>
                            </div>
                        </div>
                    </div>
                    {/* Shop */}
                    <div>
                        <h3 className="text-black font-bold text-sm mb-4"> SHOP</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/categories" className="text-gray-600 text-sm hover:text-black transition-colors" >Categories</a>
                            </li>
                            <li>
                                <a href="/brands" className="text-gray-600 text-sm hover:text-black transition-colors"> Brands</a>
                            </li>
                            <li>
                                <a href="/products" className="text-gray-600 text-sm hover:text-black transition-colors" >Products</a>
                            </li>
                            <li>
                                <a href="/allorders" className="text-gray-600 text-sm hover:text-black transition-colors">All Orders</a>
                            </li>
                        </ul>
                    </div>
                    {/* Customer Service */}
                    <div>
                        <h3 className="text-black font-bold text-sm mb-4"> CUSTOMER SERVICE</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors" > Contact Us</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Help Center</a>
                            </li>
                            <li>
                                <a href="/-order" className="text-gray-600 text-sm hover:text-black transition-colors" >Track Order </a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Returns</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Size Guide </a>
                            </li>
                        </ul>
                    </div>
                    {/* About */}
                    <div>
                        <h3 className="text-black font-bold text-sm mb-4">ABOUT</h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="" className="text-gray-600 text-sm hover:text-black transition-colors">About ShopMart</a>
                            </li>
                            <li> 
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Careers</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Press</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Investor Relations</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Sustainability</a>
                            </li>
                        </ul>
                    </div>
                    {/* Policies */}
                    <div>
                        <h3 className="text-black font-bold text-sm mb-4">
                            POLICIES
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors"> Privacy Policy </a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Terms of Service</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors" >Cookie Policy</a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors" >Shipping Policy </a>
                            </li>
                            <li>
                                <a href="/" className="text-gray-600 text-sm hover:text-black transition-colors">Refund Policy</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer >

    </>
}



