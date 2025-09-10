import { useLocation } from "react-router-dom";

export default function BannerLayout({ children, title } : { children: React.ReactNode, title: string }) {

    const location = useLocation()

    return (
        <div className="banner-layout-container">
            <div className="banner-layout">
                <div className="overlay" />
                <div className="content">
                    <h2>{title}</h2>
                    <p>{location.pathname}</p>
                </div>
            </div>
            {children}
        </div>
    )
}
