import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider, DataProvider, LanguageProvider } from './context';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <DataProvider>
          <App />
        </DataProvider>
      </ThemeProvider>
    </LanguageProvider>
  </React.StrictMode>
);