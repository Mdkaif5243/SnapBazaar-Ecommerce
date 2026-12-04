// App shell: owns products, cart, wishlist, toasts and which modal is open.
import { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';
import fallbackProducts from './data/fallbackProducts.js';
import { calcTotals, useLocalStorage } from './utils.js';
import { Navbar, Hero, TrustBar } from './components/Navbar.jsx';
import CategoryFilter from './components/CategoryFilter.jsx';
import ProductList from './components/ProductList.jsx';
import ProductModal from './components/ProductModal.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutForm from './components/CheckoutForm.jsx';
import OrderReceiptModal from './components/OrderReceiptModal.jsx';
import OrdersModal from './components/OrdersModal.jsx';
import FeedbackModal from './components/FeedbackModal.jsx';
import ConfirmModal from './components/ConfirmModal.jsx';
import Toast from './components/Toast.jsx';
import Footer from './components/Footer.jsx';

const normalize = (list) => list.map((p) => ({
  id: p.id, title: p.title, description: p.description, category: p.category,
  brand: p.brand || '',
  price: Math.round(p.price * 85), rating: p.rating, stock: p.stock,
  thumbnail: p.thumbnail || (p.images && p.images[0]) || '',
}));

const productCategories = [
  'mens-shoes',
  'smartphones',
  'laptops',
  'womens-bags',
  'mens-watches',
  'sunglasses',
];

const generateOrderId = (orders) => {
  let id;
  do {
    id = `#SB-${Math.floor(100000 + Math.random() * 900000)}`;
  } while (orders.some((order) => order.id === id));
  return id;
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('featured');
  const [cart, setCart] = useLocalStorage('sb_cart', []);
  const [wishlist, setWishlist] = useLocalStorage('sb_wishlist', []);
  const [viewCounts, setViewCounts] = useLocalStorage('sb_view_counts', {});
  const [orders, setOrders] = useLocalStorage('snapbazaar_orders', []);
  const [discountPct, setDiscountPct] = useState(0);
  const [toasts, setToasts] = useState([]);
  const [quickView, setQuickView] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [pendingWishlistAction, setPendingWishlistAction] = useState(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState(null);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all(productCategories.map(async (category) => {
      const response = await fetch(`https://dummyjson.com/products/category/${category}`);
      if (!response.ok) throw new Error(`Could not load ${category} products`);
      const data = await response.json();
      if (!Array.isArray(data.products)) throw new Error(`Invalid product response for ${category}`);
      return data.products;
    }))
      .then((categoryProducts) => active && setProducts(normalize(categoryProducts.flat())))
      .catch((error) => {
        if (active) {
          console.warn('Could not load the full product catalogue. Showing offline products instead.', error);
          setProducts(normalize(fallbackProducts));
        }
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const updateScrollButton = () => setShowBackToTop(window.scrollY > 350);
    window.addEventListener('scroll', updateScrollButton, { passive: true });
    updateScrollButton();
    return () => window.removeEventListener('scroll', updateScrollButton);
  }, []);

  const toast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  };

  const addToCart = (product, qty = 1) => {
    setCart((items) => {
      const found = items.find((i) => i.id === product.id);
      if (found) return items.map((i) => (i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock || 99) } : i));
      return [...items, { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, stock: product.stock, qty }];
    });
    toast(`${product.title} added to cart`);
  };
  const changeQty = (id, delta) =>
    setCart((items) => items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(i.qty + delta, i.stock || 99)) } : i)));
  const adjustCartQty = (id, delta) =>
    setCart((items) => items.flatMap((item) => {
      if (item.id !== id) return [item];
      const qty = item.qty + delta;
      return qty > 0 ? [{ ...item, qty: Math.min(qty, item.stock || 99) }] : [];
    }));
  const openProductModal = (product) => {
    setViewCounts((counts) => ({ ...counts, [product.id]: (counts[product.id] || 0) + 1 }));
    setQuickView(product);
  };
  const removeFromCart = (id) => { setCart((items) => items.filter((i) => i.id !== id)); toast('Item removed from cart', 'info'); };
  const toggleWishlist = (product) => {
    if (wishlist.includes(product.id)) {
      setPendingWishlistAction({ type: 'remove', product });
      return;
    }
    setWishlist((items) => [...items, product.id]);
    toast('Saved to wishlist', 'info');
  };
  const confirmWishlistAction = () => {
    if (pendingWishlistAction?.type === 'clear') {
      setWishlist([]);
      toast('Wishlist cleared', 'info');
    } else if (pendingWishlistAction?.type === 'remove') {
      setWishlist((items) => items.filter((id) => id !== pendingWishlistAction.product.id));
      toast('Removed from wishlist', 'info');
    }
    setPendingWishlistAction(null);
  };

  const categories = ['All', ...new Set(products.map((p) => p.category))];
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));
  const searchTerm = query.trim().toLowerCase();
  let visible = products
    .filter((p) => !searchTerm && category !== 'All' ? p.category === category : true)
    .filter((p) => [p.title, p.category, p.brand, p.description]
      .some((value) => String(value || '').toLowerCase().includes(searchTerm)));
  if (sort === 'low') visible = [...visible].sort((a, b) => a.price - b.price);
  if (sort === 'high') visible = [...visible].sort((a, b) => b.price - a.price);
  if (sort === 'rating') visible = [...visible].sort((a, b) => b.rating - a.rating);

  const resetFilters = () => { setQuery(''); setCategory('All'); setSort('featured'); };
  const searchProducts = (value) => {
    setQuery(value);
    if (value.trim()) setCategory('All');
  };
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const placeOrder = (customer) => {
    const order = {
      id: generateOrderId(orders),
      date: new Date().toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'Order Confirmed',
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: [customer.street, customer.city, customer.state, customer.pin].filter(Boolean).join(', '),
      },
      paymentMethod: customer.payment,
      items: cart.map(({ id, title, price, qty }) => ({ id, title, price, qty })),
      totals: calcTotals(cart, discountPct),
    };
    setOrders((savedOrders) => [order, ...savedOrders]);
    setCart([]);
    setDiscountPct(0);
    setCheckoutOpen(false);
    setReceiptOrder(order);
    toast('Order placed successfully');
  };

  return (
    <>
      <Navbar query={query} onQuery={searchProducts} wishlistCount={wishlist.length} cartCount={cartCount}
        wishlistActive={wishlistOnly} onWishlist={() => setWishlistOnly((showing) => !showing)}
        orderCount={orders.length} onOrders={() => setOrdersOpen(true)}
        onCart={() => setCartOpen(true)} />
      <Hero onToast={toast} />
      <TrustBar />
      <main className="container" id="shop">
        {wishlistOnly ? (
          <div className="wishlist-toolbar">
            <div><p className="wishlist-eyebrow">YOUR SAVED PICKS</p><h2>Wishlist</h2></div>
            <div className="wishlist-toolbar-actions">
              <button className="btn btn-dark" onClick={() => setWishlistOnly(false)}>Back to all products</button>
              {wishlist.length > 0 && (
                <button className="btn btn-ghost" onClick={() => setPendingWishlistAction({ type: 'clear' })}>
                  Clear Wishlist
                </button>
              )}
            </div>
          </div>
        ) : (
          <CategoryFilter categories={categories} active={category} onCategory={setCategory} sort={sort}
            onSort={setSort} count={visible.length} isSearching={Boolean(searchTerm)} />
        )}
        {wishlistOnly && !loading && wishlistProducts.length === 0 ? (
          <div className="empty">
            <h3>Your wishlist is empty</h3>
            <p className="muted">Tap the heart on a product to save it here.</p>
            <button className="btn btn-dark" onClick={() => setWishlistOnly(false)}>Back to all products</button>
          </div>
        ) : (
          <ProductList products={wishlistOnly ? wishlistProducts : visible} loading={loading} wishlist={wishlist}
            cart={cart} onAdd={addToCart} onCartQty={adjustCartQty}
            onWish={toggleWishlist} onQuickView={openProductModal} onReset={resetFilters}
            searching={Boolean(searchTerm)} />
        )}
      </main>
      <Footer onToast={toast} />
      {quickView && (
        <ProductModal
          product={quickView}
          cart={cart}
          viewCount={viewCounts[quickView.id] || 0}
          onClose={() => setQuickView(null)}
          onAdd={addToCart}
          onCartQty={adjustCartQty}
          onToast={toast}
        />
      )}
      <CartDrawer open={cartOpen} cart={cart} discountPct={discountPct} onDiscount={setDiscountPct} onClose={() => setCartOpen(false)}
        onQty={changeQty} onRemove={removeFromCart}
        onClearCart={() => { setCart([]); setDiscountPct(0); }}
        onToast={toast} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />
      {pendingWishlistAction && (
        <ConfirmModal
          title={pendingWishlistAction.type === 'clear' ? 'Clear Wishlist?' : 'Remove from Wishlist?'}
          message={pendingWishlistAction.type === 'clear'
            ? 'All saved items will be removed.'
            : `Remove ${pendingWishlistAction.product.title} from your saved items?`}
          confirmLabel={pendingWishlistAction.type === 'clear' ? 'Clear Wishlist' : 'Remove item'}
          onCancel={() => setPendingWishlistAction(null)}
          onConfirm={confirmWishlistAction}
        />
      )}
      {checkoutOpen && <CheckoutForm cart={cart} discountPct={discountPct} onClose={() => setCheckoutOpen(false)}
        onPlaced={placeOrder} />}
      {receiptOrder && <OrderReceiptModal order={receiptOrder} onClose={() => setReceiptOrder(null)} />}
      {ordersOpen && <OrdersModal orders={orders} onClose={() => setOrdersOpen(false)} />}
      <button className="feedback-fab" onClick={() => setFeedbackOpen(true)}><MessageSquare size={16} /> Feedback</button>
      <button
        className={`back-to-top ${showBackToTop ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
      >
        ↑
      </button>
      {feedbackOpen && <FeedbackModal onClose={() => setFeedbackOpen(false)} onToast={toast} />}
      <Toast toasts={toasts} />
    </>
  );
}
