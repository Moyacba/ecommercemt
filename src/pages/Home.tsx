import React from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import Carousel from '../components/ui/Carousel';
import RecommendedProducts from '../components/RecommendedProducts';

const Home: React.FC = () => {
  const { products, loading, error } = useProducts();

  const carouselSlides = [
    {
      title: 'Haylou X1 Neo',
      subtitle: 'Auriculares True Wireless.',
      offer: 'Una recarga proporciona 5 horas de reproducción.',
      image: '/assets/haylou.png',
      link: '',
      className: ''
    },
    {
      title: 'Auricular Redragon Scylla H901',
      subtitle: 'Auriculares Gamers.',
      offer: 'Esplendor sonoro y visual',
      image: '/assets/auricularRedragon.png',
      link: '',
      className: 'sm:mb-40 xl:mb-20'
    },
    {
      title: 'Redragon Dragonborn K630 ',
      subtitle: 'Teclados Mecanicos.',
      offer: 'Tamaño 60% Poder 100%. switches Redragon Brown',
      image: '/assets/tecladoRedragon.png',
      link: '',
      className: 'sm:-left-4 sm:mb-40 xl:mb-28'
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto grid gap-8">
      <Carousel slides={carouselSlides} />
      
      <RecommendedProducts 
        title="Las mejores ofertas en"
        category="Auriculares"
        search="auricular inalambrico"
      />

      <RecommendedProducts 
        title="Las mejores ofertas en"
        category="Adaptadores"
        search="adaptador"
      />

      {/* <h1 className="text-3xl font-bold my-8 text-center">Productos destacados</h1>
      {loading && <div className="text-center">Cargando productos...</div>}
      {error && <div className="text-center text-red-500">{error}</div>}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard key={product.id || product.sku} product={product} />
        ))}
      </div> */}
    </div>
  );
};

export default Home;