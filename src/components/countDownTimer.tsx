import { useEffect, useState } from 'react'

export default function CountDownTimer({ targetDate } : { targetDate: string}) {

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
        <div className="hours">
            <div className="jours">
                <span>{timeLeft.days}</span>
                <p>Jours</p>
            </div>
            <span>:</span>
            <div className="jours">
                <span>{timeLeft.hours}</span>
                <p>Heures</p>
            </div>
            <span>:</span>
            <div className="jours">
                <span>{timeLeft.minutes}</span>
                <p>Minutes</p>
            </div>
            <span>:</span>
            <div className="jours">
                <span>{timeLeft.seconds}</span>
                <p>Secondes</p>
            </div>
        </div>
    )
}
