import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// Components
import PostCard from './components/Wall/Posts/PostCard';

// Mock Data
import { samplePosts } from './utils/mock-data/samplePosts';

function App() {
  const [count, setCount] = useState(0)

  const calculateSomething = (income: number) => {
    type Employee = {
      readonly id: number,
      name: string,
      retire: (date: Date) => void
    }
    let employee: Employee = { 
      id: 1,
      name: 'John',
      retire: (date: Date) => {
        console.log(date);
      }
    }
  }

  // Union Types
  const kgToLbs = (weight: number | string): number => {
    // Narrowing
    if (typeof weight === 'number')
      return weight * 2.2;
    else
      return parseInt(weight) * 2.2;
  }

  // Intersection Types
  const UIStuff = () => {
    type Draggable = {
      drag: () => void
    };

    type Resizable = {
      resize: () => void
    }

    type UIWidget = Draggable & Resizable;

    let textBox: UIWidget = {
      drag: () => {},
      resize: () => {},
    }
  }

  const typeAlias = () => {
    type Quantity = 50 | 100;
    let quantity: Quantity = 100;
  }

  // nullable types

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      {samplePosts.map(post => (
        <PostCard key={post.title} post={post} />
      ))}
    </>
  )
}

export default App
