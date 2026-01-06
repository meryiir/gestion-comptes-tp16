// Types de compte
export const TypeCompte = {
    COURANT: 'COURANT',
    EPARGNE: 'EPARGNE',
};

// Types de transaction
export const TypeTransaction = {
    DEPOT: 'DEPOT',
    RETRAIT: 'RETRAIT',
};

// Interface pour un compte
export class Compte {
    constructor(id, solde, dateCreation, type) {
        this.id = id;
        this.solde = solde;
        this.dateCreation = dateCreation;
        this.type = type;
    }
}

// Interface pour une transaction
export class Transaction {
    constructor(id, type, montant, date, compte) {
        this.id = id;
        this.type = type;
        this.montant = montant;
        this.date = date;
        this.compte = compte;
    }
}

// Interface pour les statistiques de solde
export class SoldeStats {
    constructor(count, sum, average) {
        this.count = count;
        this.sum = sum;
        this.average = average;
    }
}

// Interface pour les statistiques de transaction
export class TransactionStats {
    constructor(count, sumDepots, sumRetraits) {
        this.count = count;
        this.sumDepots = sumDepots;
        this.sumRetraits = sumRetraits;
    }
}