import { useLocation, useParams } from 'react-router-dom';

export function DebugInfo() {
  const location = useLocation();
  const params = useParams();

  return (
    <div style={{
      position: 'fixed',
      bottom: '10px',
      right: '10px',
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '4px',
      fontSize: '12px',
      zIndex: 9999,
      maxWidth: '300px'
    }}>
      <strong>Debug Info:</strong><br/>
      <strong>Pathname:</strong> {location.pathname}<br/>
      <strong>Search:</strong> {location.search}<br/>
      <strong>Params:</strong> {JSON.stringify(params)}<br/>
      <strong>Locale:</strong> {params.locale || 'none'}
    </div>
  );
}
