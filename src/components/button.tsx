import { Link } from 'react-router-dom'
import { MoveRight } from 'lucide-react'
import { ButtonModelProps } from '../types'

export default function Button(props: ButtonModelProps) {

    const { title, color, icon, width } = props;

    return (
        <div className='button-model'>
            { props.type === "button" && (
                <button 
                    className={`${color === "vert" ? "color-vert": "color-jaune"} ${color === "vert" && width && "color-vert-full"} ${color === "jaune" && width && "color-jaune-full"} button-simple`}
                    onClick={props.onClick}
                >
                    {title}
                    {icon && <MoveRight className='icon' />}
                </button>
            )}
            {props.type === "link" && (
                <Link 
                    className={`${color === "vert" && "color-vert"} ${color === "jaune" && "color-jaune"} ${color === "vert" && width && "color-vert-full"} ${color === "outline" && width && "lien-outline"} button-simple`}
                    to={props.to as string}
                >
                    {title}
                    {icon && <MoveRight className='icon' />}
                </Link>
            )}
        </div>
    )
}

// Algoritmiques
/*
    je choisi le type - Link   ------> {lien}
                      - Button ------> { onClick }
                 color
                 width
                 title
                 icon

*/
