import { useState } from "react"
import GitHubSearch from "../components/github/GitHubSearch"
import GitHubProfile from "../components/github/GitHubProfile"

const GitHubPage = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  return (
    <div className="page-container">
      <div className="page-content">
        <div className="page-header">
          <div className="page-header-icon github">
            <span className="icon icon-github"></span>
          </div>
          <h1 className="page-title">GitHub User Search</h1>
          <p className="page-subtitle">Search and explore GitHub user profiles</p>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h3 className="card-header-title">Search GitHub Users</h3>
            <p className="card-header-subtitle">Enter a GitHub username to view their profile</p>
          </div>
          <div className="card-body">
            <GitHubSearch onUserFound={setUser} onLoading={setLoading} onError={setError} />
          </div>
        </div>

        <GitHubProfile user={user} loading={loading} error={error} />
      </div>
    </div>
  )
}

export default GitHubPage
