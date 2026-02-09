import './home.css';
import Nav from './nav/Nav.jsx';
import Content from './content/Content.jsx';

const Home = () => {
  return (
    <div className='home'>
         <Nav/>
         <Content/>
    </div>
  ); 
};

export default Home;