
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import HomePage from './Home/HomePage'
import PlayStore from './PlayStore/PlayStore'
import MakeMoneyOnline from './MoneyGameSIte/MakeMoneyOnline'
import AboutPage from './About_Folder/AboutPage'
import Contact from './contact/Contact'
import LearnMore from './MoneyGameSIte/LearnMore'


const App = () => {
  return (
<>
<BrowserRouter>
  <Routes>
    <Route path="/" element={<MakeMoneyOnline />} />
    <Route path="/PlayStore" element={<PlayStore />} />
    <Route path="/Home" element={<HomePage />} />
    <Route path="/About" element={<AboutPage />} />
    <Route path="/Contact" element={<Contact />} />
    <Route path="/MakeMoney" element={<MakeMoneyOnline />} />
    {/* <Route path="/LogIn" element={<LogIn />} />
    <Route path="/SignUp" element={<SignUp/>} /> */}
    <Route path="/LearnMore" element={<LearnMore />}/> 
  </Routes>
</BrowserRouter>
</>
  )
}

export default App
