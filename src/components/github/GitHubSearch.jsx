import { useState } from "react"

const GitHubSearch = ({ onUserFound, onLoading, onError }) => {
  const [username, setUsername] = useState("")

  const handleSearch = async (e) => {
    e.preventDefault()

    if (!username.trim()) {
      onError("Please enter a username")
      return
    }

    onLoading(true)
    onError(null)
    onUserFound(null)

    try {
      const response = await fetch(`https://api.github.com/users/${username.trim()}`)

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("User not found")
        }
        throw new Error("Failed to fetch user data")
      }

      const userData = await response.json()
      onUserFound(userData)
    } catch (err) {
      onError(err.message || "An error occurred")
    } finally {
      onLoading(false)
    }
  }

  return (
    <form onSubmit={handleSearch} className="search-form">
      <div className="input-group">
        <span className="input-icon icon icon-github"></span>
        <input
          type="text"
          className="form-control"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button className="btn btn-secondary" type="submit" disabled={!username.trim()}>
          <span className="icon icon-search"></span>
          Search
        </button>
      </div>
    </form>
  )
}

export default GitHubSearch
