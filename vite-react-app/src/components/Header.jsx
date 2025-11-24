import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <Link to="/" className="brand-link">
            <h1 className="brand-title">The Hammer &amp; Nails</h1>
          </Link>
          <div className="brand-tag">Office chairs &amp; chair repair — Bangalore</div>
        </div>

        <nav className="main-nav">
          <Link to="/">Office Chairs</Link>
          <Link to="/repair">Repair / Inquiry</Link>
          <a className="phone" href="tel:+918000000000">+91 80 0000 0000</a>
        </nav>
      </div>
    </header>
  )
}
