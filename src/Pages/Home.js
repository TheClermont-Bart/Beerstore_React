import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import Footer from "../Components/Footer"
import Header from "../Components/Header"
import Img1 from "../Assets/Bieres-a-lerable_www.jpg"
import Img2 from "../Assets/Burger-et-Soif_www.jpg"
import Img3 from "../Assets/Arbre-de-vie-a-lerable_www.jpg"
import Img4 from "../Assets/Tete-de-Noix_1www.jpg"
import Img5 from "../Assets/Porte-Bonheur_www.jpg"
import Img6 from "../Assets/Rosee-des-Dunes_www.jpg"


export default function Home(){
    const images = [Img1, Img2, Img3, Img4, Img5, Img6]
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                prevIndex === images.length - 1 ? 0 : prevIndex + 1
            )
        }, 3000) // Change d'image toutes les 3 secondes

        return () => clearInterval(interval) // Nettoyage au démontage
    }, [images.length])

    return (
        <>
            <Header/>
            <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
                {images.map((img, index) => (
                    <img 
                        key={index}
                        className="slide" 
                        src={img} 
                        alt={`Image ${index + 1}`}
                        style={{
                            display: index === currentIndex ? 'block' : 'none',
                            width: '100%',
                            height: '70vh',
                            objectFit: 'cover',
                            transition: 'opacity 0.5s ease-in-out'
                        }}
                    />
                ))}
            </div>
        <Footer/>
     </>
    )
}