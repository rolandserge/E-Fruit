import { useEffect, useState } from 'react'

export default function SoonCountDown({ targetDate } : { targetDate: string}) {

    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    
    useEffect(() => {
        const intervalId = setInterval(() => {
          const now = new Date().getTime(); // Temps actuel
          const distance = new Date(targetDate).getTime() - now; // Temps restant
    
          if (distance > 0) {
            // Calcul du temps restant
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
            setTimeLeft({ days, hours, minutes, seconds });
          } else {
            clearInterval(intervalId); // Arrêter le minuteur si le temps est écoulé
          }
        }, 1000);
    
        return () => clearInterval(intervalId); // Nettoyer l'intervalle
      }, [targetDate]);
    

    return (
        <div className="soon-hour">
            <div className="hour">
                <p>{timeLeft.days}</p>
                <span>Jours</span>
            </div>
            <div className="hour">
                <p>{timeLeft.hours}</p>
                <span>Heures</span>
            </div>
            <div className="hour">
                <p>{timeLeft.minutes}</p>
                <span>Minutes</span>
            </div>
            <div className="hour">
                <p>{timeLeft.seconds}</p>
                <span>Secondes</span>
            </div>
        </div>
    )
}
