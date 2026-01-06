import React from "react";
import { useQuery } from '@apollo/client/react';
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
    const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);

    if (loading) return <p className="text-center py-4">Chargement des transactions...</p>;
    if (error) return <p className="text-center py-4 text-red-500">Erreur : {error.message}</p>;

    const formatDate = (timestamp) => {
        const date = new Date(parseInt(timestamp));
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    };

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Historique des Transactions</h2>
            {!data || !data.allTransactions || data.allTransactions.length === 0 ? (
                <p className="text-gray-500">Aucune transaction disponible</p>
            ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                    {data.allTransactions.map((transaction) => (
                        <div
                            key={transaction.id}
                            className="border rounded-lg p-4 hover:bg-gray-50 transition duration-200"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                        transaction.type === 'DEPOT'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                    }`}>
                      {transaction.type}
                    </span>
                                        <span className="text-lg font-bold">
                      {transaction.montant.toFixed(2)}€
                    </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Compte: {transaction.compte.type} (ID: {transaction.compte.id})
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {formatDate(transaction.date)}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-medium text-gray-700">
                                        Solde après: {transaction.compte.solde.toFixed(2)}€
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default TransactionList;