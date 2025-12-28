import { useState, useReducer, useMemo, type ChangeEvent } from 'react'
import './App.css'

type Todo = {
  id: number,
  name: string,
  completed: boolean
}

type Filter = 'all' | 'active' | 'completed';
type Sort = 'az' | 'za' | 'newest' | 'oldest';

type State = {
  list: Todo[]
  text: string
  updateText: string
  searchText: string
  filter: Filter
  sort: Sort
  isUpdate: boolean
  editingId: number | null
}

type Action =
  | { type: 'set_list'; payload: Todo[] }
  | { type: 'set_text'; payload: string }
  | { type: 'set_update_text'; payload: string }
  | { type: 'set_is_update'; payload: boolean }
  | { type: 'set_search'; payload: string }
  | { type: 'set_filter'; payload: Filter }
  | { type: 'set_sort'; payload: Sort }
  | { type: 'add_todo' }
  | { type: 'remove_todo'; payload: number }
  | { type: 'toggle_complete'; payload: number }
  | { type: 'start_edit'; payload: Todo }
  | { type: 'update_todo' }

const initialState: State = {
  list: [],
  text: '',
  updateText: '',
  searchText: '',
  filter: 'all',
  sort: 'newest',
  isUpdate: false,
  editingId: null
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'set_list':
      return { ...state, list: action.payload }
    case 'set_text':
      return { ...state, text: action.payload }
    case 'set_update_text':
      return { ...state, updateText: action.payload }
    case 'set_search':
      return { ...state, searchText: action.payload }
    case 'set_filter':
      return { ...state, filter: action.payload }
    case 'set_sort':
      return { ...state, sort: action.payload }
    case 'set_is_update':
      return { ...state, isUpdate: action.payload }
    default:
      return state
  }
}

function App() {

  const [state, dispatch] = useReducer(reducer, initialState)

  const removeItem = (removedItem: Todo) => {
    let newList = state.list.filter(item => {
      return item.id !== removedItem.id
    });
    dispatch({type: 'set_list', payload: newList});
  }

  const handleUpdateTextChange = (e: any) => {
    dispatch({type: 'set_update_text', payload: e.target.value});
  }

  const addItem = () => {
    if (!state.text.trim()) return;
    dispatch({type: 'set_list', payload: [...state.list, {id: Date.now(), name: state.text, completed: false}]});
    dispatch({type: 'set_text', payload: ''});
  }

  const handleUpdate = (id) => {
    if (!state.updateText.trim()) return;
    const updatedList = state.list.map(item => {
      if (item.id == id) {
        return {...item, name: state.updateText}
      }
    });
    dispatch({type: 'set_list', payload: updatedList as Todo[]});
    dispatch({type: 'set_is_update', payload: false});
    dispatch({type: 'set_text', payload: ''});
  }

  const toggleComplete = (id: number) => {
    const updatedList = state.list.map(item => {
      if (item.id === id) {
        return {...item, completed: !item.completed}
      }
      return item;
    });
    dispatch({type: 'set_list', payload: updatedList});
  };

  const filteredTodos = useMemo<Todo[]>(() => {
    const filtered = state.list
      .filter((t) => t.name.toLowerCase().includes(state.searchText.toLowerCase()))
      .filter((t) => {
        if (state.filter === "active") return !t.completed;
        if (state.filter === "completed") return t.completed;
        return true;
      });

    const sorted = [...filtered].sort((a, b) => {
      switch (state.sort) {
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
  }, [state.list, state.searchText, state.filter, state.sort]);

  return (
    <>
      <div style={{display: 'flex', alignItems: 'center'}}>
        <input type='text' onChange={e => dispatch({type: 'set_text', payload: e.target.value})} placeholder='Add Todo' value={state.text}></input>
        <button onClick={addItem} style={{fontWeight : 'bold'}}>+</button>
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        <input type='text' onChange={e => dispatch({type: 'set_search', payload: e.target.value})} value={state.searchText} placeholder='Search Todo'></input>
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        {[
          {label: 'All', value: 'all' as Filter},
          {label: 'Active', value: 'active' as Filter},
          {label: 'Completed', value: 'completed' as Filter}
        ].map((f) => (
          <button 
            key={f.value} 
            onClick={() => dispatch({type: 'set_filter', payload: f.value})} 
            style={{fontWeight: state.filter === f.value ? 'bold' : 'normal', color: 'white'}}
          >{f.label}</button> ))}
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        <select
          value={state.sort}
          onChange={e => 
            dispatch({type: 'set_sort', payload: e.target.value as Sort})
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
              state.isUpdate ? <input type="text" onChange={handleUpdateTextChange} defaultValue={item.name} /> : <p style={item.completed? {textDecoration: 'line-through'} : {}}>{item.name}</p>
            }
            <button onClick={() => state.isUpdate ? handleUpdate(item.id) : dispatch({type: 'set_is_update', payload: true})}>{state.isUpdate ? 'Update' : 'Edit'}</button>
            <button onClick={() => removeItem(item)}>X</button>
          </div>
        )
      })}
    </>
  )
}

export default App
