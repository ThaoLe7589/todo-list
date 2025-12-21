import { useState, useMemo, type ChangeEvent } from 'react'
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
  let [searchText, setSearchText] = useState<string>('');
  let [filter, setFilter] = useState<Filter>('all');
  let [sort, setSort] = useState<Sort>('newest');
  let [isUpdate, setIsUpdate] = useState<boolean>(false);

  const removeItem = (removedItem: Todo) => {
    let newList = list.filter(item => {
      return item.id !== removedItem.id
    });
    setList(newList);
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

  const toggleComplete = (id: number) => {
    const updatedList = list.map(item => {
      if (item.id === id) {
        return {...item, completed: !item.completed}
      }
      return item;
    });
    setList(updatedList);
  };

  const filteredTodos = useMemo<Todo[]>(() => {
    const filtered = list
      .filter((t) => t.name.toLowerCase().includes(searchText.toLowerCase()))
      .filter((t) => {
        if (filter === "active") return !t.completed;
        if (filter === "completed") return t.completed;
        return true;
      });

    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case "latest":
          return b.id - a.id;
        case "oldest":
          return a.id - b.id;
        case "az":
          return a.name.localeCompare(b.name);
        case "za":
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return sorted;
  }, [list, searchText, filter, sort]);

  return (
    <>
      <div style={{display: 'flex', alignItems: 'center'}}>
        <input type='text' onChange={(e) => setText(e.target.value)} placeholder='Add Todo' value={text}></input>
        <button onClick={addItem} style={{fontWeight : 'bold'}}>+</button>
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        <input type='text' onChange={(e) => setSearchText(e.target.value)} value={searchText} placeholder='Search Todo'></input>
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        {[
          {label: 'All', value: 'all' as Filter},
          {label: 'Active', value: 'active' as Filter},
          {label: 'Completed', value: 'completed' as Filter}
        ].map((f) => (
          <button 
            key={f.value} 
            onClick={() => setFilter(f.value)} 
            style={{fontWeight: filter === f.value ? 'bold' : 'normal', color: 'white'}}
          >{f.label}</button> ))}
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        <select
          value={sort}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            setSort(e.target.value as Sort)
          }
        >
          <option value="newest">Latest</option>
          <option value="oldest">Oldest</option>
          <option value="az">A → Z</option>
          <option value="za">Z → A</option>
        </select>
      </div>

      {filteredTodos.map((item: any) => {
        return (
          <div key={item.id} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            <input type="checkbox" checked={item.completed} onChange={() => toggleComplete(item.id)}/>
            {
              isUpdate ? <input type="text" onChange={handleUpdateTextChange} defaultValue={item.name} /> : <p style={item.completed? {textDecoration: 'line-through'} : {}}>{item.name}</p>
            }
            <button onClick={() => isUpdate ? handleUpdate(item.id) : setIsUpdate(!isUpdate)}>{isUpdate ? 'Update' : 'Edit'}</button>
            <button onClick={() => removeItem(item)}>X</button>
          </div>
        )
      })}
    </>
  )
}

export default App
