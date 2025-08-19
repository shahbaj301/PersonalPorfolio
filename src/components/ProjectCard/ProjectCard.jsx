import React from 'react'
import "./ProjectCard.css"

function ProjectCard({title, description, githubLink}) {
  const handleCardClick = () => {
    if (githubLink) {
      window.open(githubLink, '_blank');
    }
  }

  return (
    <div className="project-card" onClick={handleCardClick}>
        <h1>{title}</h1>
        <div className="project-hovercard">
            <p className="project-description">{description}</p>
            {githubLink && (
              <div className="github-link">
                <svg className="github-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387 8.806 23.498 9 23.126 9 22.81V20.576C5.662 21.302 4.967 19.16 4.967 19.16 4.421 17.773 3.634 17.404 3.634 17.404 2.545 16.659 3.717 16.675 3.717 16.675 4.922 16.759 5.556 17.912 5.556 17.912 6.626 19.746 8.363 19.216 9.048 18.909 9.155 18.134 9.466 17.604 9.81 17.305 7.145 17 4.343 15.971 4.343 11.374 4.343 10.063 4.812 8.993 5.579 8.153 5.455 7.85 4.998 6.628 5.658 5.033 5.658 5.033 6.675 4.651 8.98 6.208 8.98 6.208 10.058 5.083 11.458 5.083 12.535 6.208 12.535 6.208 14.84 4.65 15.846 5.033 15.846 5.033 16.506 6.628 16.049 7.851 15.925 8.153 16.692 8.993 17.161 10.064 17.161 11.374 17.161 15.978 14.351 17.007 11.677 17.305 12.021 17.604 12.332 18.134 12.439 18.909 13.124 19.215 14.861 19.745 15.931 17.912 16.565 16.758 17.199 16.674 17.199 16.674 18.371 16.658 17.184 17.772 16.587 17.386 21.79 12.001 21.79 6.627 21.79 1.254 16.417 1.254 9.791Z" fill="currentColor"/>
                </svg>
                <span>View on GitHub</span>
              </div>
            )}
        </div>
    </div>
  )
}

export default ProjectCard
