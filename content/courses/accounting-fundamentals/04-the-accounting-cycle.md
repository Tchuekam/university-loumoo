---
title: The Accounting Cycle
summary: The repeating steps from source document to trial balance, the books of original entry, and the errors a balanced ledger can hide.
practice: 100
objectives:
  - Describe the steps of the accounting cycle in order.
  - Explain the purpose of special journals, subsidiary ledgers and control accounts.
  - Prepare a trial balance from ledger balances.
  - Identify the types of error a trial balance will not reveal and correct errors properly.
terms:
  - term: Accounting cycle
    definition: The sequence of steps, repeated each period, that turns transactions into financial statements.
  - term: Book of original entry
    definition: A journal where transactions are first recorded before being posted to the ledger.
  - term: Subsidiary ledger
    definition: A detailed ledger, such as one account per customer, that supports a single total in the main ledger.
  - term: Control account
    definition: The account in the main ledger that holds the total of a subsidiary ledger.
  - term: Trial balance
    definition: A list of all ledger account balances, showing that total debits equal total credits.
  - term: Error of principle
    definition: Recording an item in the wrong type of account, such as treating equipment as an expense.
  - term: Compensating errors
    definition: Separate errors whose effects on the totals cancel each other out.
  - term: Suspense account
    definition: A temporary account that holds an unexplained difference until its cause is found.
sources:
  - ifrs-framework
  - fannie-10q
quiz:
  - q: Which comes first in the accounting cycle?
    options:
      - Preparing the trial balance
      - Recording transactions in journals from source documents
      - Closing the accounts
      - Preparing the balance sheet
    answer: 1
    why: Everything else depends on transactions being identified and journalised from evidence.
  - q: A business records the purchase of a $3,000 computer as office expense. Which kind of error is this?
    options:
      - An error of principle
      - A compensating error
      - An error of omission
      - A transposition only
    answer: 0
    why: An asset has been treated as an expense, the wrong type of account.
  - q: An invoice of $870 is entered as $780 on both the debit and the credit side. What will the trial balance show?
    options:
      - A difference of $90
      - A difference of $870
      - No difference, because both sides are wrong by the same amount
      - A difference of $780
    answer: 2
    why: An error of original entry leaves debits equal to credits, so the trial balance cannot detect it.
  - q: Why keep a subsidiary ledger of customers?
    options:
      - To replace the general ledger
      - To know what each customer owes, with the total agreeing to one control account
      - Because the trial balance requires every customer to be listed
      - To avoid recording sales twice
    answer: 1
    why: Detail per customer supports collection, while the general ledger stays manageable.
  - q: What is the proper way to correct an entry posted to the wrong account?
    options:
      - Delete the original entry so no trace remains
      - Overwrite the amount with a new figure
      - Wait until the year end and ignore it
      - Record a new correcting entry that moves the amount, with an explanation
    answer: 3
    why: Corrections should be recorded, not erased, so the audit trail shows what happened.
  - q: Harbour Print's trial balance at 31 March totals $40,000 on each side. What does that prove?
    options:
      - Every transaction was recorded correctly
      - The business made a profit
      - Debits equal credits in the ledger, and nothing more
      - No money is missing
    answer: 2
    why: A balanced trial balance checks arithmetic consistency only.
---

Accounting is done in periods, and each period passes through the same steps. Learning them as a sequence helps in two ways: you know what to do next, and when a figure looks wrong you know where in the chain to look. This chapter follows the first half of the cycle, from the evidence of a transaction to a list of balances that is ready to be adjusted.

## The cycle

```diagram
type: cycle
title: The accounting cycle
caption: The steps repeat every period; adjusting and closing entries come in the next two chapters.
steps:
  - label: Analyse documents
  - label: Journalise
  - label: Post to ledger
  - label: Trial balance
  - label: Adjust
  - label: Prepare statements
  - label: Close the accounts
```

The first four steps are mostly mechanical once you understand debits and credits. The last three require judgement about which period income and expenses belong to.

## Deciding what to record

Not every important event is a transaction. Signing a contract to supply a school for a year, hiring a new manager or a competitor opening next door may change the future greatly, yet none of them changes assets, liabilities or equity on the day. Nothing is recorded until something is received, given or becomes owed. The test is the one from Chapter 2: has a resource come under the business's control, or has an obligation arisen or been settled, as a result of something that has already happened? Signed contracts that create large future commitments may still need to be disclosed in the notes to the accounts, so that readers are not surprised.

## Books of original entry

A small business can record everything in one general journal. A busy one splits it into several **books of original entry**, each for one kind of frequent transaction, so that each can be totalled and posted in one go.

| Journal | Records | Posted as |
|---|---|---|
| Sales journal | Sales on credit | Debit receivables, credit sales, in total |
| Purchases journal | Purchases on credit | Debit purchases or stock, credit payables |
| Cash book | All cash and bank receipts and payments | Debit or credit the bank account, with the other side by type |
| Petty cash book | Small cash payments from a float | Debit expense accounts, credit petty cash |
| General journal | Everything else, including corrections and adjustments | Line by line |

Modern software hides these behind screens called invoices, bills, payments and journals, but the structure is the same underneath.

## Subsidiary ledgers and control accounts

The general ledger needs one figure for amounts owed by customers. The business needs to know what each customer owes. The solution is a **subsidiary ledger**, one account per customer, whose balances add up to the balance of a single **control account** in the general ledger. The same is done for suppliers. Each month the total of the individual accounts is reconciled to the control account. If they disagree, something has been posted to one and not the other, and the search can be limited to those entries. Because different people can maintain the two records, the reconciliation is also a safeguard against fraud.

## A worked reconciliation

Suppose a print shop has three credit customers. During April it invoices Bright School $1,200, Rose Café $450 and Delta Gym $900, and receives $700 from Bright School and $900 from Delta Gym. No balances were outstanding at the start of the month. The subsidiary ledger shows:

| Customer | Invoiced | Paid | Balance at 30 April |
|---|---|---|---|
| Bright School | 1,200 | 700 | 500 |
| Rose Café | 450 | 0 | 450 |
| Delta Gym | 900 | 900 | 0 |
| Total | 2,550 | 1,600 | 950 |

The control account in the general ledger has received the totals from the sales journal and cash book: debits of $2,550 and credits of $1,600, a balance of $950. The two agree. Had the café's invoice been entered in the sales journal but never posted to the café's own account, the subsidiary total would be $500 against a control balance of $950, and the difference of $450 would point straight at the missing posting. Without the reconciliation, nobody would ever have chased the café for payment.

## Petty cash

Small payments for stamps, taxi fares or tea are often made in cash from a small fund kept under the **imprest system**. The fund is set at a fixed amount, say $200. Every payment from it is supported by a voucher and receipt. At the end of the week, the vouchers are totalled, say $140, the expenses are journalised and exactly $140 is drawn from the bank to restore the fund to $200. At any moment, cash in the box plus vouchers should equal $200. A difference shows at once that something is missing or unrecorded.

## The trial balance

After posting, the bookkeeper lists every account with its balance, debits in one column and credits in the other. This is the **trial balance**. Here is Harbour Print's at 31 March, before any adjustments.

| Account | Debit | Credit |
|---|---|---|
| Cash | 15,100 | |
| Trade receivables | 3,000 | |
| Supplies | 4,000 | |
| Prepaid rent | 3,600 | |
| Equipment | 12,000 | |
| Trade payables | | 1,000 |
| Unearned revenue | | 1,500 |
| Bank loan | | 10,000 |
| Share capital | | 20,000 |
| Dividends | 500 | |
| Service revenue | | 7,500 |
| Wages expense | 1,800 | |
| Total | 40,000 | 40,000 |

The totals agree, so every entry posted had equal debits and credits and each balance was calculated consistently. The list is also a useful first look for obvious oddities: a negative cash balance, an asset with a credit balance, or an expense that should be there and is not. Nothing is yet recorded for the rent of March, the supplies used or the interest on the loan.

## What the trial balance misses

Several kinds of mistake leave the totals equal.

| Error | What happened | Example |
|---|---|---|
| Omission | A transaction was never recorded | A supplier invoice stayed in a drawer |
| Commission | Right type, wrong account | A payment credited to the wrong customer |
| Principle | Wrong type of account | A computer recorded as an expense |
| Original entry | Wrong amount on both sides | $870 entered as $780 |
| Reversal | Debit and credit swapped | A sale recorded as a purchase return |
| Compensating | Two errors cancel | Two different balances each overstated by $100 |

Finding these needs other checks: matching to supplier statements, comparing with bank records, reviewing whether expenses look reasonable against last month and the budget, and counting physical assets.

## Reading a trial balance critically

Before adjusting anything, an experienced accountant reads down the list with questions. Does every balance sit on its normal side? A credit balance on a supplies account means more has been taken out than was ever put in, so something is wrong. Are the usual expenses all present, or is this month's telephone bill missing altogether? Are any amounts surprisingly large or round? Is there anything in an account that should be empty, such as a suspense account? Comparing each line with the previous month and the budget takes a few minutes and finds errors that the totals never will. For Harbour Print at 31 March, the obvious absences are rent, supplies used, depreciation and interest, which is exactly what the adjustments of the next chapter supply.

## Cut-off

A transaction must be recorded in the period in which it happened, not the period in which someone got round to entering it. Goods delivered on 31 March belong to March even if the invoice is written on 3 April; services received in March are March expenses even if the bill arrives in May. Checking that items near the period end fall on the right side of the line is called **cut-off** testing, and it is one of the first things an auditor examines, because moving a few large invoices across the line is the easiest way to make a period look better than it was.

A practical routine is to keep the books of a month open for a few working days after it ends, collect the invoices and statements that relate to it, and then close it so that nothing further can be posted without a recorded correction.

## Correcting errors

Errors are corrected by recording further entries, never by erasing. If a $600 insurance payment was debited to rent expense, the correction debits insurance expense and credits rent expense by $600, with a note saying why. The original entry, the mistake and the correction all remain visible. Accounting systems used by larger organisations refuse to delete posted entries for this reason. A ledger in which figures can silently change cannot be audited.

When a trial balance does not balance and the cause cannot yet be found, the difference may be placed temporarily in a **suspense account**, so that work can continue. It is not a solution. The account must be cleared, by finding and correcting the errors, before the statements are finalised.

Errors discovered after the accounts have been published are a different matter. Small ones are corrected in the current period. Material errors in earlier periods are corrected by restating the comparative figures and explaining the change, so that readers can see what was wrong and by how much.

## Automation and review

Many systems now import bank transactions automatically and apply rules that suggest an account for each, such as coding every payment to the electricity company as utilities. This saves hours, and it moves the risk from typing errors to unreviewed rules. A rule that once coded a supplier's payments to stationery will keep doing so after the supplier starts selling the business equipment. Someone should review the imported items, question anything unusual and reconcile the bank account to the statement every month. Automation makes entries quickly; it does not make them right.

## Spreadsheets and the chain of evidence

Much accounting work happens outside the ledger, in spreadsheets that calculate adjustments, allocations and valuations before a journal entry records the result. A spreadsheet is not protected by double entry. A formula that refers to the wrong cell produces a perfectly balanced entry for the wrong amount. Good practice includes checking totals against independent figures, separating inputs from formulas, having a second person review important calculations and keeping each version that supported an entry.

> [!CASE] Fannie Mae's spreadsheet formula
> In October 2003 Fannie Mae, a large American mortgage finance company, published its third-quarter results and then had to correct them about two weeks later. A faulty formula in a spreadsheet, used to calculate an adjustment required by a newly adopted accounting standard, had produced a figure that understated shareholders' equity by about $1.1 billion. Income was not affected. The company said it found the mistake during its standard review before filing its quarterly report.

The books could balance perfectly with the wrong figure in them, because the same wrong number was posted to both sides. Controls over calculations are as much part of accounting as debits and credits.

## Why the cycle matters

The cycle turns thousands of small events into a few reliable figures. Each step adds a check: documents support journals, journals support the ledger, subsidiary ledgers agree with control accounts, the trial balance confirms that entries balance, and the adjustments of the next chapter make sure the figures belong to the right period. Skipping steps saves minutes and can cost weeks of searching later.

## Exercises

1. Which of these is recorded as a transaction today: a customer orders goods for next month; goods are delivered on credit; an employee is promoted; a fire destroys stock; a loan is agreed but not yet received?
2. For each error in the table, suggest one check that would catch it.
3. Prepare a trial balance from these balances: Cash 2,400; Payables 900; Capital 5,000; Sales 3,100; Rent 800; Stock 1,500; Equipment 4,000; Wages 300.
4. A payment of $250 to a supplier was posted as a debit to Cash and a credit to Payables. Write the correcting entry.
5. Design a subsidiary ledger for a business with three customers and reconcile it to a control account after a month of sales and receipts.
6. Explain why a company might reconcile its payables ledger to statements sent by suppliers.

## Summary

Each period, transactions are identified from documents, journalised, posted and listed in a trial balance before adjustment. Special journals and subsidiary ledgers keep detail while the general ledger holds totals that must agree with them. A balanced trial balance does not show that records are correct: omissions, wrong accounts, wrong amounts and reversals all survive it. Errors are corrected by new entries that keep the history visible, and calculations outside the ledger need their own checks.
