import React,{useState,useRef,useEffect} from 'react';
import NorthIcon from '@mui/icons-material/North';
export const ScrollButton=()=>{
    const [showBtn, setShowBtn] = useState(false);
    const btn=useRef(0);
    const handleScroll=()=>{
        const now=Date.now();
        if (window.scrollY > 300) {
            setShowBtn(true);
        } else {
            setShowBtn(false);
        }
        if(now-btn.current>1000){
            btn.current=now;
        }
    }
useEffect(()=>{
    window.addEventListener('scroll',handleScroll);
    return () => window.removeEventListener('scroll',handleScroll);
},[])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    return (
        <div>
            {
                showBtn&&(
                    <button onClick={scrollToTop} style={{position: 'fixed', bottom: '20px',left:'50%',transform:'translateX(-50%)',width: "55px",height:"55px",borderRadius:"50%",backgroundColor:"white",border:"none",boxShadow:"0 2px 5px rgba(6, 5, 5, 0.2)",cursor:"pointer"}}><NorthIcon/></button>
                )
            }
        </div>
    )
}