import AboutMe from "./components/about Me/about";
import Home from "./components/body/home/Home";
import Contact from "./components/contact/Contact";
import Experience from "./components/expericenc/experience";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Projects from "./components/projects/Projects";
import ScrollToTop from "./components/scrollTop/ScrollTop";
import Sidebar from "./components/sidebar/Sidebar";
import Certificates from "./components/certificates/Certificates";
import Skills from "./components/Skills/Skills";
import Blog from "./components/My BLog/blog";
import ChatBot from "./components/chatBot/ChatBot";

function App() {
  return (
    <div className="bg-paper text-ink overflow-hidden min-h-screen">
      <ChatBot />
      <ScrollToTop />
      <Header />
      <Sidebar />
      <main>
        <Home />
        <AboutMe />
        <Experience />
        <Certificates />
        <Skills />
        <Projects />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
