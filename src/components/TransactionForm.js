import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from '../graphql/queries';
import { TypeTransaction } from '../graphql/types';

const TransactionForm = () => {
    const [montant, setMontant] = useState('');
    const [type, setType] = useState(TypeTransaction.DEPOT);
    const [compteId, setCompteId] = useState('');
    const [message, setMessage] = useState('');

    const { loading, error, data } = useQuery(GET_ALL_COMPTES);

    const [addTransaction] = useMutation(ADD_TRANSACTION, {
        refetchQueries: [
            { query: GET_ALL_COMPTES },
            { query: GET_ALL_TRANSACTIONS }
        ],
        onCompleted: () => {
            setMessage('Transaction ajoutée avec succès !');
            setMontant('');
            setCompteId('');
            setTimeout(() => setMessage(''), 3000);
        },
        onError: (error) => {
            setMessage(`Erreur: ${error.message}`);
        }
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!montant || parseFloat(montant) <= 0) {
            setMessage('Veuillez entrer un montant valide');
            return;
        }
        if (!compteId) {
            setMessage('Veuillez sélectionner un compte');
            return;
        }

        try {
            await addTransaction({
                variables: {
                    transaction: {
                        type,
                        montant: parseFloat(montant),
                        compteId,
                    },
                },
            });
        } catch (error) {
            console.error('Erreur lors de l\'ajout de la transaction :', error);
        }
    };

    if (loading) return <div className="bg-white rounded-lg shadow p-6">Chargement des comptes...</div>;
    if (error) return <div className="bg-white rounded-lg shadow p-6 text-red-500">Erreur: {error.message}</div>;

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Ajouter une Transaction</h2>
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
                        Type de transaction
                    </label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value={TypeTransaction.DEPOT}>Dépôt</option>
                        <option value={TypeTransaction.RETRAIT}>Retrait</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Montant (€)
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={montant}
                        onChange={(e) => setMontant(e.target.value)}
                        required
                        placeholder="Entrez le montant"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Compte
                    </label>
                    <select
                        value={compteId}
                        onChange={(e) => setCompteId(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Sélectionnez un compte</option>
                        {data.allComptes.map((compte) => (
                            <option key={compte.id} value={compte.id}>
                                {compte.type} - {compte.solde.toFixed(2)}€ (ID: {compte.id})
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200"
                >
                    Ajouter la transaction
                </button>
            </form>
        </div>
    );
};

export default TransactionForm;