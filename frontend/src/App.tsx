import './App.css'
import teamsData from './CollegeBasketballTeams.json'

function Heading() {
  return <h1>NCAA College Basketball Teams</h1>
}

function TeamCard({school, name, city, state}: {school: string, name: string, city: string, state: string}) {
  return (
    <>
      <h2>{school}</h2>
      <h3>Mascot: {name}</h3>
      <h3>Location: {city}, {state}</h3>
    </>
  )
}

function TeamList() {
  return (
    <>
      {teamsData.teams.map((team) => (
        <TeamCard key={team.tid} {...team} />
      ))}
    </>
  )
}

function Footer() {
  return <p>Data sourced from NCAA Basketball</p>
}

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