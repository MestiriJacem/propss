// Import the CSS file for styling this component
import './PlayerCard.css'

/**
 * PlayerCard Component
 * 
 * This is a REUSABLE component that displays information about a football player.
 * 
 * PROPS CONCEPT:
 * - Props (short for "properties") are how we pass data from a parent component to a child component
 * - Props are READ-ONLY - the child component cannot modify them
 * - Props allow us to reuse the same component with different data
 * 
 * @param {string} name - The player's full name (passed as a prop)
 * @param {string} image - The URL of the player's image (passed as a prop)
 * @param {string} nationality - The player's country of origin (passed as a prop)
 * @param {number} age - The player's age in years (passed as a prop)
 * 
 * DESTRUCTURING:
 * Instead of writing: function PlayerCard(props) { props.name, props.image, etc. }
 * We use destructuring: function PlayerCard({ name, image, nationality, age })
 * This makes the code cleaner and easier to read!
 */
function PlayerCard({ name, image, nationality, age }) {
  return (
    // Main container div with CSS class for styling
    <div className="player-card">
      {/* Image container - wraps the player's photo */}
      <div className="player-image-container">
        <img 
          src={image}  // Using the 'image' prop as the image source
          alt={name}   // Accessibility: alt text uses the 'name' prop
          className="player-image"
          // Error handler: if the image fails to load, show a placeholder
          onError={(e) => {
            // Fallback if image URL is broken or doesn't load
            e.target.src = 'https://via.placeholder.com/200?text=Player'
          }}
        />
      </div>
      
      {/* Information section - displays player details */}
      <div className="player-info">
        {/* Player's name - using the 'name' prop */}
        <h3 className="player-name">{name}</h3>
        
        {/* Details container */}
        <div className="player-details">
          {/* Display nationality - using the 'nationality' prop */}
          <p className="player-nationality">
            <span className="label">Nationality:</span> {nationality}
          </p>
          
          {/* Display age - using the 'age' prop */}
          <p className="player-age">
            <span className="label">Age:</span> {age} years old
          </p>
        </div>
      </div>
    </div>
  )
}

// Export the component so it can be imported and used in other files
export default PlayerCard

