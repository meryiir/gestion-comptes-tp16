import { ApolloProvider } from '@apollo/client/react';
import { client } from "./apollo/client";
import CompteList from "./components/CompteList";
import CreateCompte from "./components/CreateCompte";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

function App() {
  return (
      <ApolloProvider client={client}>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
          <div className="container mx-auto px-4 max-w-7xl">
            <header className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Gestion des Comptes et Transactions
              </h1>
              <p className="text-gray-600">
                Application de gestion bancaire avec GraphQL et Apollo Client
              </p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-8">
                <CreateCompte />
                <CompteList />
              </div>
              <div className="space-y-8">
                <TransactionForm />
                <TransactionList />
              </div>
            </div>

            <footer className="mt-12 text-center text-gray-500 text-sm">
              <p>TP React - Gestion des Comptes Bancaires</p>
              <p>Utilisation d'Apollo Client avec GraphQL et Tailwind CSS</p>
            </footer>
          </div>
        </div>
      </ApolloProvider>
  );
}

export default App;