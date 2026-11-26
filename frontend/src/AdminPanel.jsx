import { useEffect, useMemo, useState } from 'react'
import './admin.css'
import API_BASE from './api';

const API_URL = `${API_BASE}/api/products`;
const LOGIN_URL = `${API_BASE}/api/admin/login`;
const EMPTY_FORM = {
  name: '', slug: '', category: 'Vestidos', description: '', price: '',
  badge: '', images: [{ url: '', alt: '', sortOrder: 0 }],
  variants: [{ size: 'Única', color: 'Único', stock: 0, sku: '' }],
}

const CATEGORIES = ['Vestidos', 'Blusas', 'Pantalones', 'Conjuntos', 'Accesorios', 'Calzado', 'Otros']

function formatPrice(price) {
  return new Intl.NumberFormat('es-CR', { style: 'currency', currency: 'CRC', maximumFractionDigits: 0 }).format(Number(price) || 0)
}
function slugify(value) {
  return value.toLowerCase().trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
function stockTotal(product) {
  return (product.variants || []).reduce((sum, variant) => sum + (Number(variant.stock) || 0), 0)
}

export default function AdminPanel({ onClose }) {
  const [token, setToken] = useState('')
  const [username, setUsername] = useState('')
  const [loginUsername, setLoginUsername] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [confirmProduct, setConfirmProduct] = useState(null)
  const [deactivating, setDeactivating] = useState(false)

  async function login(event) {
    event.preventDefault()
    setLoginLoading(true); setLoginError('')
    try {
      const response = await fetch(LOGIN_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: loginUsername, password: loginPassword }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'No se pudo iniciar sesión.')
      setToken(result.token); setUsername(result.username || loginUsername); setLoginPassword('')
    } catch (err) { setLoginError(err.message || 'Error de conexión con el servidor.') }
    finally { setLoginLoading(false) }
  }

  async function loadProducts() {
    try {
      setLoading(true); setError('')
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('No se pudieron cargar los productos.')
      setProducts(await response.json())
    } catch (err) {
      setError(err.message || 'Error al cargar.')
    } finally { setLoading(false) }
  }
  useEffect(() => { loadProducts() }, [])

  const categories = useMemo(() => ['Todas', ...new Set(products.map(p => p.category).filter(Boolean))], [products])
  const filtered = useMemo(() => products.filter(p => {
    const term = search.toLowerCase()
    const matchesText = !term || p.name.toLowerCase().includes(term) || String(p.id).includes(term) || p.slug.toLowerCase().includes(term)
    return matchesText && (category === 'Todas' || p.category === category)
  }), [products, search, category])

  function openCreate() {
    setEditingId(null); setForm({ ...EMPTY_FORM, images: [{ ...EMPTY_FORM.images[0] }], variants: [{ ...EMPTY_FORM.variants[0] }] })
    setNotice(''); setModalOpen(true)
  }
  function openEdit(product) {
    setEditingId(product.id)
    setForm({
      name: product.name || '', slug: product.slug || '', category: product.category || 'Otros',
      description: product.description || '', price: product.price ?? '', badge: product.badge || '',
      images: product.images?.length ? product.images.map(img => ({ url: img.url, alt: img.alt, sortOrder: img.sortOrder })) : [{ url: '', alt: '', sortOrder: 0 }],
      variants: product.variants?.length ? product.variants.map(v => ({ size: v.size, color: v.color, stock: v.stock, sku: v.sku || '' })) : [{ size: '', color: '', stock: 0, sku: '' }],
    })
    setNotice(''); setModalOpen(true)
  }
  function updateField(field, value) { setForm(prev => ({ ...prev, [field]: value })) }
  function updateRow(field, index, key, value) {
    setForm(prev => ({ ...prev, [field]: prev[field].map((row, i) => i === index ? { ...row, [key]: value } : row) }))
  }
  function addRow(field) {
    setForm(prev => ({ ...prev, [field]: [...prev[field], field === 'images' ? { url: '', alt: '', sortOrder: prev[field].length } : { size: '', color: '', stock: 0, sku: '' }] }))
  }
  function removeRow(field, index) {
    setForm(prev => ({ ...prev, [field]: prev[field].filter((_, i) => i !== index) }))
  }

  async function saveProduct(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.category || !form.description.trim() || form.price === '' || Number(form.price) < 0) {
      setError('Completá nombre, categoría, descripción y precio válido.')
      return
    }
    const payload = {
      ...form, slug: form.slug.trim() || slugify(form.name), price: Number(form.price),
      images: form.images.filter(image => image.url.trim()).map((image, i) => ({ ...image, alt: image.alt.trim() || form.name, sortOrder: i })),
      variants: form.variants.filter(v => v.size.trim() && v.color.trim()).map(v => ({ ...v, stock: Math.max(0, Number(v.stock) || 0), sku: v.sku.trim() || null })),
    }
    try {
      setSaving(true); setError('')
      const response = await fetch(editingId ? `${API_URL}/${editingId}` : API_URL, {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'No se pudo guardar el producto.')
      setModalOpen(false); setNotice(editingId ? 'Producto actualizado correctamente.' : 'Producto agregado correctamente.')
      await loadProducts()
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }

  async function deactivateConfirmed() {
    if (!confirmProduct) return
    try {
      setDeactivating(true)
      const response = await fetch(`${API_URL}/${confirmProduct.id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
      const result = await response.json()
      if (!response.ok) throw new Error(result.message || 'No se pudo desactivar.')
      setConfirmProduct(null)
      setNotice(`"${confirmProduct.name}" fue desactivado.`)
      await loadProducts()
    } catch (err) { setError(err.message) }
    finally { setDeactivating(false) }
  }

  return (
    <div className="admin-overlay">
      {!token ? (
        <section className="admin-panel admin-login-panel">
          <header className="admin-header">
            <div><p className="admin-eyebrow">BELLAS BOUTIQUE</p><h1>Acceso administrativo</h1><p>Ingresá tus credenciales para continuar.</p></div>
            <button className="admin-back" onClick={onClose}>← Volver a la tienda</button>
          </header>
          <form className="admin-form-modal admin-login-form" onSubmit={login}>
            <label>Usuario<input autoComplete="username" value={loginUsername} onChange={e => setLoginUsername(e.target.value)} required /></label>
            <label>Contraseña<input type="password" autoComplete="current-password" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required /></label>
            {loginError && <div className="admin-error">{loginError}</div>}
            <div className="admin-form-footer"><button type="button" className="admin-back" onClick={onClose}>Cancelar</button><button type="submit" className="admin-primary" disabled={loginLoading}>{loginLoading ? 'Verificando…' : 'Iniciar sesión'}</button></div>
          </form>
        </section>
      ) : (
      <section className="admin-panel">
        <header className="admin-header">
          <div><p className="admin-eyebrow">BELLAS BOUTIQUE</p><h1>Administración</h1><p>Gestión de productos e inventario · Sesión: {username}</p></div>
          <div className="admin-header-actions"><button className="admin-back" onClick={() => { setToken(''); setProducts([]); setNotice(''); setError('') }}>Cerrar sesión</button><button className="admin-back" onClick={onClose}>← Volver a la tienda</button></div>
        </header>

        <div className="admin-toolbar">
          <div><h2>Inventario de productos</h2><p>{products.length} productos activos en tu tienda</p></div>
          <div className="admin-toolbar-actions"><button className="admin-refresh" onClick={loadProducts}>↻ Actualizar</button><button className="admin-primary" onClick={openCreate}>＋ Agregar producto</button></div>
        </div>

        {notice && <div className="admin-notice">{notice}</div>}
        {error && <div className="admin-error">{error}<button onClick={() => setError('')}>×</button></div>}

        <div className="admin-filters">
          <label className="admin-search">⌕ <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por nombre, ID o slug..." /></label>
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filtrar categoría">
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {loading ? <p className="admin-message">Cargando productos...</p> : (
          <div className="admin-table-container">
            <table className="admin-table">
              <thead><tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr></thead>
              <tbody>
                {filtered.map(product => (
                  <tr key={product.id}>
                    <td><div className="admin-product"><img src={product.images?.[0]?.url || 'https://placehold.co/80x100'} alt={product.name} loading="lazy" /><div><strong>{product.name}</strong><small>ID: {product.id}</small></div></div></td>
                    <td>{product.category}</td><td>{formatPrice(product.price)}</td><td>{stockTotal(product)} unidades</td>
                    <td><span className="admin-status"><i />Activo</span></td>
                    <td><div className="admin-row-actions"><button onClick={() => openEdit(product)}>Editar</button><button className="admin-danger" onClick={() => setConfirmProduct(product)}>Desactivar</button></div></td>
                  </tr>
                ))}
                {!filtered.length && <tr><td colSpan="6" className="admin-empty">No se encontraron productos.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
      </section>
      )}

      {token && modalOpen && <div className="admin-modal-backdrop" onClick={e => { if (e.target === e.currentTarget) setModalOpen(false) }}>
        <form className="admin-form-modal" onSubmit={saveProduct}>
          <div className="admin-modal-header"><div><p className="admin-eyebrow">BELLAS BOUTIQUE</p><h2>{editingId ? 'Editar producto' : 'Agregar producto'}</h2></div><button type="button" className="admin-modal-close" onClick={() => setModalOpen(false)}>×</button></div>
          <div className="admin-form-grid">
            <label>Nombre *<input value={form.name} onChange={e => { const name = e.target.value; updateField('name', name); if (!editingId && !form.slug) updateField('slug', slugify(name)) }} required /></label>
            <label>Slug *<input value={form.slug} onChange={e => updateField('slug', slugify(e.target.value))} required /></label>
            <label>Categoría *<select value={form.category} onChange={e => updateField('category', e.target.value)}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
            <label>Precio (₡) *<input type="number" min="0" step="1" value={form.price} onChange={e => updateField('price', e.target.value)} required /></label>
            <label>Etiqueta (opcional)<input value={form.badge} onChange={e => updateField('badge', e.target.value)} placeholder="Nuevo, Oferta..." /></label>
            <label className="admin-full">Descripción *<textarea rows="3" value={form.description} onChange={e => updateField('description', e.target.value)} required /></label>
          </div>
          <section className="admin-form-section"><div className="admin-section-title"><h3>Imágenes</h3><button type="button" onClick={() => addRow('images')}>＋ Agregar imagen</button></div>
            {form.images.map((image, i) => <div className="admin-image-row" key={i}><label className="admin-full">URL de imagen<input value={image.url} onChange={e => updateRow('images', i, 'url', e.target.value)} placeholder="https://..." /></label><label>Texto alternativo<input value={image.alt} onChange={e => updateRow('images', i, 'alt', e.target.value)} /></label><button type="button" className="admin-remove" onClick={() => removeRow('images', i)} disabled={form.images.length === 1}>Quitar</button>{image.url && <img className="admin-image-preview" src={image.url} alt="Vista previa" onError={e => { e.currentTarget.style.display = 'none' }} onLoad={e => { e.currentTarget.style.display = 'block' }} />}</div>)}
          </section>
          <section className="admin-form-section"><div className="admin-section-title"><h3>Tallas, colores y stock</h3><button type="button" onClick={() => addRow('variants')}>＋ Agregar variante</button></div>
            {form.variants.map((variant, i) => <div className="admin-variant-row" key={i}><label>Talla<input value={variant.size} onChange={e => updateRow('variants', i, 'size', e.target.value)} placeholder="S, M, L, Única" /></label><label>Color<input value={variant.color} onChange={e => updateRow('variants', i, 'color', e.target.value)} placeholder="Negro" /></label><label>Stock<input type="number" min="0" value={variant.stock} onChange={e => updateRow('variants', i, 'stock', e.target.value)} /></label><label>SKU<input value={variant.sku} onChange={e => updateRow('variants', i, 'sku', e.target.value)} placeholder="Opcional" /></label><button type="button" className="admin-remove" onClick={() => removeRow('variants', i)} disabled={form.variants.length === 1}>Quitar</button></div>)}
          </section>
          <div className="admin-form-footer"><button type="button" className="admin-back" onClick={() => setModalOpen(false)}>Cancelar</button><button type="submit" className="admin-primary" disabled={saving}>{saving ? 'Guardando...' : editingId ? 'Guardar cambios' : 'Crear producto'}</button></div>
        </form>
      </div>}
      {token && confirmProduct && <div className="admin-confirm-backdrop" onClick={e => { if (e.target === e.currentTarget && !deactivating) setConfirmProduct(null) }}>
        <div className="admin-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="admin-confirm-title">
          <div className="admin-confirm-icon">!</div>
          <h2 id="admin-confirm-title">Desactivar producto</h2>
          <p>¿Deseás desactivar <strong>{confirmProduct.name}</strong>? Dejará de mostrarse en la tienda, pero seguirá guardado en tu inventario.</p>
          <div className="admin-confirm-actions">
            <button type="button" className="admin-confirm-cancel" onClick={() => setConfirmProduct(null)} disabled={deactivating}>Cancelar</button>
            <button type="button" className="admin-confirm-danger" onClick={deactivateConfirmed} disabled={deactivating}>{deactivating ? 'Desactivando…' : 'Sí, desactivar'}</button>
          </div>
        </div>
      </div>}
    </div>
  )
}
