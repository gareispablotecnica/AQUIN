import React from 'react'
// --> Nombre import Ubicacion
import Logo from '../assets/img/Logo.png'
import './Layouts.css';

function Layouts() {
  return (
    <>
        {/* header.encabezado>img+nav.menu>a*4 */}
        <header className="encabezado">
            <img src={Logo} alt="Logo" title='Logo'/>
            <nav className="menu">
                <a href="">Nosotros</a>
                <a href="">Galeria</a>
                <a href="">Productos</a>
                <a href="">Contactos</a>
                </nav>
        </header>
    </>
  )
}

export default Layouts