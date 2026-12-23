import { Chrome, Cursor } from './components/ui.jsx'
import { Opening, Pitch, Understanding, Opportunity, Strategy } from './chapters/One.jsx'
import { Identity, Catalogue, Profile } from './chapters/Two.jsx'
import { Website, Touchpoints, Deliverables, Journey, Why, Closing } from './chapters/Three.jsx'
import Work from './chapters/Work.jsx'
import Films from './chapters/Films.jsx'

export default function App() {
  return (
    <>
      <main>
        <Opening /><Pitch /><Understanding /><Opportunity /><Strategy /><Identity /><Catalogue /><Profile />
        <Website /><Touchpoints /><Deliverables /><Work /><Films /><Journey /><Why /><Closing />
      </main>
      <Chrome /><Cursor />
    </>
  )
}
