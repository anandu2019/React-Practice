import React from 'react'
import { useState } from 'react'

const Expenses = () => {

  const [rows, setRows] = useState([]);

  const addItem = () => {
    setRows([...rows, ""]); // Add an empty string or default value
  };
  return (
    <div>
       <table
        border={1}
        align="center"
      >

        <tbody>
        <tr>
            <td>Expenses</td>
            <td>Enter Amount</td>
          </tr>
          {rows.map((item, index) => (
            <tr key={index}>
              <td><input type='text'></input></td>
              <td><input type='number'></input></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={addItem}>Add Row</button>
    </div>

  )
}

export default Expenses