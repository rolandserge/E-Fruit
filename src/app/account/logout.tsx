import Button from "../../components/button";

export default function Logout() {

    return (
        <div className='logout-user'>
            <h2>Déconnexion</h2>
            <p>Etes-vous sûr de vouloir vous déconnecter ?</p>

            <div className="logout">
                <Button
                    title="Oui, Déconnexion"
                    color="vert"
                    type="button"
                />
            </div>
        </div>
    )
}
