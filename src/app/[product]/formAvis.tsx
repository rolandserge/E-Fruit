import { useState } from 'react';
import { Rating } from '@mantine/core';
import Button from '../../components/button';

export default function FormsAvis() {

    const [value, setValue] = useState(0);

    return (
        <form action="">
            <div className="flex-card">
                <div>
                    <label htmlFor="name">Nom *</label>
                    <input 
                        type="text"
                        placeholder="Ex: John"
                        required
                        id="name"
                    />
                </div>
                <div>
                    <label htmlFor="email">Email *</label>
                    <input 
                        type="email"
                        placeholder="Ex: example@gmail.com"
                        required
                        id="email"
                    />
                </div>
            </div>
            <div className="card">
                <label htmlFor="">Votre note *</label>
                <Rating value={value} aria-required onChange={setValue} />
            </div>
            <div className="card">
                <label htmlFor="title-review">Ajouter le titre de l'avis *</label>
                <input 
                    type="text"
                    placeholder='Entrer le titre ici'
                    required
                    id='title-review'
                />
            </div>
            <div className="card">
                <label htmlFor="detailed">Ajouter un avis détaillé *</label>
                <textarea name="" id="detailed" required placeholder='Entrer le detail ici'>

                </textarea>
            </div>
            <div className="action-button">
                <Button
                    title='Soumettre votre avis'
                    color='vert'
                    type='button'
                    onClick={() => {}}
                />
            </div>
        </form>
    );
}
