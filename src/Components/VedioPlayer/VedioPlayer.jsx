import React, { useRef } from 'react'
import "./VedioPlayer.css"
import video from "../../assets/VID-20250831-WA0001.mp4"
import vedio from "../../assets/VID-20250509-WA0003.mp4"

const VedioPlayer = ({playstate, setplayState}) => {

    const player = useRef(null);

    const closeplayer = (e) => {
        if(e.target === player.current) {
            setplayState(false);
        }
    }

  return (
    <div className={`vedio-player ${playstate ? '':'hide'}`} ref={player} 
    onClick={closeplayer}>
        <video src={video} autoPlay muted controls></video>
    </div>
  )
}

export default VedioPlayer