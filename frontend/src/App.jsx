
import { useEffect, useMemo, useState } from 'react'
import './App.css'
import AdminPanel from './AdminPanel'
import API_URL from './api';


/* =========================================================
   BELLAS BOUTIQUE
   Ecommerce frontend
   React + Vite
   ========================================================= */

/* =========================
   DATA: PRODUCTS
   ========================= */

const fallbackProducts = [
  {
    id: 1,
    name: 'Vestido Allegra',
    category: 'Vestidos',
    price: 49900,
    badge: 'BEST SELLER',
    description:
      'Un vestido que redefine la elegancia. Su silueta delicada y sus detalles cuidadosamente seleccionados lo convierten en la pieza perfecta para ocasiones especiales.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Negro', 'Beige'],
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 2,
    name: 'Blusa Éclat',
    category: 'Blusas',
    price: 28900,
    badge: 'NUEVO',
    description:
      'Una pieza sofisticada con un diseño versátil que eleva cualquier look. Perfecta para combinar con tus prendas favoritas.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blanco', 'Champagne'],
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598554747436-c9293d6f8e4a?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 3,
    name: 'Conjunto Riviera',
    category: 'Conjuntos',
    price: 56900,
    badge: 'EXCLUSIVO',
    description:
      'La armonía perfecta entre comodidad y estilo. Un conjunto pensado para mujeres que buscan una elegancia natural.',
    sizes: ['S', 'M', 'L'],
    colors: ['Beige', 'Negro'],
    stock: 8,
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 4,
    name: 'Bolso Signature',
    category: 'Accesorios',
    price: 42900,
    badge: '',
    description:
      'El complemento ideal para una imagen refinada. Un accesorio atemporal que combina funcionalidad con diseño.',
    sizes: ['Única'],
    colors: ['Beige', 'Negro'],
    stock: 10,
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 5,
    name: 'Aretes Lumière',
    category: 'Accesorios',
    price: 19900,
    badge: 'NUEVO',
    description:
      'Detalles que marcan la diferencia. Estos aretes aportan un toque luminoso y elegante a cualquier ocasión.',
    sizes: ['Única'],
    colors: ['Dorado'],
    stock: 20,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 6,
    name: 'Vestido Celeste',
    category: 'Vestidos',
    price: 45900,
    badge: '',
    description:
      'Una silueta femenina y delicada para acompañarte en los momentos más especiales.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Celeste', 'Blanco'],
    stock: 9,
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 7,
    name: 'Blusa Charlotte',
    category: 'Blusas',
    price: 32900,
    badge: '',
    description:
      'Una blusa elegante y fácil de combinar. Diseñada para crear looks sofisticados todos los días.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blanco', 'Negro'],
    stock: 14,
    images: [
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1598554747436-c9293d6f8e4a?auto=format&fit=crop&w=1000&q=85',
    ],
  },
  {
    id: 8,
    name: 'Conjunto Amélie',
    category: 'Conjuntos',
    price: 59900,
    badge: 'LIMITED',
    description:
      'Una propuesta moderna, femenina y sofisticada. Un conjunto ideal para crear una imagen inolvidable.',
    sizes: ['S', 'M', 'L'],
    colors: ['Champagne', 'Negro'],
    stock: 6,
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1000&q=85',
    ],
  },
]

/* =========================
   DATA: CATEGORIES
   ========================= */

const categories = [
  'Todos',
  'Vestidos',
  'Blusas',
  'Conjuntos',
  'Accesorios',
]

// Image safety net: broken remote photos fall back to the bundled hero image.
// Prevents the browser's broken-image icon from appearing anywhere in the shop.
function handleImageError(event) {
  const image = event.currentTarget
  if (image.dataset.fallbackApplied) return
  image.dataset.fallbackApplied = 'true'
  image.src = '/src/assets/hero.png'
}

/* =========================
   DATA: COLLECTIONS
   ========================= */

const collections = [
  {
    title: 'Vestidos',
    subtitle: 'Elegancia para cada ocasión',
    category: 'Vestidos',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Esenciales',
    subtitle: 'Las piezas que nunca pasan de moda',
    category: 'Blusas',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    title: 'Accesorios',
    subtitle: 'El detalle perfecto',
    category: 'Accesorios',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
  },
]

/* =========================
   DATA: FAQ
   ========================= */

const faqs = [
  {
    question: '¿Cómo puedo realizar una compra?',
    answer:
      'Seleccioná tus productos favoritos, elegí la talla y agregalos al carrito. Desde ahí podrás revisar tu pedido y continuar con el proceso de compra.',
  },
  {
    question: '¿Realizan envíos a todo Costa Rica?',
    answer:
      'Sí. Nuestra tienda está diseñada para realizar envíos a diferentes zonas de Costa Rica. Los costos y tiempos de entrega se confirmarán durante el proceso de compra.',
  },
  {
    question: '¿Cómo puedo saber cuál es mi talla?',
    answer:
      'Cada producto incluye las tallas disponibles. Estamos trabajando para incorporar una guía detallada de medidas.',
  },
  {
    question: '¿Puedo cambiar un producto?',
    answer:
      'Las políticas de cambios y devoluciones se comunicarán durante el proceso de compra y estarán disponibles en nuestra sección de servicio al cliente.',
  },
]

/* =========================
   UTILITY FUNCTIONS
   ========================= */

function formatPrice(price) {
  return new Intl.NumberFormat('es-CR', {
    style: 'currency',
    currency: 'CRC',
    maximumFractionDigits: 0,
  }).format(price)
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)

    if (value === null) {
      return fallback
    }

    return JSON.parse(value)
  } catch {
    return fallback
  }
}

/* =========================
   PRODUCT CARD COMPONENT
   ========================= */

function ProductCard({
  product,
  favorites,
  onOpen,
  onFavorite,
}) {
  const isFavorite = favorites.includes(product.id)

  return (
    <article className="product-card">
      <div className="product-image-container">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-image"
          loading="lazy"
          onError={handleImageError}
          onClick={() => onOpen(product)}
        />

        {product.badge && (
          <span className="product-badge">
            {product.badge}
          </span>
        )}

        <button
          className={`favorite-button ${isFavorite ? 'active' : ''}`}
          onClick={() => onFavorite(product.id)}
          aria-label={
            isFavorite
              ? 'Quitar de favoritos'
              : 'Agregar a favoritos'
          }
        >
          {isFavorite ? '♥' : '♡'}
        </button>

        <button
          className="quick-add-button"
          onClick={() => onOpen(product)}
        >
          VER PRODUCTO
        </button>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category}
        </p>

        <h3 onClick={() => onOpen(product)}>
          {product.name}
        </h3>

        <p className="product-price">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  )
}

/* =========================
   COLLECTION CARD
   ========================= */

function CollectionCard({ collection, onSelect }) {
  return (
    <button
      className="collection-card"
      onClick={() => onSelect(collection.category)}
    >
      <img
        src={collection.image}
        alt={collection.title}
        loading="lazy"
        onError={handleImageError}
      />

      <div className="collection-overlay">
        <p>{collection.subtitle}</p>
        <h3>{collection.title}</h3>
        <span>DESCUBRIR →</span>
      </div>
    </button>
  )
}

/* =========================
   MAIN APPLICATION
   ========================= */

export default function App() {
  /* -------------------------
     STATE
     ------------------------- */
     const [products, setProducts] = useState(fallbackProducts)
const [productsLoading, setProductsLoading] = useState(true)
  const [adminOpen, setAdminOpen] = useState(false)

  const [selectedCategory, setSelectedCategory] =
    useState('Todos')

  const [searchText, setSearchText] =
    useState('')

  const [searchOpen, setSearchOpen] =
    useState(false)

  const [cartOpen, setCartOpen] =
    useState(false)

  const [menuOpen, setMenuOpen] =
    useState(false)

  const [favorites, setFavorites] =
    useState(() => readStorage('bb_favorites', []))

  const [cart, setCart] =
    useState(() => readStorage('bb_cart', []))

  const [currentProduct, setCurrentProduct] =
    useState(null)

  const [selectedSize, setSelectedSize] =
    useState('')

  const [detailQty, setDetailQty] =
    useState(1)

  const [galleryIndex, setGalleryIndex] =
    useState(0)

  const [activeFaq, setActiveFaq] =
    useState(null)

  const [favoritesView, setFavoritesView] =
    useState(false)

  const [checkoutModal, setCheckoutModal] =
    useState(false)
  const [checkoutSubmitting, setCheckoutSubmitting] = useState(false)
  const [checkoutSuccess, setCheckoutSuccess] = useState(null)
  const [checkoutForm, setCheckoutForm] = useState({
    name: '', email: '', phone: '', address: '', province: '', canton: '', notes: '', paymentMethod: 'SIMULATED_CARD',
  })
  const [clearCartModal, setClearCartModal] = useState(false)
  const [newsletterModal, setNewsletterModal] = useState(null)
  const [stockModal, setStockModal] = useState(null)
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false)

  /* -------------------------
     PERSISTENT STORAGE
     ------------------------- */

  useEffect(() => {
    localStorage.setItem(
      'bb_cart',
      JSON.stringify(cart)
    )
  }, [cart])

  useEffect(() => {
    localStorage.setItem(
      'bb_favorites',
      JSON.stringify(favorites)
    )
  }, [favorites])
  async function refreshProductsFromBackend() {
    try {
      const response = await fetch(`${API_URL}/api/products`);
      if (!response.ok) throw new Error('Error cargando productos')
      const data = await response.json()
      const formattedProducts = data.map((product) => ({
        id: product.id,
        name: product.name,
        category: product.category,
        price: Number(product.price),
        badge: product.badge || '',
        description: product.description || '',
        sizes: [...new Set((product.variants || []).map((v) => v.size))],
        colors: [...new Set((product.variants || []).map((v) => v.color))],
        variants: product.variants || [],
        stock: (product.variants || []).reduce((total, v) => total + (Number(v.stock) || 0), 0),
        images: (product.images || []).map((image) => image.url),
      }))
      setProducts(formattedProducts)
    } catch (error) {
      console.error('Error conectando con el backend:', error)
    } finally {
      setProductsLoading(false)
    }
  }

  useEffect(() => {
    refreshProductsFromBackend()
  }, [])

  /* -------------------------
     DERIVED DATA
     ------------------------- */

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch =
        selectedCategory === 'Todos' ||
        product.category === selectedCategory

      const searchMatch =
        product.name
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        product.category
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
        product.description
          .toLowerCase()
          .includes(searchText.toLowerCase())

      const favoriteMatch =
        !favoritesView ||
        favorites.includes(product.id)

      return (
        categoryMatch &&
        searchMatch &&
        favoriteMatch
      )
    })
  }, [
    selectedCategory,
    searchText,
    favoritesView,
    favorites,
    products,
  ])

  const cartCount = useMemo(() => {
    return cart.reduce(
      (total, item) => total + item.quantity,
      0
    )
  }, [cart])

  const cartTotal = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    )
  }, [cart])

  /* -------------------------
     NAVIGATION
     ------------------------- */

  function goHome() {
    setCurrentProduct(null)
    setSelectedCategory('Todos')
    setSearchText('')
    setSearchOpen(false)
    setFavoritesView(false)
    setMenuOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  function goCatalog(category = 'Todos') {
    setCurrentProduct(null)
    setSelectedCategory(category)
    setFavoritesView(false)
    setMenuOpen(false)

    setTimeout(() => {
      document
        .getElementById('catalogo')
        ?.scrollIntoView({
          behavior: 'smooth',
        })
    }, 50)
  }

  function showFavorites() {
    setCurrentProduct(null)
    setFavoritesView(true)
    setSelectedCategory('Todos')
    setSearchText('')
    setSearchOpen(false)
    setMenuOpen(false)

    setTimeout(() => {
      document
        .getElementById('catalogo')
        ?.scrollIntoView({
          behavior: 'smooth',
        })
    }, 50)
  }

  function openProduct(product) {
    setCurrentProduct(product)
    setSelectedSize('')
    setDetailQty(1)
    setGalleryIndex(0)
    setFavoritesView(false)
    setMenuOpen(false)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  /* -------------------------
     FAVORITES
     ------------------------- */

  function toggleFavorite(productId) {
    setFavorites((previous) => {
      if (previous.includes(productId)) {
        return previous.filter(
          (id) => id !== productId
        )
      }

      return [...previous, productId]
    })
  }

  /* -------------------------
     CART OPERATIONS
     ------------------------- */

  function addToCart(
    product,
    size,
    quantity = 1
  ) {
    if (!size) {
      alert('Por favor, seleccioná una talla.')
      return
    }

    if (quantity < 1) {
      alert('La cantidad debe ser al menos 1.')
      return
    }

    const variants = Array.isArray(product.variants) ? product.variants : []
    const sizeVariants = variants.filter((variant) => variant.size === size)
    // Si hay variantes, valida el stock de la talla elegida (sumando colores);
    // si el producto no trae variantes, usa el stock general como respaldo.
    const availableStock = variants.length
      ? sizeVariants.reduce((total, variant) => total + (Number(variant.stock) || 0), 0)
      : (Number(product.stock) || 0)
    const existingCartItem = cart.find(
      (item) => item.id === product.id && item.size === size
    )
    const currentQuantity = existingCartItem?.quantity || 0

    if (availableStock <= 0 || currentQuantity + quantity > availableStock) {
      setStockModal({
        productName: product.name,
        availableStock,
        message: availableStock <= 0
          ? `La talla ${size} está agotada. No hay unidades disponibles.`
          : `Para la talla ${size} hay ${availableStock} unidad(es) disponible(s). Ya tenés ${currentQuantity} en el carrito.`,
      })
      return
    }

    setCart((previous) => {
      const existing = previous.find(
        (item) =>
          item.id === product.id &&
          item.size === size
      )

      if (existing) {
        return previous.map((item) => {
          if (
            item.id === product.id &&
            item.size === size
          ) {
            return {
              ...item,
              quantity:
                item.quantity + quantity,
            }
          }

          return item
        })
      }

      return [
        ...previous,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size,
          quantity,
        },
      ]
    })

    setCartOpen(true)
  }

  function changeCartQuantity(
    productId,
    size,
    change
  ) {
    setCart((previous) => {
      return previous
        .map((item) => {
          if (
            item.id === productId &&
            item.size === size
          ) {
            return {
              ...item,
              quantity:
                item.quantity + change,
            }
          }

          return item
        })
        .filter((item) => item.quantity > 0)
    })
  }

  function removeFromCart(
    productId,
    size
  ) {
    setCart((previous) => {
      return previous.filter(
        (item) =>
          !(
            item.id === productId &&
            item.size === size
          )
      )
    })
  }

  function clearCart() {
    setClearCartModal(true)
  }

  /* -------------------------
     CHECKOUT
     ------------------------- */

  function checkout() {
    if (cart.length === 0) return
    setCartOpen(false)
    setCheckoutModal(true)
  }
async function submitCheckout(event) {
  event.preventDefault()

  if (checkoutSubmitting || cart.length === 0) return

  setCheckoutSubmitting(true)

  try {
    const response = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customer: {
          name: checkoutForm.name.trim(),
          email: checkoutForm.email.trim(),
          phone: checkoutForm.phone.trim(),
        },
        shippingAddress: {
          address: checkoutForm.address.trim(),
          province: checkoutForm.province.trim(),
          canton: checkoutForm.canton.trim(),
          notes: checkoutForm.notes.trim(),
        },
        paymentMethod: checkoutForm.paymentMethod,
        items: cart.map((item) => ({
          productId: item.id,
          size: item.size,
          quantity: item.quantity,
        })),
      }),
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      const serverMessage =
        data.message ||
        data.error ||
        'Revisá tu carrito e intentá nuevamente.'

      const messageLower = serverMessage.toLowerCase()

      const isStockError =
        response.status === 409 ||
        messageLower.includes('stock') ||
        messageLower.includes('inventario') ||
        messageLower.includes('insufficient')

      setNewsletterModal({
        type: 'error',
        title: isStockError
          ? 'Stock insuficiente'
          : 'No pudimos completar tu pedido',
        message: isStockError
          ? `${serverMessage} Ajustá la cantidad en tu carrito e intentá nuevamente. Tu carrito se mantiene intacto.`
          : serverMessage,
      })

      return
    }

    // Pedido exitoso
    setCart([])
    setCheckoutModal(false)
    setCheckoutSuccess(data)

  } catch (error) {
    console.error('Error al confirmar pedido:', error)

    setNewsletterModal({
      type: 'error',
      title: 'No pudimos conectar',
      message:
        'Revisá que el servidor esté activo e intentá nuevamente.',
    })

  } finally {
    setCheckoutSubmitting(false)
  }
}
  /* -------------------------
     NEWSLETTER
     ------------------------- */

  async function newsletterSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.elements.email.value.trim()
    if (!email || newsletterSubmitting) return
    setNewsletterSubmitting(true)
    try {
      const response = await fetch(`${API_URL}/api/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) {
        setNewsletterModal({ type: 'error', title: 'No pudimos completar tu suscripción', message: data.message || 'Intentá nuevamente en unos momentos.' })
        return
      }
      form.reset()
      setNewsletterModal({ type: 'success', title: '¡Gracias por suscribirte!', message: 'Ahora formarás parte de nuestra comunidad y recibirás novedades, colecciones exclusivas y promociones especiales.' })
    } catch (error) {
      setNewsletterModal({ type: 'error', title: 'No pudimos conectar', message: 'Revisá que el servidor esté activo e intentá nuevamente.' })
    } finally {
      setNewsletterSubmitting(false)
    }
  }

  /* =========================
     RENDER
     ========================= */

  return (
    <div className="boutique app">
      {adminOpen && <AdminPanel onClose={async () => { setAdminOpen(false); await refreshProductsFromBackend() }} />}

      {/* =====================================
          ANNOUNCEMENT BAR
          ===================================== */}

      <div className="announcement-bar">
        ENVÍOS A TODO COSTA RICA · UNA EXPERIENCIA EXCLUSIVA
      </div>

      {/* =====================================
          HEADER
          ===================================== */}

      <header className="main-header">

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          ☰
        </button>

        <button
          className="brand"
          onClick={goHome}
          aria-label="Bellas Boutique inicio"
        >
          <span className="brand-monogram">
            BB
          </span>

          <span className="brand-name">
            BELLAS BOUTIQUE
          </span>
        </button>

        <nav
          className={`main-nav ${
            menuOpen ? 'open' : ''
          }`}
        >
          <button onClick={goHome}>
            INICIO
          </button>

          <button
            onClick={() => goCatalog('Todos')}
          >
            COLECCIÓN
          </button>

          <button
            onClick={() => goCatalog('Vestidos')}
          >
            VESTIDOS
          </button>

          <button
            onClick={() => goCatalog('Blusas')}
          >
            BLUSAS
          </button>

          <button
            onClick={() => goCatalog('Accesorios')}
          >
            ACCESORIOS
          </button>
        </nav>

        <div className="header-actions">
          <button className="admin-access-button" onClick={() => setAdminOpen(true)} style={{ border: "1px solid #b89a68", background: "transparent", color: "#9b7b48", padding: "9px 14px", fontSize: "11px", letterSpacing: "2px", cursor: "pointer", fontFamily: "inherit" }}>ADMIN</button>

          <button
            className="header-icon"
            onClick={() => {
              setSearchOpen(!searchOpen)
              setFavoritesView(false)
            }}
            aria-label="Buscar productos"
          >
            ⌕
          </button>

          <button
            className="header-icon favorites-header"
            onClick={showFavorites}
            aria-label="Ver favoritos"
          >
            ♡

            {favorites.length > 0 && (
              <span className="header-counter">
                {favorites.length}
              </span>
            )}
          </button>

          <button
            className="header-icon cart-header"
            onClick={() => setCartOpen(true)}
            aria-label="Abrir carrito"
          >
            ♧

            {cartCount > 0 && (
              <span className="header-counter">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </header>

      {/* =====================================
          SEARCH PANEL
          ===================================== */}

      {searchOpen && (
        <div className="search-panel">

          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value)
              setCurrentProduct(null)
              setFavoritesView(false)
            }}
            autoFocus
          />

          <button
            onClick={() => {
              setSearchOpen(false)
              setSearchText('')
            }}
            aria-label="Cerrar búsqueda"
          >
            ✕
          </button>

        </div>
      )}

      {/* =====================================
          PRODUCT DETAIL
          ===================================== */}

      {currentProduct ? (

        <main className="product-detail-page">

          {/* BREADCRUMBS */}

          <div className="breadcrumbs">

            <button onClick={goHome}>
              Inicio
            </button>

            <span>/</span>

            <button
              onClick={() =>
                goCatalog(currentProduct.category)
              }
            >
              {currentProduct.category}
            </button>

            <span>/</span>

            <span>
              {currentProduct.name}
            </span>

          </div>

          {/* PRODUCT DETAIL */}

          <section className="product-detail">

            {/* PRODUCT GALLERY */}

            <div className="product-gallery">

              <div className="product-main-image">

                <img
                  src={
                    currentProduct.images[
                      galleryIndex
                    ]
                  }
                  alt={currentProduct.name}
                  onError={handleImageError}
                />

              </div>

              <div className="product-thumbnails">

                {currentProduct.images.map(
                  (image, index) => (
                    <button
                      key={index}
                      className={`thumbnail ${
                        galleryIndex === index
                          ? 'selected'
                          : ''
                      }`}
                      onClick={() =>
                        setGalleryIndex(index)
                      }
                    >
                      <img
                        src={image}
                        alt={`Vista ${index + 1}`}
                        onError={handleImageError}
                      />
                    </button>
                  )
                )}

              </div>

            </div>

            {/* PRODUCT INFORMATION */}

            <div className="product-detail-info">

              <p className="detail-category">
                {currentProduct.category}
              </p>

              <h1>
                {currentProduct.name}
              </h1>

              <p className="detail-price">
                {formatPrice(
                  currentProduct.price
                )}
              </p>

              <div className="detail-description">
                {currentProduct.description}
              </div>

              {/* SIZE SELECTION */}

              <div className="size-selector">

                <div className="size-heading">
                  <span>
                    Seleccioná tu talla
                  </span>

                  <span className="size-guide">
                    GUÍA DE TALLAS
                  </span>
                </div>

                <div className="size-options">

                  {currentProduct.sizes.map(
                    (size) => (
                      <button
                        key={size}
                        className={`size-option ${
                          selectedSize === size
                            ? 'selected'
                            : ''
                        }`}
                        onClick={() =>
                          setSelectedSize(size)
                        }
                      >
                        {size}
                      </button>
                    )
                  )}

                </div>

              </div>

              {/* QUANTITY */}

              <div className="quantity-selector">

                <span>
                  Cantidad
                </span>

                <div className="quantity-control">

                  <button
                    onClick={() =>
                      setDetailQty(
                        Math.max(
                          1,
                          detailQty - 1
                        )
                      )
                    }
                    aria-label="Disminuir cantidad"
                  >
                    −
                  </button>

                  <span>
                    {detailQty}
                  </span>

                  <button
                    onClick={() =>
                      setDetailQty(
                        Math.min(
                          currentProduct.stock,
                          detailQty + 1
                        )
                      )
                    }
                    aria-label="Aumentar cantidad"
                  >
                    +
                  </button>

                </div>

              </div>

              {/* ADD TO CART */}

              <button
                className="add-to-cart-button"
                onClick={() =>
                  addToCart(
                    currentProduct,
                    selectedSize,
                    detailQty
                  )
                }
              >
                AGREGAR AL CARRITO
              </button>

              {/* FAVORITES */}

              <button
                className="detail-favorite-button"
                onClick={() =>
                  toggleFavorite(
                    currentProduct.id
                  )
                }
              >
                {favorites.includes(
                  currentProduct.id
                )
                  ? '♥'
                  : '♡'}

                &nbsp; AGREGAR A FAVORITOS
              </button>

              {/* EXTRA PRODUCT INFORMATION */}

              <div className="product-extra-info">

                <details>
                  <summary>
                    Detalles del producto
                  </summary>

                  <p>
                    {currentProduct.description}
                  </p>
                </details>

                <details>
                  <summary>
                    Envíos y entregas
                  </summary>

                  <p>
                    Realizamos envíos a diferentes
                    zonas de Costa Rica.
                  </p>
                </details>

                <details>
                  <summary>
                    Cambios y devoluciones
                  </summary>

                  <p>
                    Las condiciones de cambio
                    serán comunicadas durante
                    el proceso de compra.
                  </p>
                </details>

              </div>

            </div>

          </section>

          {/* =====================================
              RELATED PRODUCTS
              ===================================== */}

          <section className="related-products">

            <div className="section-heading">

              <p className="section-eyebrow">
                DESCUBRÍ MÁS
              </p>

              <h2>
                También te puede encantar
              </h2>

            </div>

            <div className="product-grid">

              {products
                .filter(
                  (product) =>
                    product.id !==
                    currentProduct.id
                )
                .slice(0, 4)
                .map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    favorites={favorites}
                    onOpen={openProduct}
                    onFavorite={toggleFavorite}
                  />
                ))}

            </div>

          </section>

        </main>

      ) : (

        /* =====================================
           HOME PAGE
           ===================================== */

        <>

          {/* =====================================
              HERO
              ===================================== */}

          <section className="hero">

            <div className="hero-image">

              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2000&q=90"
                alt="Colección Bellas Boutique"
                onError={handleImageError}
              />

            </div>

            <div className="hero-content">

              <p className="hero-eyebrow">
                BELLAS BOUTIQUE · ESTILO Y ELEGANCIA
              </p>

              <h1>
                EL ARTE DE VESTIR
                <br />
                CON ELEGANCIA.
              </h1>

              <p>
                Una selección exclusiva creada
                para mujeres que distinguen
                lo extraordinario.
              </p>

              <button
                className="luxury-button hero-button"
                onClick={() =>
                  goCatalog('Todos')
                }
              >
                DESCUBRIR LA COLECCIÓN
              </button>

            </div>

          </section>

          {/* =====================================
              COLLECTIONS
              ===================================== */}

          <section
            className="collections-section"
            id="colecciones"
          >

            <div className="section-heading">

              <p className="section-eyebrow">
                UNA SELECCIÓN PARA VOS
              </p>

              <h2>
                Descubrí nuestras colecciones
              </h2>

              <p>
                Elegancia en cada detalle.
                Estilo en cada elección.
              </p>

            </div>

            <div className="collections-grid">

              {collections.map(
                (collection) => (
                  <CollectionCard
                    key={collection.title}
                    collection={collection}
                    onSelect={goCatalog}
                  />
                )
              )}

            </div>

          </section>

          {/* =====================================
              CATALOG
              ===================================== */}

          <section
            className="catalog-section"
            id="catalogo"
          >

            <div className="section-heading">

              <p className="section-eyebrow">
                BELLAS BOUTIQUE
              </p>

              <h2>
                {favoritesView
                  ? 'Tus favoritos'
                  : 'La colección'}
              </h2>

              <p>
                {favoritesView
                  ? 'Las piezas que guardaste para vos.'
                  : 'Encontrá esa pieza que habla de vos.'}
              </p>

            </div>

            {/* CATEGORY FILTERS */}

            {!favoritesView && (
              <div className="catalog-filters">

                {categories.map(
                  (category) => (
                    <button
                      key={category}
                      className={`filter-button ${
                        selectedCategory ===
                        category
                          ? 'active'
                          : ''
                      }`}
                      onClick={() =>
                        setSelectedCategory(
                          category
                        )
                      }
                    >
                      {category}
                    </button>
                  )
                )}

              </div>
            )}

            {/* SEARCH RESULTS */}

            {searchText && (
              <p className="search-results-text">
                Resultados para:{' '}
                <strong>
                  {searchText}
                </strong>
              </p>
            )}

            {/* FAVORITES NOTICE */}

            {favoritesView && (
              <button
                className="filter-button"
                onClick={() => {
                  setFavoritesView(false)
                  setSelectedCategory('Todos')
                }}
              >
                VOLVER A LA COLECCIÓN
              </button>
            )}

            {/* PRODUCT GRID */}

            <div className="product-grid">

              {filteredProducts.map(
                (product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    favorites={favorites}
                    onOpen={openProduct}
                    onFavorite={toggleFavorite}
                  />
                )
              )}

            </div>

            {/* EMPTY STATE */}

            {filteredProducts.length === 0 && (
              <div className="empty-products">

                <h3>
                  {favoritesView
                    ? 'Todavía no tenés favoritos'
                    : 'No encontramos productos'}
                </h3>

                <p>
                  {favoritesView
                    ? 'Guardá las piezas que te gusten utilizando el corazón.'
                    : 'Intentá buscar otra palabra o categoría.'}
                </p>

                <button
                  onClick={() => {
                    setSearchText('')
                    setSelectedCategory('Todos')
                    setFavoritesView(false)
                  }}
                >
                  VER TODA LA COLECCIÓN
                </button>

              </div>
            )}

          </section>

          {/* =====================================
              BRAND EXPERIENCE
              ===================================== */}

          <section className="experience-section">

            <div className="experience-image">

              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85"
                alt="Experiencia Bellas Boutique"
                loading="lazy"
                onError={handleImageError}
              />

            </div>

            <div className="experience-content">

              <p className="section-eyebrow">
                NUESTRA ESENCIA
              </p>

              <h2>
                La elegancia está en los detalles.
              </h2>

              <p>
                En Bellas Boutique creemos que
                vestir es una forma de expresión.
                Cada pieza de nuestra selección
                está pensada para acompañarte,
                inspirarte y hacerte sentir única.
              </p>

              <p>
                Porque la verdadera elegancia
                no necesita llamar la atención.
                Simplemente se siente.
              </p>

              <button
                className="luxury-button experience-button"
                onClick={() => goCatalog('Todos')}
              >
                EXPLORAR LA COLECCIÓN
              </button>

            </div>

          </section>

          {/* =====================================
              FAQ
              ===================================== */}

          <section className="faq-section">

            <div className="section-heading">

              <p className="section-eyebrow">
                ESTAMOS PARA VOS
              </p>

              <h2>
                Preguntas frecuentes
              </h2>

            </div>

            <div className="faq-list">

              {faqs.map(
                (faq, index) => (
                  <div
                    className="faq-item"
                    key={index}
                  >

                    <button
                      className="faq-question"
                      onClick={() =>
                        setActiveFaq(
                          activeFaq === index
                            ? null
                            : index
                        )
                      }
                    >
                      <span>
                        {faq.question}
                      </span>

                      <span>
                        {activeFaq === index
                          ? '−'
                          : '+'}
                      </span>
                    </button>

                    {activeFaq === index && (
                      <div className="faq-answer">
                        <p>
                          {faq.answer}
                        </p>
                      </div>
                    )}

                  </div>
                )
              )}

            </div>

          </section>

          {/* =====================================
              NEWSLETTER
              ===================================== */}

          <section className="newsletter-section">

            <p className="section-eyebrow">
              FORMÁ PARTE DE BELLAS
            </p>

            <h2>
              Un mundo de elegancia.
            </h2>

            <p>
              Recibí novedades, colecciones
              y sorpresas exclusivas.
            </p>

            <form
              className="newsletter-form"
              onSubmit={newsletterSubmit}
            >

              <input
                type="email"
                name="email"
                placeholder="Tu correo electrónico"
                required
              />

              <button type="submit">
                SUSCRIBIRME
              </button>

            </form>

          </section>

        </>

      )}

      {/* =====================================
          FOOTER
          ===================================== */}

      <footer className="footer">

        <div className="footer-brand">

          <span className="footer-monogram">
            BB
          </span>

          <h3>
            BELLAS BOUTIQUE
          </h3>

          <p>
            El arte de vestir con elegancia.
          </p>

        </div>

        <div className="footer-links">

          {/* FOOTER STORE LINKS */}

          <div>

            <h4>
              TIENDA
            </h4>

            <button
              onClick={() =>
                goCatalog('Todos')
              }
            >
              Colección
            </button>

            <button
              onClick={() =>
                goCatalog('Vestidos')
              }
            >
              Vestidos
            </button>

            <button
              onClick={() =>
                goCatalog('Blusas')
              }
            >
              Blusas
            </button>

            <button
              onClick={() =>
                goCatalog('Accesorios')
              }
            >
              Accesorios
            </button>

          </div>

          {/* FOOTER INFORMATION */}

          <div>

            <h4>
              INFORMACIÓN
            </h4>

            <button
              onClick={() =>
                document
                  .getElementById('colecciones')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                  })
              }
            >
              Colecciones
            </button>

            <button
              onClick={() =>
                document
                  .getElementById('catalogo')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                  })
              }
            >
              Productos
            </button>

            <button
              onClick={() =>
                document
                  .querySelector('.faq-section')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                  })
              }
            >
              Preguntas frecuentes
            </button>

          </div>

          {/* FOOTER CONTACT */}

          <div>

            <h4>
              CONTACTO
            </h4>

            <p>
              Costa Rica
            </p>

            <p>
              Atención al cliente
            </p>

            <p>
              Redes sociales
            </p>

          </div>

        </div>

        {/* COPYRIGHT */}

        <div className="footer-bottom">

          <p>
            © 2026 Bellas Boutique.
            Todos los derechos reservados.
          </p>

          <p>
            Diseñado con elegancia.
          </p>

        </div>

      </footer>

      {/* =====================================
          CART DRAWER
          ===================================== */}

      {cartOpen && (

        <>

          {/* CART BACKDROP */}

          <div
            className="cart-backdrop"
            onClick={() =>
              setCartOpen(false)
            }
          />

          {/* CART PANEL */}

          <aside className="cart-drawer">

            {/* CART HEADER */}

            <div className="cart-header">

              <h2>
                Tu carrito
              </h2>

              <button
                onClick={() =>
                  setCartOpen(false)
                }
                aria-label="Cerrar carrito"
              >
                ✕
              </button>

            </div>

            {/* EMPTY CART */}

            {cart.length === 0 ? (

              <div className="empty-cart">

                <p>
                  Tu carrito está esperando
                  algo especial.
                </p>

                <button
                  onClick={() => {
                    setCartOpen(false)
                    goCatalog('Todos')
                  }}
                >
                  DESCUBRIR LA COLECCIÓN
                </button>

              </div>

            ) : (

              /* CART CONTENT */

              <>

                <div className="cart-items">

                  {cart.map(
                    (item) => (
                      <div
                        className="cart-item"
                        key={`${item.id}-${item.size}`}
                      >

                        {/* CART PRODUCT IMAGE */}

                        <img
                          src={item.image}
                          alt={item.name}
                          onError={handleImageError}
                        />

                        {/* CART PRODUCT DETAILS */}

                        <div className="cart-item-info">

                          <h3>
                            {item.name}
                          </h3>

                          <p>
                            Talla: {item.size}
                          </p>

                          <p>
                            {formatPrice(
                              item.price
                            )}
                          </p>

                          {/* CART QUANTITY */}

                          <div className="cart-quantity">

                            <button
                              onClick={() =>
                                changeCartQuantity(
                                  item.id,
                                  item.size,
                                  -1
                                )
                              }
                              aria-label="Disminuir"
                            >
                              −
                            </button>

                            <span>
                              {item.quantity}
                            </span>

                            <button
                              onClick={() =>
                                changeCartQuantity(
                                  item.id,
                                  item.size,
                                  1
                                )
                              }
                              aria-label="Aumentar"
                            >
                              +
                            </button>

                          </div>

                          {/* REMOVE PRODUCT */}

                          <button
                            className="remove-item"
                            onClick={() =>
                              removeFromCart(
                                item.id,
                                item.size
                              )
                            }
                          >
                            ELIMINAR
                          </button>

                        </div>

                      </div>
                    )
                  )}

                </div>

                {/* CART SUMMARY */}

                <div className="cart-footer">

                  <div className="cart-subtotal">

                    <span>
                      Subtotal
                    </span>

                    <strong>
                      {formatPrice(cartTotal)}
                    </strong>

                  </div>

                  <p>
                    Los costos de envío se
                    calcularán posteriormente.
                  </p>

                  {/* CHECKOUT */}

                  <button
                    className="checkout-button"
                    onClick={checkout}
                  >
                    CONTINUAR CON LA COMPRA
                  </button>

                  {/* CONTINUE SHOPPING */}

                  <button
                    className="continue-shopping"
                    onClick={() =>
                      setCartOpen(false)
                    }
                  >
                    SEGUIR COMPRANDO
                  </button>

                  {/* CLEAR CART */}

                  <button
                    className="remove-item"
                    onClick={clearCart}
                  >
                    VACIAR CARRITO
                  </button>

                </div>

              </>

            )}

          </aside>

        </>

      )}

      {clearCartModal && (
        <div className="bb-modal-backdrop" onClick={() => setClearCartModal(false)}>
          <section className="bb-checkout-modal bb-confirm-modal" role="dialog" aria-modal="true" aria-labelledby="clear-cart-title" onClick={(event) => event.stopPropagation()}>
            <button className="bb-modal-close" aria-label="Cerrar" onClick={() => setClearCartModal(false)}>×</button>
            <p className="bb-modal-eyebrow">BELLAS BOUTIQUE</p>
            <h2 id="clear-cart-title">¿Vaciar tu carrito?</h2>
            <p className="bb-modal-note">Se eliminarán todos los productos de tu pedido.</p>
            <div className="bb-confirm-actions">
              <button className="bb-modal-primary" onClick={() => { setCart([]); setClearCartModal(false) }}>SÍ, VACIAR CARRITO</button>
              <button className="bb-modal-secondary" onClick={() => setClearCartModal(false)}>CANCELAR</button>
            </div>
          </section>
        </div>
      )}

      {checkoutModal && (
        <div className="bb-modal-backdrop" onClick={() => !checkoutSubmitting && setCheckoutModal(false)}>
          <section className="bb-checkout-modal bb-order-form-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title" onClick={(event) => event.stopPropagation()}>
            <button className="bb-modal-close" aria-label="Cerrar" onClick={() => setCheckoutModal(false)} disabled={checkoutSubmitting}>×</button>
            <p className="bb-modal-eyebrow">BELLAS BOUTIQUE · COMPRA</p>
            <h2 id="checkout-title">Finalizar pedido</h2>
            <div className="bb-modal-items">
              {cart.map((item, index) => (
                <div className="bb-modal-item" key={`${item.id}-${item.size}-${index}`}>
                  <span>{item.name}</span>
                  <small>Talla {item.size} · Cant. {item.quantity}</small>
                  <strong>{formatPrice(item.price * item.quantity)}</strong>
                </div>
              ))}
            </div>
            <div className="bb-modal-total"><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div>
            <div className="bb-modal-total bb-shipping-line"><span>Envío</span><strong>{formatPrice(2500)}</strong></div>
            <div className="bb-modal-total bb-order-total"><span>Total estimado</span><strong>{formatPrice(cartTotal + 2500)}</strong></div>
            <form className="bb-order-form" onSubmit={submitCheckout}>
              <h3>Datos de entrega</h3>
              <label>Nombre completo<input required value={checkoutForm.name} onChange={e => setCheckoutForm({...checkoutForm, name:e.target.value})} /></label>
              <div className="bb-order-form-row">
                <label>Correo electrónico<input type="email" required value={checkoutForm.email} onChange={e => setCheckoutForm({...checkoutForm, email:e.target.value})} /></label>
                <label>Teléfono<input required value={checkoutForm.phone} onChange={e => setCheckoutForm({...checkoutForm, phone:e.target.value})} /></label>
              </div>
              <label>Dirección exacta<input required value={checkoutForm.address} onChange={e => setCheckoutForm({...checkoutForm, address:e.target.value})} placeholder="Provincia, distrito, señas..." /></label>
              <div className="bb-order-form-row">
                <label>Provincia<input required value={checkoutForm.province} onChange={e => setCheckoutForm({...checkoutForm, province:e.target.value})} /></label>
                <label>Cantón<input required value={checkoutForm.canton} onChange={e => setCheckoutForm({...checkoutForm, canton:e.target.value})} /></label>
              </div>
              <label>Notas de entrega (opcional)<textarea rows="2" value={checkoutForm.notes} onChange={e => setCheckoutForm({...checkoutForm, notes:e.target.value})} /></label>
              <label>Método de pago
                <select value={checkoutForm.paymentMethod} onChange={e => setCheckoutForm({...checkoutForm, paymentMethod:e.target.value})}>
                  <option value="SIMULATED_CARD">Tarjeta (simulación)</option>
                  <option value="SIMULATED_TRANSFER">Transferencia / SINPE (simulación)</option>
                  <option value="CASH_ON_DELIVERY">Pago contra entrega (simulado)</option>
                </select>
              </label>
              <p className="bb-modal-note">Compra académica de demostración. No se realizará ningún cobro real.</p>
              <button className="bb-modal-primary" type="submit" disabled={checkoutSubmitting}>{checkoutSubmitting ? 'PROCESANDO...' : 'CONFIRMAR PEDIDO'}</button>
            </form>
          </section>
        </div>
      )}

      {checkoutSuccess && (
        <div className="bb-modal-backdrop" onClick={() => setCheckoutSuccess(null)}>
          <section className="bb-checkout-modal bb-confirm-modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
            <p className="bb-modal-eyebrow">BELLAS BOUTIQUE</p>
            <h2>¡Pedido registrado!</h2>
            <p className="bb-modal-note">Tu pedido <strong>{checkoutSuccess.orderNumber}</strong> se registró correctamente en el sistema.</p>
            <div className="bb-modal-total"><span>Total</span><strong>{formatPrice(checkoutSuccess.total)}</strong></div>
            <p className="bb-modal-note">Este es un proceso de compra simulado para fines académicos. No se realizó ningún cobro.</p>
            <button className="bb-modal-primary" onClick={() => setCheckoutSuccess(null)}>CONTINUAR COMPRANDO</button>
          </section>
        </div>
      )}

      {stockModal && (
        <div className="bb-stock-popup-backdrop" onClick={() => setStockModal(null)}>
          <section className="bb-stock-popup" role="dialog" aria-modal="true" aria-labelledby="bb-stock-popup-title" onClick={(event) => event.stopPropagation()}>
            <button className="bb-stock-popup-close" aria-label="Cerrar" onClick={() => setStockModal(null)}>×</button>
            <div className="bb-stock-popup-monogram" aria-hidden="true">BB</div>
            <p className="bb-stock-popup-brand">BELLAS BOUTIQUE</p>
            <span className="bb-stock-popup-divider" />
            <h2 id="bb-stock-popup-title">{stockModal.availableStock <= 0 ? 'Producto agotado' : 'Stock insuficiente'}</h2>
            <p className="bb-stock-popup-product">{stockModal.productName}</p>
            <p className="bb-stock-popup-message">{stockModal.message}</p>
            <button className="bb-stock-popup-accept" onClick={() => setStockModal(null)}>ENTENDIDO</button>
          </section>
        </div>
      )}

      {newsletterModal && (
        <div className="bb-newsletter-popup-backdrop" onClick={() => setNewsletterModal(null)}>
          <section className="bb-newsletter-popup" role="dialog" aria-modal="true" aria-labelledby="newsletter-popup-title" onClick={(event) => event.stopPropagation()}>
            <button className="bb-newsletter-popup-close" aria-label="Cerrar" onClick={() => setNewsletterModal(null)}>×</button>
            <div className="bb-newsletter-popup-monogram" aria-hidden="true">BB</div>
            <p className="bb-newsletter-popup-brand">BELLAS BOUTIQUE</p>
            <span className="bb-newsletter-popup-divider" />
            <h2 id="newsletter-popup-title" className={newsletterModal.type === 'error' ? 'is-error' : ''}>{newsletterModal.title}</h2>
            <p className="bb-newsletter-popup-message">{newsletterModal.message}</p>
            <button className="bb-newsletter-popup-accept" onClick={() => setNewsletterModal(null)}>ACEPTAR</button>
          </section>
        </div>
      )}

    </div>
  )
}

