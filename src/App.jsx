import React, { useContext } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import { Mystore } from './contextapi/Auth';
import Hero from './components/Hero';

const App = () => {
  let { toggle } = useContext(Mystore);

  return (
    <div className='bg-black h-full w-full text-white pb-20'>
      {toggle ? <Register /> : <Login />}
    </div>
  );
};

export default App;