import { NavLink } from 'react-router-dom';
import './Menu.css';

function Menu() {
  return (
    <nav>
      <NavLink to="/" className={({ isActive }) => isActive ? 'enlace activo' : 'enlace'}>Inicio</NavLink>
      <NavLink to="/productos" className={({ isActive }) => isActive ? 'enlace activo' : 'enlace'}>Productos</NavLink>
      <NavLink to="/contacto" className={({ isActive }) => isActive ? 'enlace activo' : 'enlace'}>Contacto</NavLink>
      <NavLink to="/pokemons" className={({ isActive }) => isActive ? 'enlace activo' : 'enlace'}>Pokemons</NavLink>
      <NavLink to="/demonslayer" className={({ isActive }) => isActive ? 'enlace activo' : 'enlace'}>Demon Slayer</NavLink>
    </nav>
  );
}
export default Menu;