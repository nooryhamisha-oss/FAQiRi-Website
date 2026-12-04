import { Link } from 'react-router-dom';
export default function ProductCard({product}){return <article className="card"><div className="product-art">{product.icon}</div><h3>{product.name}</h3><p className="muted">{product.category}</p><p className="muted">Sample product — price not confirmed</p><Link className="button" to={`/product/${product.id}`}>View details</Link></article>}
