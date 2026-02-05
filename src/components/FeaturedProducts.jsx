import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Plus, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const products = [
	{
		id: 1,
		name: 'Sleeveless Coords',
		price: 55,
		originalPrice: null,
		color: 'Multi',
		image: '/images/Coords (Sleeveless)/FullSizeRender.HEIC',
		category: 'Coords (Sleeveless)',
		material: 'Sustainable Blend',
		sizes: ['XS', 'S', 'M', 'L', 'XL'],
		isNew: true,
	},
	{
		id: 2,
		name: 'Tube Coords',
		price: 65,
		originalPrice: 85,
		color: 'Multi',
		image: '/images/Coords (Tube)/FullSizeRender.HEIC',
		category: 'Coords (Tube)',
		material: 'Premium Blend',
		sizes: ['S', 'M', 'L', 'XL'],
		isNew: false,
	},
	{
		id: 3,
		name: 'Sweatshirt',
		price: 75,
		originalPrice: null,
		color: 'Charcoal',
		image: '/images/Sweatshirts /FullSizeRender.HEIC',
		category: 'Sweatshirts',
		material: 'Organic Cotton Blend',
		sizes: ['XS', 'S', 'M', 'L'],
		isNew: true,
	},
	{
		id: 4,
		name: 'Classic Top',
		price: 49,
		originalPrice: null,
		color: 'White',
		image: '/images/Tops/FullSizeRender.HEIC',
		category: 'Tops',
		material: 'Sustainable Cotton',
		sizes: ['S', 'M', 'L', 'XL'],
		isNew: false,
	},
	{
		id: 5,
		name: 'Tube Top',
		price: 45,
		originalPrice: 60,
		color: 'Black',
		image: '/images/Tube Tops/FullSizeRender.HEIC',
		category: 'Tube Tops',
		material: 'Stretch Blend',
		sizes: ['XS', 'S', 'M', 'L'],
		isNew: false,
	},
	{
		id: 6,
		name: 'Sleeveless Coords Premium',
		price: 85,
		originalPrice: null,
		color: 'Natural',
		image: '/images/Coords (Sleeveless)/FullSizeRender 2.HEIC',
		category: 'Coords (Sleeveless)',
		material: 'Premium Blend',
		sizes: ['S', 'M', 'L', 'XL'],
		isNew: true,
	},
	{
		id: 7,
		name: 'Sweatshirt Deluxe',
		price: 95,
		originalPrice: null,
		color: 'Navy',
		image: '/images/Sweatshirts /IMG_7492.heic',
		category: 'Sweatshirts',
		material: 'Organic Cotton',
		sizes: ['XS', 'S', 'M', 'L', 'XL'],
		isNew: false,
	},
	{
		id: 8,
		name: 'Tube Coords Exclusive',
		price: 78,
		originalPrice: 110,
		color: 'Gold',
		image: '/images/Coords (Tube)/FullSizeRender 2.HEIC',
		category: 'Coords (Tube)',
		material: 'Premium Blend',
		sizes: ['XS', 'S', 'M', 'L'],
		isNew: false,
	},
]

export default function FeaturedProducts({ onAddClick, id }) {
	const { addToCart } = useCart()
	const { isAuthenticated } = useAuth()
	const [hoveredProduct, setHoveredProduct] = useState(null)
	const [selectedSizes, setSelectedSizes] = useState({})
	const [wishlist, setWishlist] = useState([])

	const toggleWishlist = (productId) => {
		setWishlist((prev) =>
			prev.includes(productId)
				? prev.filter((id) => id !== productId)
				: [...prev, productId]
		)
	}

	const handleAddToCart = (product) => {
		if (!isAuthenticated) {
			onAddClick?.('login')
			return
		}
		const size = selectedSizes[product.id] || product.sizes[1]
		addToCart({ ...product, selectedSize: size })
	}

	return (
		<section id={id || "shop"} className="py-20 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
				>
					<div>
						<h2 className="text-3xl sm:text-4xl font-light mb-2">
							New Arrivals
						</h2>
						<p className="text-neutral-500">Our latest sustainable pieces</p>
					</div>
					<a
						href="#"
						className="text-sm text-neutral-900 underline underline-offset-4 hover:text-neutral-600 transition-colors"
					>
						View All Products
					</a>
				</motion.div>

				{/* Products Grid */}
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
					{products.map((product, index) => (
						<motion.div
							key={product.id}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.05 }}
							className="group"
							onMouseEnter={() => setHoveredProduct(product.id)}
							onMouseLeave={() => setHoveredProduct(null)}
						>
							{/* Product Image */}
							<div className="relative aspect-[3/4] mb-4 overflow-hidden bg-neutral-100">
								<img
									src={product.image}
									alt={product.name}
									className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
								/>

								{/* Badges */}
								<div className="absolute top-3 left-3 flex flex-col gap-2">
									{product.isNew && (
										<span className="bg-neutral-900 text-white text-[10px] tracking-wider px-2 py-1">
											NEW
										</span>
									)}
									{product.originalPrice && (
										<span className="bg-red-600 text-white text-[10px] tracking-wider px-2 py-1">
											SALE
										</span>
									)}
								</div>

								{/* Wishlist Button */}
								<button
									onClick={() => toggleWishlist(product.id)}
									className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
								>
									<Heart
										size={16}
										className={
											wishlist.includes(product.id)
												? 'fill-red-500 text-red-500'
												: 'text-neutral-700'
										}
									/>
								</button>

								{/* Quick Add */}
								<div
									className={`absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-3 transform transition-all duration-300 ${
										hoveredProduct === product.id
											? 'translate-y-0 opacity-100'
											: 'translate-y-full opacity-0'
									}`}
								>
									{!isAuthenticated ? (
										<button
											onClick={() => onAddClick?.('login')}
											className="w-full flex items-center justify-center gap-2 bg-neutral-900 text-white py-2 text-xs tracking-wide hover:bg-neutral-800 transition-colors"
										>
											<Lock size={14} />
											Sign In to Shop
										</button>
									) : (
										<>
											{/* Size Selection */}
											<div className="flex justify-center gap-1 mb-2">
												{product.sizes.map((size) => (
													<button
														key={size}
														onClick={() =>
															setSelectedSizes((prev) => ({
																...prev,
																[product.id]: size,
															}))
														}
														className={`w-8 h-8 text-xs border transition-colors ${
															selectedSizes[product.id] === size
																? 'border-neutral-900 bg-neutral-900 text-white'
																: 'border-neutral-300 hover:border-neutral-900'
														}`}
													>
														{size}
													</button>
												))}
											</div>
											<button
												onClick={() => handleAddToCart(product)}
												className="w-full flex items-center justify-center gap-2 bg-neutral-900 text-white py-2 text-xs tracking-wide hover:bg-neutral-800 transition-colors"
											>
												<Plus size={14} />
												Add to Cart
											</button>
										</>
									)}
								</div>
							</div>

							{/* Product Info */}
							<div>
								<p className="text-[11px] text-neutral-500 tracking-wide mb-1">
									{product.material}
								</p>
								<h3 className="text-sm font-medium mb-1 group-hover:underline underline-offset-2">
									{product.name}
								</h3>
								<p className="text-xs text-neutral-500 mb-2">
									{product.color}
								</p>
								<div className="flex items-center gap-2">
									<span className="text-sm font-medium">${product.price}</span>
									{product.originalPrice && (
										<span className="text-sm text-neutral-400 line-through">
											${product.originalPrice}
										</span>
									)}
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	)
}
