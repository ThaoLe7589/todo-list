import { useState } from 'react'
import './App.css'

type Todo = {
  id: number,
  name: string,
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed';
type Sort = 'az' | 'za' | 'newest' | 'oldest';

function App() {

  let [list, setList] = useState<Todo[]>([])
  let [text, setText] = useState<string>('');
  let [filter, setFilter] = useState<Filter>('all');
  let [sort, setSort] = useState<Sort>('newest');
  let [updateItem, setUpdateItem] = useState<boolean>(false);

  const removeItem = (removedItem: Todo) => {
    let newList = list.filter(item => {
      return item.id !== removedItem.id
    });
    setList(newList);
  }

  const updateTextChange = (e: any) => {

  const handleTextChange = (e: any) => {
    setText(e.target.value);
  }

  const addItem = () => {
    if (!text.trim()) return;
    setList([...list, {id: Date.now(), name: text, completed: false}]);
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
          <div key={item.id} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <input type="checkbox" />
            <p>{item.name}</p>
            <button onClick={() => updateItem(item)}>Edit</button>
            <button onClick={() => removeItem(item)}>X</button>
          </div>
        )
      })}
      </div>
    </>
  )
}

export default App
