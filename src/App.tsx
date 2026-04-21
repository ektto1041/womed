import { Frame, FloatingButtons, Splash } from './components'
import { useAnonymousAuth } from './hooks'
import { Account, Calendar, Couple, Footer, Gallery, Greeting, Hero, Map, RSVP } from './sections'

function App() {
  useAnonymousAuth()

  return (
    <>
      <Frame>
        <Hero />
        <Greeting />
        <Couple />
        <Calendar />
        <Map />
        <RSVP />
        <Account />
        <Gallery />
        <Footer />
      </Frame>
      <FloatingButtons />
      <Splash />
    </>
  )
}

export default App
