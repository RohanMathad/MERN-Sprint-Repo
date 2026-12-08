import { useState } from 'react'

function App() {
  const [appName, setAppName] = useState('ekart-demo');
  const [image, setImage] = useState('nginx:alpine');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDeploy = async () => {
    setLoading(true);
    setStatus('Deploying to mock cluster...');
    
    try {
      const response = await fetch('http://localhost:8081/deploy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name: appName, image: image }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setStatus(`✅ ${data.message} (ID: ${data.podId})`);
      } else {
        setStatus(`❌ Error: ${data.message || 'Deployment failed'}`);
      }
    } catch (error) {
      console.error(error);
      setStatus('❌ Network error: Could not reach Go API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui' }}>
      <h2>Kubernetes Deployment Sandbox</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>App Name:</label>
        <input 
          value={appName} 
          onChange={(e) => setAppName(e.target.value)}
          style={{ padding: '8px', width: '200px' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px' }}>Docker Image:</label>
        <input 
          value={image} 
          onChange={(e) => setImage(e.target.value)}
          style={{ padding: '8px', width: '200px' }}
        />
      </div>

      <button 
        onClick={handleDeploy} 
        disabled={loading}
        style={{ 
          padding: '10px 20px', 
          backgroundColor: loading ? '#ccc' : '#0070f3', 
          color: 'white', 
          border: 'none', 
          cursor: loading ? 'not-allowed' : 'pointer' 
        }}
      >
        {loading ? 'Deploying...' : 'Deploy Pod'}
      </button>

      {status && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
          <strong>Status:</strong> {status}
        </div>
      )}
    </div>
  )
}

export default App