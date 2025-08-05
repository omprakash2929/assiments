const GitHubProfile = ({ user, loading, error }) => {
  if (loading) {
    return (
      <div className="content-card">
        <div className="card-body">
          <div className="loading-state">
            <div className="spinner"></div>
            <h4 className="state-title">Searching for user...</h4>
            <p className="state-description">Please wait while we fetch the user data</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="content-card">
        <div className="card-body">
          <div className="error-state">
            <div className="state-icon error">
              <span className="icon icon-warning"></span>
            </div>
            <h4 className="state-title">{error}</h4>
            <p className="state-description">Please try a different username</p>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="content-card">
        <div className="card-body">
          <div className="empty-state">
            <div className="state-icon empty">
              <span className="icon icon-user"></span>
            </div>
            <h4 className="state-title">Search a GitHub user to get started</h4>
            <p className="state-description">Enter a username above to view their profile</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="content-card">
      <div className="card-header">
        <h3 className="card-header-title">User Profile</h3>
      </div>
      <div className="card-body">
        <div className="profile-content">
          <img src={user.avatar_url || "https://via.placeholder.com/100"} alt={user.login} className="profile-avatar" />

          <div className="profile-info">
            <h2 className="profile-name">{user.name || user.login}</h2>
            <p className="profile-username">@{user.login}</p>

            {user.bio && <p className="profile-bio">{user.bio}</p>}

            <div className="profile-stats">
              {user.location && (
                <div className="profile-stat">
                  <span className="icon">📍</span>
                  {user.location}
                </div>
              )}

              <div className="profile-stat">
                <span className="icon icon-users"></span>
                {user.followers} followers
              </div>

              <div className="profile-stat">
                <span className="icon icon-book"></span>
                {user.public_repos} repositories
              </div>
            </div>

            <div className="profile-badges">
              <span className="badge">{user.followers} Followers</span>
              <span className="badge">{user.public_repos} Repos</span>
            </div>

            <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <span className="icon icon-external"></span>
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GitHubProfile
