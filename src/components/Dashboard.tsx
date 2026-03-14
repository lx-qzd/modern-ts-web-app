import { useUsers } from '../hooks/useUsers';
import { usePosts } from '../hooks/usePosts';
import './Dashboard.css';

export function Dashboard() {
  const usersState = useUsers();
  const postsState = usePosts();

  return (
    <div className="dashboard-container animate-fade-in">
      <header className="dashboard-header glass-panel">
        <h1 className="text-gradient">Acme Corp Dashboard</h1>
        <p className="text-secondary">Modern API-Driven Architecture</p>
      </header>

      <div className="dashboard-grid">
        <section className="dashboard-section glass-panel">
          <div className="section-header">
            <h2>Active Users</h2>
            {usersState.status === 'loading' && <div className="spinner pulse-glow"></div>}
          </div>

          {usersState.status === 'error' && (
            <div className="error-state">
              <p>{usersState.error}</p>
            </div>
          )}

          {usersState.status === 'success' && (
            <ul className="user-list">
              {usersState.data.slice(0, 5).map(user => (
                <li key={user.id} className="user-card glass-panel">
                  <div className="user-avatar">
                    {user.name.charAt(0)}
                  </div>
                  <div className="user-info">
                    <h3>{user.name}</h3>
                    <p className="text-secondary">@{user.username}</p>
                    <a href={`mailto:${user.email}`} className="text-muted text-sm">{user.email}</a>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="dashboard-section glass-panel">
          <div className="section-header">
            <h2>Recent Posts</h2>
            {postsState.status === 'loading' && <div className="spinner pulse-glow"></div>}
          </div>

          {postsState.status === 'error' && (
            <div className="error-state">
              <p>{postsState.error}</p>
            </div>
          )}

          {postsState.status === 'success' && (
            <div className="post-grid">
              {postsState.data.slice(0, 4).map(post => (
                <article key={post.id} className="post-card glass-panel">
                  <h3>{post.title}</h3>
                  <p className="text-secondary">{post.body}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
