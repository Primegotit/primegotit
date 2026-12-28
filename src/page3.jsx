import './page3.css'
import { IoEnter } from 'react-icons/io5';
import React, { useRef, useEffect } from 'react';
import { FaArrowDown } from 'react-icons/fa';

function MyBox(Creation){

    return(
        <>
            

            <div id='web-box'>
                <div 
                    id='web-image-container' 
                    style={{
                        backgroundImage: Creation.site_image,
                    }}
                >
                        <div id='web-image-src-text'>

                        </div>

                    {(Creation.tech1 || Creation.tech2 || Creation.tech3 || Creation.tech4 || Creation.tech5 || Creation.tech6 || Creation.tech7) && (
                        <div id='web-image-tech-stack'>
                            <ul>
                                {Creation.tech1}
                                {Creation.tech2}
                                {Creation.tech3}
                                {Creation.tech4}
                                {Creation.tech5}
                                {Creation.tech6}
                                {Creation.tech7}
                            </ul>
                        </div>
                    )}

            
                </div>

                <div id='web-image-text'>
                    <div id='heading-con1'>
                        <h1 className={Creation.titleClassName}>{Creation.name}</h1>
                        <div id='heading-line'></div>
                            {Creation.image_src && <img loading="lazy" src={Creation.image_src} id='my-logo-small' alt="" />}

                    </div>
                    <br />

                    <h4>{Creation.slogan}</h4>
                    <p>
                        {Creation.description}
                    </p>
                    <div id='visit-container'>

                        <div id='logo-with-line-con'>
                        <h5>{Creation.date}</h5>

                        </div>

                        <div id='visit-button-container'> 
                            <a  href={Creation.site_url} target='_blank' id='visit-button'>Visit <IoEnter id='visit-button-image'></IoEnter> </a>
                        </div>

                    </div>
                    
                </div>

            </div>
        </>
    )
}

function VisitPortfolio({ onOpenWebsites }){
    const handleClick = (e) => {
        if (onOpenWebsites) {
            e.preventDefault();
            onOpenWebsites();
        }
    };

    return(
        <>
            <div id='view-portfolio-container'>
                <div id='all-web-logos'>

                    <img src="/blaunx-mark.png" alt="" />

                    <img src="/princesmartmobileslogo.png" alt="" />
                    <img src="/blaunx-mark.png" alt="" />

                    <img src="/POS system.png" alt="" />

                    <img src="/Transparent official hoodie.png" alt="" />
                    <img src="/logo7.png" alt="" />

                    <img src="/offiCIAL website1_logo.png" alt="" />



                </div>
                <p><b>View full web dev & programming portfolio</b></p>
                <a href="#/websites" style={{textDecoration:"none"}} onClick={handleClick}>View</a>
            </div>
        </>
    )
}

function Page3({ onOpenWebsites }){ 
  const videoRef = useRef(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play();
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
    };
  }, []);


    return (
        <>            
        <video ref={videoRef} muted loop id="bg-video" preload="metadata" >
            <source src="/backvideo.mp4" type="video/mp4"/>
        </video>
            <div id='page3'>
   
                <div id='page3-intro'>
                    <h3>Web Development & Programming</h3>

                </div>

                <div id='page3-instructions'>

                </div>



                <div id='all-page3-container'>
                    <div id='page3-line'></div>
       
                    <div id='all-web-box-container'>
                        <div id='page3-cards-grid'>
                            <MyBox 
                                site_image = "linear-gradient(180deg,rgba(0, 0, 0, 0),rgba(0, 0, 0, 0), black), url(kosticpic.png)"
                                name="Kostic" 
                                date="2025" 
                                slogan="Built for business, designed for ease." 
                                description="Kostic is a smart, simple POS system built to keep your business moving. 
                                From sales to stock, it gives you tools you need without the clutter. Fast checkouts, 
                                easy tracking and everything you need in one clean POS system."
                                tech1 = {<li>VS Code</li>}
                                tech2 = {<li>HTML</li>}
                                tech3 = {<li>PHP</li>}
                                tech4 = {<li>Javascript</li>}
                                tech5 = {<li>PHP</li>}
                                image_src = "/logo7.png"                        
                                site_url = "https://kostic.vercel.app/"
                            />
                            <MyBox 
                                site_image = "linear-gradient(180deg,rgba(0, 0, 0, 0),rgba(0, 0, 0, 0), black), url(/princesmartmobiles.png)"
                                name="Prince Tinashe Smartmobiles"
                                titleClassName="smartmobiles-title"
                                image_src="/princesmartmobileslogo.png"
                                date="2026" 
                                slogan="Built for repairs, designed for speed."
                                description="Prince Tinashe Smartmobiles is a phone repair shop run by two brothers at Cherutombo shops in Marondera, Zimbabwe. From LCD screen replacements to diagnostics, batteries, charging ports, protectors, and software fixes, it gives you upfront quotes and same-day turnarounds without the clutter."
                                site_url="https://princesmartmobiles.vercel.app/"
                            />
                        </div>

                        <br />
                        <VisitPortfolio onOpenWebsites={onOpenWebsites}/>
                        
                        <br />
                    </div>
   
                    
                </div>



            </div>
        </>
    )
}

export default Page3;