import React, { useState } from 'react'
import { DatosCalidadAire1 } from '../components/DatosCalidadAire1'
import { MapaCalidadAire } from '../components/MapaCalidadAire'
import "../estilos/Page1/page1.css"


export const Page1 = () => {
  const [DatosBuscados, setDatosBuscados] = useState({})
  const [Contador, setContador] = useState(0)

  const DatosRecientes = (ciudad,dato) =>{
    setContador(Contador + 1);
    setDatosBuscados({...DatosBuscados,[ciudad]:dato})
    
  }

  return (
    <div className='contenedor'>
      <img src="https://media.gq.com.mx/photos/5d5fede9e640cd0009a45b7e/16:9/w_2560%2Cc_limit/aire.jpg" className='fondo_aire' alt="" />
      <div className="contenedor_content">
        <MapaCalidadAire setDatosBuscados={DatosRecientes}></MapaCalidadAire>
        <DatosCalidadAire1 DatosBuscado={DatosBuscados}></DatosCalidadAire1>
      </div>
    </div>
  )
}
