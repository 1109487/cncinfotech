import { Routes, Route } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import TopBar from './components/TopBar'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import StudentCorner from './pages/StudentCorner'
import Support from './pages/Support'
import OurPartners from './pages/OurPartners'
import CapacityBuilding from './pages/CapacityBuilding'
import Placements from './pages/Placements'
import Network from './pages/Network'
import OnlineCourses from './pages/OnlineCourses'
import FreeOnlineExam from './pages/FreeOnlineExam'

function App() {
  return (
    <>
      <Helmet>
        <html lang="en" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Helmet>
      <div className="App">
        <TopBar />
        <Header />
        <main style={{ minHeight: 'calc(100vh - 200px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/course/:slug" element={<CourseDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/student-corner" element={<StudentCorner />} />
            <Route path="/support" element={<Support />} />
            <Route path="/our-partners" element={<OurPartners />} />
            <Route path="/capacity-building" element={<CapacityBuilding />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/network" element={<Network />} />
            <Route path="/online-courses" element={<OnlineCourses />} />
            <Route path="/free-online-exam" element={<FreeOnlineExam />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
