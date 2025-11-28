import React from 'react'
import { TarjetasHome } from '../components/Tarjetas_Home'
import "../estilos/Home/Home.css"




export const Home = ({setImg_link}) => {
  return (
    <div className='contenedor_home'>
      <TarjetasHome></TarjetasHome> 
    </div>
  )
}
