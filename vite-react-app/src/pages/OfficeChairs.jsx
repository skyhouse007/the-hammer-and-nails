import React from 'react'
import { useNavigate } from 'react-router-dom'

const products = [
  { id: 'pro-01', name: 'ErgoSwivel 200', price: '₹6,500', desc: 'Adjustable lumbar support, mesh back, 360° swivel.' },
  { id: 'pro-02', name: 'Executive Leather LX', price: '₹12,000', desc: 'High-back leather, padded armrests, polished base.' },
  { id: 'pro-03', name: 'TaskMesh Basic', price: '₹3,200', desc: 'Lightweight task chair with breathable mesh and tilt.' },
  { id: 'pro-04', name: 'Manager Comfort Pro', price: '₹8,750', desc: 'Height-adjustable, headrest, memory-foam seat.' }
]

export default function OfficeChairs(){
  const navigate = useNavigate()

  function handleEnquire(product){
    // navigate to repair/inquiry form with product prefilled
    navigate(`/repair?model=${encodeURIComponent(product.name)}&id=${product.id}`)
  }

  return (
    <section>
      <h2>Office Chairs — Catalog</h2>
      <p>Browse our available office chair models. Click "Enquire" to send an inquiry for a specific model.</p>

      <div className="product-grid">
        {products.map(p => (
          <article className="product-card" key={p.id}>
            <img className="product-img" src={`https://via.placeholder.com/480x300?text=${encodeURIComponent(p.name)}`} alt={p.name} />
            <div className="product-body">
              <h3>{p.name}</h3>
              <p className="product-desc">{p.desc}</p>
              <div className="product-meta">
                <strong>{p.price}</strong>
                <button className="btn-enquire" onClick={() => handleEnquire(p)}>Enquire</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
