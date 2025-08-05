import React from 'react'
import { Link } from "react-router-dom"

const HomePage = () => {
  return (
    <div className="page-container">
      <div className="page-content">
        <div className="home-header">
          <div className="home-icon">
            <span className="icon icon-home"></span>
          </div>
          <h1 className="home-title">Frontend Developer Assignment</h1>
          <p className="home-subtitle">
            A React application showcasing Redux Toolkit, React Router, and API integration skills
          </p>
        </div>

        <div className="home-cards">
          <div className="home-card">
            <div className="card-icon todo">
              <span className="icon icon-check"></span>
            </div>
            <h3 className="card-title">To-Do Application</h3>
            <p className="card-description">Manage your tasks with Redux state management</p>
            <Link to="/todo" className="card-button todo">
              Go to To-Do
            </Link>
          </div>

          <div className="home-card">
            <div className="card-icon github">
              <span className="icon icon-github"></span>
            </div>
            <h3 className="card-title">GitHub Dashboard</h3>
            <p className="card-description">Search and explore GitHub user profiles</p>
            <Link to="/github" className="card-button github">
              Go to GitHub
            </Link>
          </div>
        </div>

        <div className="home-footer">
          <p>Built with React, Redux Toolkit, and modern web technologies</p>
        </div>
      </div>
    </div>
  )
}

export default HomePage
