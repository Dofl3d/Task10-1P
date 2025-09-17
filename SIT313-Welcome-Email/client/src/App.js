import React from 'react';
import Newsletter from './components/Newsletter';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>DEV@Deakin</h1>
        <p>Your Developer Community Hub</p>
      </header>
      
      <main>
        <section className="hero-section">
          <h2>Welcome to DEV@Deakin</h2>
          <p>Connect, Learn, and Grow with Fellow Developers</p>
        </section>
        
        {/* Newsletter Component - This is what you're adding for Task 10.1P */}
        <Newsletter />
        
        <section className="features-section">
          <h3>What We Offer</h3>
          <p>Join our community for the latest in development trends, tutorials, and networking opportunities.</p>
        </section>
      </main>
    </div>
  );
}

export default App;