// Import CSS file for styling
import './App.css'
// Import the Navbar component (layout component)
import Navbar from './components/layout/Navbar'
// Import the PlayerCard component we created
// This is how we use components in React - import them and then use them like HTML tags
import PlayerCard from './components/PlayerCard'

/**
 * App Component - Main Component
 * 
 * This is the root component of our application.
 * It contains the data (players array) and passes it to child components as PROPS.
 */
function App() {
  /**
   * PLAYERS ARRAY
   * 
   * This array contains 11 football players.
   * Each player is an OBJECT with 4 properties:
   * - name: string (player's name)
   * - image: string (URL to player's photo)
   * - nationality: string (player's country)
   * - age: number (player's age)
   * 
   * This data will be passed to PlayerCard components as PROPS!
   */
  const players = [
    {
      name: 'Lionel Messi',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/28003-1671435885.jpg?lm=1',
      nationality: 'Argentina',
      age: 36
    },
    {
      name: 'Cristiano Ronaldo',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/8198-1671435885.jpg?lm=1',
      nationality: 'Portugal',
      age: 39
    },
    {
      name: 'Kylian Mbappé',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/342229-1671435885.jpg?lm=1',
      nationality: 'France',
      age: 25
    },
    {
      name: 'Erling Haaland',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/418560-1671435885.jpg?lm=1',
      nationality: 'Norway',
      age: 23
    },
    {
      name: 'Kevin De Bruyne',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/88755-1671435885.jpg?lm=1',
      nationality: 'Belgium',
      age: 32
    },
    {
      name: 'Mohamed Salah',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/148455-1671435885.jpg?lm=1',
      nationality: 'Egypt',
      age: 31
    },
    {
      name: 'Virgil van Dijk',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/139208-1671435885.jpg?lm=1',
      nationality: 'Netherlands',
      age: 32
    },
    {
      name: 'Luka Modrić',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/35766-1671435885.jpg?lm=1',
      nationality: 'Croatia',
      age: 38
    },
    {
      name: 'Neymar Jr',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/68290-1671435885.jpg?lm=1',
      nationality: 'Brazil',
      age: 31
    },
    {
      name: 'Robert Lewandowski',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/38266-1671435885.jpg?lm=1',
      nationality: 'Poland',
      age: 35
    },
    {
      name: 'Karim Benzema',
      // Image URL - this prop will be passed to PlayerCard component
      image: 'https://img.a.transfermarkt.technology/portrait/header/18922-1671435885.jpg?lm=1',
      nationality: 'France',
      age: 36
    }
  ]

  /**
   * RETURN STATEMENT
   * 
   * This is what gets rendered to the screen.
   * React components MUST return JSX (JavaScript XML - looks like HTML)
   */
  return (
    <div>
      {/* Navbar component - displays navigation bar */}
      <Navbar />
      
      {/* Main content container */}
      <div className="app-container">
        {/* Page title */}
        <h1 className="main-title">Football Team - 11 Players</h1>
        {/* Subtitle explaining the exercise */}
        <p className="subtitle">Learning React Props: Each card receives data as props</p>
        
        {/* Container for all player cards */}
        <div className="players-container">
          {/**
           * RENDERING PLAYER CARDS WITH PROPS
           * 
           * This is the KEY PART of learning PROPS!
           * 
           * .map() function:
           * - Loops through the 'players' array
           * - For each player, it creates a PlayerCard component
           * - Returns an array of 11 PlayerCard components
           * 
           * PROPS PASSING:
           * - We pass data from parent (App) to child (PlayerCard) using props
           * - Syntax: <ComponentName propName={value} />
           * - Each PlayerCard receives: name, image, nationality, and age
           * 
           * KEY PROP:
           * - 'key' is required by React when rendering lists
           * - Helps React identify which items have changed
           * - Should be unique for each item (we use the index here)
           */}
          {players.map((player, index) => (
            <PlayerCard
              key={index}                    // Required: unique key for each item in the list
              name={player.name}             // Passing 'name' prop from player object
              image={player.image}           // Passing 'image' prop from player object
              nationality={player.nationality} // Passing 'nationality' prop from player object
              age={player.age}               // Passing 'age' prop from player object
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Export the App component so it can be used in main.jsx
export default App
