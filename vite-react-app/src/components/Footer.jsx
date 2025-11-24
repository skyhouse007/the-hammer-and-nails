import React from 'react'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="copyright">© {new Date().getFullYear()} The Hammer and Nails — Bangalore</div>
        <div className="footer-contact">
          <a href="mailto:service@hammerandnails.example">service@hammerandnails.example</a>
        </div>
      </div>
    </footer>
  )
}
