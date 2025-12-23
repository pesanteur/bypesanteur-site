import Logo from '@/components/Logo'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Products from '@/components/Products'
import Subscribe from '@/components/Subscribe'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Products />
      <Subscribe />
      <Contact />
      <Footer />
    </main>
  )
}
