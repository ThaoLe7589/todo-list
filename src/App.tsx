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
  let [updateText, setUpdateText] = useState<string>('');
  let [filter, setFilter] = useState<Filter>('all');
  let [sort, setSort] = useState<Sort>('newest');
  let [isUpdate, setIsUpdate] = useState<boolean>(false);

  const removeItem = (removedItem: Todo) => {
    let newList = list.filter(item => {
      return item.id !== removedItem.id
    });
    setList(newList);
  }

  const handleTextChange = (e: any) => {
    setText(e.target.value);
  }

  const handleUpdateTextChange = (e: any) => {
    setUpdateText(e.target.value);
  }

  const addItem = () => {
    if (!text.trim()) return;
    setList([...list, {id: Date.now(), name: text, completed: false}]);
    setText('');
  }

  const handleUpdate = (id) => {
    if (!updateText.trim()) return;
    const updatedList = list.map(item => {
      if (item.id == id) {
        return {...item, name: updateText}
      }
    });
    setList(updatedList as Todo[]);
    setIsUpdate(false);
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
            {
              isUpdate ? <input type="text" onChange={handleUpdateTextChange} defaultValue={item.name} /> : <p>{item.name}</p>
            }
            <button onClick={() => isUpdate ? handleUpdate(item.id) : setIsUpdate(!isUpdate)}>{isUpdate ? 'Update' : 'Edit'}</button>
            <button onClick={() => removeItem(item)}>X</button>
          </div>
        )
      })}
      </div>
    </>
  )
}

export default App
