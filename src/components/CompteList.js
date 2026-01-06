import React from "react";
import { useQuery } from '@apollo/client/react';
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
    const { loading, error, data } = useQuery(GET_ALL_COMPTES);

    if (loading) return <p className="text-center py-4">Chargement...</p>;
    if (error) return <p className="text-center py-4 text-red-500">Erreur : {error.message}</p>;

    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Liste des Comptes</h2>
            {data.allComptes.length === 0 ? (
                <p className="text-gray-500">Aucun compte disponible</p>
            ) : (
                <div className="space-y-4">
                    {data.allComptes.map((compte) => (
                        <div
                            key={compte.id}
                            className="border rounded-lg p-4 hover:bg-gray-50 transition duration-200"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-semibold text-gray-700">ID: {compte.id}</p>
                                    <p className="text-lg font-bold text-blue-600">
                                        Solde: {compte.solde.toFixed(2)}€
                                    </p>
                                    <p className="text-gray-600">
                                        Date de création: {new Date(parseInt(compte.dateCreation)).toLocaleDateString()}
                                    </p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    compte.type === 'COURANT'
                                        ? 'bg-blue-100 text-blue-800'
                                        : 'bg-green-100 text-green-800'
                                }`}>
                  {compte.type}
                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CompteList;