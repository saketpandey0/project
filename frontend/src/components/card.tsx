import Image from 'next/image';



export default function Card({ image }: { image: string }) {

    return (
        <div>
            <Image
                src={image}
                alt="card"
                width={300} 
                height={400}
                className="shadow-lg transition-shadow duration-300"
                loading="lazy"
            />
        </div>
    )
}