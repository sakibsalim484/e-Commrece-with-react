import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} My Shop. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
