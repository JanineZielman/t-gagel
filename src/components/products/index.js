import { useRouter } from 'next/router';
import { isArray, isEmpty } from 'lodash';
import Product from './product';
import styles from "./products.module.scss";
import CallToActionButton from '../Bits/CallToActionButton';

const Products = ({ products, categories }) => {
	const router = useRouter();
	const requestedCategory = router.query.category;
	const selectedCategory = categories.some(cat => cat.slug === requestedCategory)
		? requestedCategory
		: null;

	if (isEmpty(products) || !isArray(products)) {
		return null;
	}

	const filteredProducts = selectedCategory
		? products.filter(product =>
			product.categories?.some(cat => String(cat.slug) === String(selectedCategory))
		)
		: products;

	const handleFilterClick = (slug) => {
		router.replace(
			{ pathname: router.pathname, query: slug ? { category: slug } : {} },
			undefined,
			{ shallow: true, scroll: false }
		);
	};

	return (
		<>
			<div className='filter'>
				<CallToActionButton
					key="filterAll"
					onClick={() => handleFilterClick(null)}
					isActive={!selectedCategory}
				>
					Alles
				</CallToActionButton>

				{categories.map((item, i) => (
					<CallToActionButton
						key={`filter${i}`}
						onClick={() => handleFilterClick(item.slug)}
						isActive={selectedCategory === item.slug}
					>
						{item.name}
					</CallToActionButton>
				))}
			</div>

			<div className={styles.products}>
				{filteredProducts.length ? (
					filteredProducts.map(product => (
						<Product key={product?.id} product={product} styles={styles} />
					))
				) : (
					<p>Er zijn op dit moment geen producten in deze categorie.</p>
				)}
			</div>
		</>
	);
};

export default Products;
