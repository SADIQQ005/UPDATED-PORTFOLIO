import CheckoutIframeTest from './sections/CheckoutIframeTest'
import Header from './sections/Header';
import FeaturedProjects from './sections/FeaturedProjects';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Footer from './sections/Footer';

function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/sdk-test') {
    return <CheckoutIframeTest />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 sm:px-10">
        <Header />
        <main className="flex flex-1 flex-col gap-24 pt-16 pb-24">
          <FeaturedProjects />
          <Experience />
          <Skills />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;