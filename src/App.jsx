import React, { useState, useEffect } from 'react';
import { Nav, Footer, QuoteDrawer } from './pages/Chrome.jsx';
import { HomeScreen } from './pages/Home.jsx';
import { CatalogScreen } from './pages/Catalog.jsx';
import { ProductScreen } from './pages/Product.jsx';
import { ContactScreen } from './pages/Contact.jsx';
import { BrandsScreen } from './pages/Brands.jsx';
import { ReviewsScreen } from './pages/Reviews.jsx';
import { GalleryScreen } from './pages/Gallery.jsx';
import { BlogScreen } from './pages/Blog.jsx';

export default function App() {
  const [route, setRoute] = useState('home');
  const [routeParam, setRouteParam] = useState(null);
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [route]);

  function go(page, param) {
    setRoute(page);
    setRouteParam(param || null);
  }

  function addToCart(product, qty) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, qty }];
    });
    setDrawerOpen(true);
  }

  function removeFromCart(id) { setCart((c) => c.filter((i) => i.id !== id)); }
  function changeQty(id, delta) {
    setCart((c) => c.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  }

  const screens = {
    home: <HomeScreen go={go} onAdd={addToCart} />,
    catalog: <CatalogScreen go={go} onAdd={addToCart} initialCategory={routeParam} />,
    product: <ProductScreen id={routeParam} go={go} onAdd={addToCart} />,
    contact: <ContactScreen go={go} />,
    brands: <BrandsScreen go={go} />,
    reviews: <ReviewsScreen go={go} />,
    gallery: <GalleryScreen go={go} />,
    blog: <BlogScreen go={go} />,
  };

  return (
    <>
      <Nav route={route} go={go} cartCount={cart.length} onOpenCart={() => setDrawerOpen(true)} />
      {screens[route] || screens.home}
      <Footer go={go} />
      <QuoteDrawer open={drawerOpen} items={cart} onClose={() => setDrawerOpen(false)}
        onRemove={removeFromCart} onQty={changeQty} go={go} />
    </>
  );
}
