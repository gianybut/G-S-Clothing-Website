import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Heart } from 'lucide-react'

// Product data - Same as FeaturedProducts
const ALL_PRODUCTS = [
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

const POPULAR_SEARCHES = [
	'Organic Cotton',
	'Sustainable',
	'Coords',
	'Sweatshirts',
	'Tube Tops',
	'Dresses',
	'Tops',
	'New Arrivals'
]

export default function SearchModal({ isOpen, onClose }) {
	const [searchQuery, setSearchQuery] = useState('')
	const [wishlist, setWishlist] = useState([])

	// Search logic
	const searchResults = useMemo(() => {
		if (!searchQuery.trim()) return []
		
		const query = searchQuery.toLowerCase()
		return ALL_PRODUCTS.filter(product => 
			product.name.toLowerCase().includes(query) ||
			product.category.toLowerCase().includes(query) ||
			product.material.toLowerCase().includes(query) ||
			product.color.toLowerCase().includes(query)
		)
	}, [searchQuery])

	const toggleWishlist = (productId) => {
		setWishlist(prev =>
			prev.includes(productId)
				? prev.filter(id => id !== productId)
				: [...prev, productId]
		)
	}

	const handleSearchClick = (term) => {
		setSearchQuery(term)
	}

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="fixed inset-0 bg-white z-50 overflow-y-auto"
				>
					<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
						{/* Header */}
						<div className="flex items-center justify-between mb-8">
							<h2 className="text-2xl font-light">Search</h2>
							<button
								onClick={onClose}
								className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
							>
								<X size={24} />
							</button>
						</div>

						{/* Search Input */}
						<div className="relative mb-12">
							<input
								type="text"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="What are you looking for?"
								autoFocus
								className="w-full text-2xl font-light border-b-2 border-neutral-900 pb-4 focus:outline-none placeholder:text-neutral-400"
							/>
							<Search className="absolute right-0 top-1 text-neutral-400" size={24} />
						</div>

						{/* Results or Popular Searches */}
						{searchQuery.trim() ? (
							<div>
								{/* Results Count */}
								<p className="text-sm text-neutral-500 mb-8">
									{searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
								</p>

								{searchResults.length > 0 ? (
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
										{searchResults.map((product, index) => (
											<motion.div
												key={product.id}
												initial={{ opacity: 0, y: 20 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ delay: index * 0.05 }}
												className="group"
											>
												<div className="relative aspect-[3/4] mb-4 overflow-hidden bg-neutral-100">
													<img
														src={product.image}
														alt={product.name}
														className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
													/>
													<div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

													{/* Wishlist Button */}
													<button
														onClick={() => toggleWishlist(product.id)}
														className="absolute top-4 right-4 p-2 bg-white rounded-full hover:bg-neutral-50 transition-colors z-10"
													>
														<Heart
															size={18}
															className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-neutral-400'}
														/>
													</button>

													{/* New Badge */}
													{product.isNew && (
														<div className="absolute top-4 left-4 bg-neutral-900 text-white px-3 py-1 text-xs font-medium">
															New
														</div>
													)}
												</div>

												{/* Product Info */}
												<h3 className="text-base font-medium mb-2 group-hover:text-neutral-600 transition-colors">
													{product.name}
												</h3>
												<p className="text-xs text-neutral-500 mb-3">
													{product.category} • {product.material}
												</p>
												<div className="flex items-baseline gap-2">
													<span className="font-medium">${product.price}</span>
													{product.originalPrice && (
														<span className="text-sm text-neutral-400 line-through">
															${product.originalPrice}
														</span>
													)}
												</div>
											</motion.div>
										))}
									</div>
								) : (
									<div className="text-center py-12">
										<p className="text-lg text-neutral-500 mb-4">No products found</p>
										<p className="text-sm text-neutral-400">
											Try searching for a different term or browse our collections
										</p>
									</div>
								)}
							</div>
						) : (
							<div>
								<p className="text-sm text-neutral-500 mb-6">Popular Searches</p>
								<div className="flex flex-wrap gap-3">
									{POPULAR_SEARCHES.map((term) => (
										<motion.button
											key={term}
											whileHover={{ scale: 1.05 }}
											whileTap={{ scale: 0.95 }}
											onClick={() => handleSearchClick(term)}
											className="px-5 py-2.5 border border-neutral-200 rounded-full text-sm hover:border-neutral-900 hover:bg-neutral-50 transition-colors"
										>
											{term}
										</motion.button>
									))}
								</div>

								{/* Featured Searches */}
								<div className="mt-16">
									<p className="text-sm text-neutral-500 mb-6">Featured Searches</p>
									<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
										{[
											{ title: 'Sustainable Materials', icon: '♻️' },
											{ title: 'New Collection', icon: '✨' },
											{ title: 'Best Sellers', icon: '⭐' },
											{ title: 'Sale Items', icon: '🏷️' }
										].map((search, index) => (
											<motion.button
												key={search.title}
												initial={{ opacity: 0, y: 10 }}
												animate={{ opacity: 1, y: 0 }}
												transition={{ delay: index * 0.1 }}
												onClick={() => handleSearchClick(search.title)}
												className="p-4 border border-neutral-200 rounded-lg text-left hover:bg-neutral-50 transition-colors group"
											>
												<span className="text-2xl mr-3">{search.icon}</span>
												<span className="text-sm font-medium group-hover:text-neutral-900">
													{search.title}
												</span>
											</motion.button>
										))}
									</div>
								</div>
							</div>
						)}
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	)
}
