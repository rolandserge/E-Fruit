import Button from "../components/button";

export default function ErrorPage() {

    return (
        <div className="error-page">
            <h2>404</h2>
            <p className="sous">Oops! <span>Page non trouvée</span></p>
            <span>La page que vous recherchez est introuvable. Faites une pause avant de réessayer.</span>
            <div className="button-action">
                <Button
                    title="Aller a la page d'accueil"
                    color="vert"
                    type="link"
                    to="/accueil"
                />
            </div>
        </div>
    )
}
