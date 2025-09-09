import pic1 from '../assets/Primavera.jpg'
import pic2 from '../assets/Verano.jpg'
import pic3 from '../assets/Otono.jpg'
import pic4 from '../assets/Invierno.jpg'
import { useState } from 'react'
import Rate2 from './rate'
import Average from './avg'
import Star from './star'


function Gallery() {

    //const pics = [pic1, pic2, pic3, pic4];

    const [pics, setPic] = useState([{ id: 1, src: pic1, rate: 0 }, { id: 2, src: pic2, rate: 0 }, { id: 3, src: pic3, rate: 0 }, { id: 4, src: pic4, rate: 0 }]);

    const [average, setAverage] = useState(0);

    const AvgRating = () =>{
        const Ratings = [...pics];
        const promedio = Ratings.reduce((total, rating)=>total+ rating.rate, 0)/Ratings.length;
        setAverage(promedio);
    }


    const sortPics = (index, rate) => {
        const SortedPics = [...pics];
        SortedPics[index].rate = rate;
        SortedPics.sort((a, b) => b.rate - a.rate)
        setPic(SortedPics);
    }

    return (
        <>
        <div>
            <div className="Gallery">
                {pics.map((pic, i) => (
                    <div className="card2" key={pic.id}>
                        <img src={pic.src} alt="pic" className="picture" />
                        <Rate2 updateValue={sortPics} index={i} />
                    </div>
                ))}
                
            </div>
           
             <Average RateVal={AvgRating}/>
             <p>El promedio es: {average}</p>
           </div>
        

        </>
    )
}

export default Gallery
