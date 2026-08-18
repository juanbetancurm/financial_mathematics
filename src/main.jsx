import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import ReadingNavigator from './components/ReadingNavigator';
import './styles.css';
import './reading.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <ReadingNavigator />
    </BrowserRouter>
  </React.StrictMode>
);
