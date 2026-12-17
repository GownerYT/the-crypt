import './Landing.css'
import { useEffect, useState } from 'react'
import { playMusic, toggleMusic } from '../scripts/music'
//import Skull from "../assets/skull.png"
import Skull from "../assets/skull-orange.png"

function Landing() {

    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(()=>{
        playMusic();
        setIsPlaying(true);
    }, []);

    const handleSkullClick = () => {
        toggleMusic();
        setIsPlaying(!isPlaying);
    }

  return (
    <>
        <div id='landing'>
            <img
                src={Skull}
                id="skull-button"
                onClick={handleSkullClick}
                alt="Music control"
            />
        </div>
    </>
  )
}

export default Landing