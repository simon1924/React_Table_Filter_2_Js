import { useState } from 'react'
import { dati } from "./assets/dati"
import './App.css'
import TableFilter from './Table_Filter/TableFilter';

function App() {

  const [d, setD] = useState(dati);
  // const initialFilters = {
  //   categoria: ["frutta", "carne"]
  // }

  const onFilterUpdate = (newData) => {
    setD(newData)

  }

  return (
    <>
      <div>Ciao</div>
      <table >
        <thead>
          <TableFilter
            rows={dati}
            onFilterUpdate={onFilterUpdate}
            //initialFilters={initialFilters}
            >
            {/* <th data-filterkey="categoria">Categoria</th>
            <th data-filterkey="cibo">Cibo</th> */}
            <th filterkey="categoria">Categoria</th>
            <th filterkey="cibo">Cibo</th>
          </TableFilter>
        </thead>

        <tbody>
          {(d.length > 0 ? d : dati).map((item, index) => (
            <tr key={"row_" + index}>
              <td className="cell">{item.categoria}</td>
              <td className="cell">{item.cibo}</td>
            </tr>
          ))}
        </tbody>
      </table >

    </>
  )
}

export default App