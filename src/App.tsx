import { Shell } from './Shell'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Lab } from './components/Lab'
import { Path } from './components/Path'
import { Archive } from './components/Archive'
import { Toolkit } from './components/Toolkit'
import { Court } from './components/Court'
import { Contact } from './components/Contact'

export function App() {
  return (
    <Shell page="home">
      <Hero />
      <About />
      <Work />
      <Lab />
      <Path />
      <Archive />
      <Toolkit />
      <Court />
      <Contact />
    </Shell>
  )
}
