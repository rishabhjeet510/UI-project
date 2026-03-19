import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'


const App = () => {
  const users = [
    {
      img: 'https://www.orklafoods.com/wp-content/uploads/sites/3/2022/07/Orkla0155-aspect-ratio-9-16.jpg',
      intro: '“I’m a dedicated working professional who takes pride in delivering quality results. I enjoy what I do, continuously grow in my field, and find satisfaction in both the process and the outcomes of my work.”',
      tag: 'Satisfied',
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '“I’m a working professional from an underserved community, focused on improving my skills, contributing meaningfully, and progressing toward long-term stability.”',
      tag: 'Underserved',
    },
    {
      img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '“I’m a working professional who takes pride in delivering quality work while navigating financial limitations. Being underbanked has pushed me to be resourceful, disciplined, and focused on long-term growth.”',
      tag: 'Underbanked',
    }

  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
