import { useState } from 'react'
import './App.css'

function App() {

  let [list, setList] = useState<string[]>([
    'Go to the office',
    'Finish ANN-2025',
    'Finish ANN-2026'
  ])

  let [text, setText] = useState<string>('');

  const removeItem = (removedItem: string) => {
    let newList = list.filter(item => {
      return item !== removedItem
    });
    setList(newList);
  }

  const handleTextChange = (e: any) => {
    setText(e.target.value);
  }

  const addItem = () => {
    setList([...list, text]);
    setText('');
  }

  return (
    <>
      <div style={{display: 'flex', alignItems: 'center'}}>
        <input type='text' onChange={handleTextChange} value={text}></input>
        <button onClick={addItem} style={{fontWeight : 'bold'}}>+</button>
      </div>
      <div>
      {list.map((item) => {
        return (
          <div key={item} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <input type="checkbox" />
            <p>{item}</p>
            <button onClick={() => removeItem(item)}>X</button>
          </div>
        )
      })}
      </div>
    </>
  )
}

export default App
