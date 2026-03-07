import './App.css'
// Import team data from the JSON file in the src folder
import teamsData from './CollegeBasketballTeams.json'

// Heading component - displays the site title, used in App()
function Heading() {
  return <h1>NCAA College Basketball Teams</h1>
}

// TeamCard component - displays info for a single team, used in TeamList()
function TeamCard({school, name, city, state}: {school: string, name: string, city: string, state: string}) {
  return (
    <>
      <h2>{school}</h2>
      <h3>Mascot: {name}</h3>
      <h3>Location: {city}, {state}</h3>
    </>
  )
}

// TeamList component - maps over all teams and renders a TeamCard for each, used in App()
function TeamList() {
  return (
    <>
      {teamsData.teams.map((team) => (
        <TeamCard key={team.tid} {...team} />
      ))}
    </>
  )
}

// Footer component - displays a data source note, used in App()
function Footer() {
  return <p>Data sourced from NCAA Basketball</p>
}

// App component - root component that renders Heading, TeamList, and Footer
function App() {
  return (
    <>
      <Heading />
      <TeamList />
      <Footer />
    </>
  )
}

export default App
