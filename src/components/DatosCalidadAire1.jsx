import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { useEffect, useState } from 'react';



export const DatosCalidadAire1 = ({DatosBuscado}) => {

  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const [Ciudades, setCiudades] = useState([])
const [DatoNro, setDatoNro] = useState([])

let datosbuscados = DatosBuscado
useEffect(() => {
  setCiudades(Object.keys(datosbuscados))
  setDatoNro(Object.values(datosbuscados))

  console.log(Ciudades,DatoNro)
},[datosbuscados])

 let midata = {
    labels: Ciudades,
    datasets: [ // Cada una de las líneas del gráfico
        {
            label: 'Calidad Aire',
            data: DatoNro,
            tension: 0,
            fill : true,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            pointRadius: 5,
            pointBorderColor: 'rgba(255, 99, 132)',
            pointBackgroundColor: 'rgba(255, 99, 132)',
        },
        {
            label: 'Otra línea',
            data: [20, 25, 60, 65, 45, 10, 0, 25, 35, 7, 20, 25]
        },
    ],
 };

 let misoptions = {
    scales : {
        y : {
            min : 0
        },
        x: {
            ticks: { color: 'rgb(255, 99, 132)'}
        }
    }
 };
    return <Line data={midata} options={misoptions} className='grafico'/>
}