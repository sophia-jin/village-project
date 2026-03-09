import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import ProfileScreen from './components/ProfileScreen'
import DetailsScreen from './components/DetailsScreen'
import CreateVillagerScreen from './components/CreateVillagerScreen'
import JoinVillageScreen from './components/JoinVillageScreen'

export default function App() {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    pronouns: '',
    phone: '',
    birthday: '',
    mbti: '',
    location: '',
    hairStyle: 0,
    hairColor: 0,
    face: 0,
    villageCode: '',
    villageName: '',
  })

  const updateForm = (fields) => {
    setFormData((prev) => ({ ...prev, ...fields }))
  }

  const next = () => setStep((s) => s + 1)
  const back = () => setStep((s) => Math.max(0, s - 1))

  const screens = [
    <WelcomeScreen key="welcome" onGetStarted={next} onSignIn={() => {}} />,
    <ProfileScreen
      key="profile"
      data={formData}
      onChange={updateForm}
      onNext={next}
      onBack={back}
    />,
    <DetailsScreen
      key="details"
      data={formData}
      onChange={updateForm}
      onNext={next}
      onBack={back}
    />,
    <CreateVillagerScreen
      key="villager"
      data={formData}
      onChange={updateForm}
      onNext={next}
      onBack={back}
    />,
    <JoinVillageScreen
      key="village"
      data={formData}
      onChange={updateForm}
      onBack={back}
      onComplete={(data) => {
        console.log('Onboarding complete!', { ...formData, ...data })
        alert('Welcome to the Village!')
      }}
    />,
  ]

  return (
    <div className="min-h-screen bg-[#E8F4FD] relative overflow-hidden">
      {screens[step]}
    </div>
  )
}
