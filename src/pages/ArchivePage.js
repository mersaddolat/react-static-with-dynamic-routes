import { useTranslation } from 'react-i18next';
import { useSearchParams, Link } from 'react-router-dom';
import { useCurrentLocale } from '../components/LocaleWrapper';

export function ArchivePage() {
  const { t } = useTranslation();
  const currentLocale = useCurrentLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const category = searchParams.get('category') || 'all';
  const page = searchParams.get('page') || '1';
  const sort = searchParams.get('sort') || 'date';

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'all' || value === '1' || value === 'date') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const mockPosts = [
    { id: 1, title: 'React Router Basics', category: 'tutorial', date: '2024-01-15' },
    { id: 2, title: 'Dynamic Routing Guide', category: 'guide', date: '2024-01-10' },
    { id: 3, title: 'URL Parameters Explained', category: 'tutorial', date: '2024-01-05' },
    { id: 4, title: 'Advanced Routing Patterns', category: 'advanced', date: '2024-01-01' },
  ];

  const filteredPosts = mockPosts.filter(post => 
    category === 'all' || post.category === category
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>{t('pages.archive.title')}</h1>
      <p>{t('pages.archive.description')}</p>

      {/* URL Parameters Demo */}
      <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3>URL Parameters Demo</h3>
        <p><strong>Current URL:</strong> {window.location.pathname}{window.location.search}</p>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '15px', flexWrap: 'wrap' }}>
          <div>
            <label>Category: </label>
            <select 
              value={category} 
              onChange={(e) => handleFilterChange('category', e.target.value)}
              style={{ padding: '5px' }}
            >
              <option value="all">All</option>
              <option value="tutorial">Tutorial</option>
              <option value="guide">Guide</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          
          <div>
            <label>Page: </label>
            <select 
              value={page} 
              onChange={(e) => handleFilterChange('page', e.target.value)}
              style={{ padding: '5px' }}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
          
          <div>
            <label>Sort: </label>
            <select 
              value={sort} 
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              style={{ padding: '5px' }}
            >
              <option value="date">Date</option>
              <option value="title">Title</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>
      </div>

      {/* Posts List */}
      <div>
        <h3>Posts ({filteredPosts.length})</h3>
        {filteredPosts.map(post => (
          <div key={post.id} style={{ 
            padding: '15px', 
            margin: '10px 0', 
            border: '1px solid #ddd', 
            borderRadius: '8px',
            backgroundColor: 'white'
          }}>
            <h4>
              <Link 
                to={`/${currentLocale}/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`}
                style={{ textDecoration: 'none', color: '#007bff' }}
              >
                {post.title}
              </Link>
            </h4>
            <p><strong>Category:</strong> {post.category}</p>
            <p><strong>Date:</strong> {post.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
