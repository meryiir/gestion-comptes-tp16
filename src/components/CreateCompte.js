import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { SAVE_COMPTE } from '../graphql/mutations';
import { GET_ALL_COMPTES } from '../graphql/queries';

const CreateCompte = () => {
    const [solde, setSolde] = useState('');
    const [type, setType] = useState('COURANT');
    const [message, setMessage] = useState('');

    const [saveCompte] = useMutation(SAVE_COMPTE, {
        refetchQueries: [{ query: GET_ALL_COMPTES }],
        onCompleted: () => {
            setMessage('Compte créé avec succès !');
            setSolde('');
            setTimeout(() => setMessage(''), 3000);
        },
        onError: (error) => {
            setMessage(`Erreur: ${error.message}`);
        }
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!solde || parseFloat(solde) <= 0) {
            setMessage('Veuillez entrer un solde valide');
            return;
        }

        try {
            await saveCompte({
                variables: {
                    compte: {
                        solde: parseFloat(solde),
                        type,
                    },
                },
            });
        } catch (error) {
            console.error('Erreur lors de la création du compte :', error);
        }
    };

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Créer un Nouveau Compte</h2>
            {message && (
                <div className={`mb-4 p-3 rounded ${
                    message.includes('Erreur')
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                }`}>
                    {message}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Solde initial (€)
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={solde}
                        onChange={(e) => setSolde(e.target.value)}
                        required
                        placeholder="Entrez le solde initial"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Type de compte
                    </label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="COURANT">Compte Courant</option>
                        <option value="EPARGNE">Compte Épargne</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
                >
                    Créer le compte
                </button>
            </form>
        </div>
    );
};

export default CreateCompte;