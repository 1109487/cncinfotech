import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import StatsSection from '../components/StatsSection'
import BriefIntroduction from '../components/BriefIntroduction'
import CourseCategories from '../components/CourseCategories'
import WhyChoose from '../components/WhyChoose'
import PopularCourses from '../components/PopularCourses'
import FeaturesSection from '../components/FeaturesSection'
import StudentSuccess from '../components/StudentSuccess'
import Testimonials from '../components/Testimonials'
import QuickLinksSection from '../components/QuickLinksSection'
import CTASection from '../components/CTASection'

const Home = () => {
  return (
    <>
      <Helmet>
        <title>CNC Infotech - Jaipur's Leading Computer Training Institute | 22+ Years</title>
        <meta name="description" content="CNC Infotech - Jaipur's most trusted IT training institute. Providing job-oriented computer education for 22+ years. Diploma, Certificate, Government & Programming courses." />
        <meta name="keywords" content="CNC Infotech, Computer Training Jaipur, IT Courses, DCA, RS-CIT, Web Development, Digital Marketing, Graphic Designing" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "CNC Infotech",
            "description": "Jaipur's Leading Computer Training Institute",
            "url": "https://cncinfotech.in",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "3/322 Near Sabji Mandi, Sector 3",
              "addressLocality": "Malviya Nagar",
              "addressRegion": "Rajasthan",
              "postalCode": "302017",
              "addressCountry": "IN"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-9649900725",
              "contactType": "Customer Service",
              "email": "cncdost@gmail.com"
            }
          })}
        </script>
      </Helmet>
      <Hero />
      <StatsSection />
      <BriefIntroduction />
      <CourseCategories />
      <WhyChoose />
      <PopularCourses />
      <FeaturesSection />
      <StudentSuccess />
      <Testimonials />
      <QuickLinksSection />
      <CTASection />
    </>
  )
}

export default Home