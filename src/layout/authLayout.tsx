
export default function AuthLayout({ image, children } : { image: string, children: React.ReactNode}) {

    return (
        <div className="sign-auth">
            <div className="card-image">
                <img 
                    src={image} 
                    alt="Illustration d'illustration" 
                />
            </div>
            <div className="forms-sign">
                {children}
            </div>
        </div>
    )
}
