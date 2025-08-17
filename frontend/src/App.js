import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/properties/');
      setProperties(response.data.results || response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching properties:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="App">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1 style={{ letterSpacing: '2px', fontWeight: 700, fontSize: '2.5rem', margin: 0 }}>Real Estate Platform</h1>
      </header>

      <main>
        <h2 style={{ color: '#3a7bd5', marginBottom: 24 }}>Properties ({properties.length})</h2>

        {properties.length === 0 ? (
          <p className="no-properties">No properties found. Add some properties in the Django admin.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
            {properties.map((property) => (
              <div key={property.id} className="property-card">
                <h3>{property.title}</h3>
                <p><strong>Type:</strong> {property.property_type}</p>
                <p><strong>Status:</strong> {property.status}</p>
                <p><strong>Price:</strong> ${property.price}</p>
                <p><strong>Location:</strong> {property.location}</p>
                <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
                <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
                <p><strong>Size:</strong> {property.size} sq ft</p>
                <p>{property.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;