import './App.css';

import Counter from './components/Counter';
import Timer from './components/Timer';
import Mounting from './components/Mounting';
import Updating from './components/Updating';
import Unmounting from './components/Unmounting';
import Clock from './components/Clock';
import ColorChanger from './components/ColorChanger';
import ToggleComponent from './components/ToggleComponent';

function App() {
  return (
    <div className="container">

      <h1>React Lifecycle Practice</h1>

      <Counter />

      <Timer />

      <Mounting />

      <Updating />

      <Unmounting />

      <Clock />

      <ColorChanger />

      <ToggleComponent />

    </div>
  );
}

export default App;