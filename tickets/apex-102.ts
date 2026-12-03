// [APEX-102] Double-Entry Ledger Balance Consistency Check
// Acceptance Criteria:
// - Throws InvalidLedgerEntryError if sum(amounts) !== 0.
// - All balance updates happen in one isolated transaction.

export interface LedgerEntry {
  accountId: string;
  amount: number; // positive for credit, negative for debit
  currency: 'INR' | 'USD';
}

export async function recordLedgerTransaction(entries: LedgerEntry[]): Promise<boolean> {
  // TODO: Validate that the transaction strictly balances to 0
  const net = entries.reduce((acc, curr) => acc + curr.amount, 0);
  if (Math.abs(net) > 0.0001) {
    throw new Error('Ledger transaction is out of balance');
  }
  return true;
}
