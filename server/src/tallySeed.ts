export const TALLY_POSITION = {
  position_name: 'Tally',
  department_type: 'Non-IT',
  status: 'ACTIVE',
  pass_mark: 15
};

type RawRow = [string, string, string, string, string, 'A' | 'B' | 'C' | 'D'];

// ============================================================================
// SET 1 (30 Questions: 10 Aptitude + 10 Verbal/Grammar + 10 Tally Professional)
// ============================================================================
const SET_1_APTITUDE: RawRow[] = [
  [
    "A supplier issues a sales invoice in Tally with a list price of ₹50,000 and allows a trade discount of 10%. What is the taxable invoice value before GST?",
    "₹45,000", "₹40,000", "₹48,500", "₹55,000", "A"
  ],
  [
    "An intra-state taxable sale of ₹20,000 attracts 18% GST (split equally between CGST and SGST). What amount is posted to the CGST Output ledger?",
    "₹3,600", "₹1,800", "₹2,000", "₹900", "B"
  ],
  [
    "In a company's Balance Sheet in Tally, Total Assets are ₹4,80,000 and External Liabilities are ₹1,95,000. What is the Owner's Capital?",
    "₹6,75,000", "₹2,95,000", "₹2,85,000", "₹1,85,000", "C"
  ],
  [
    "Opening Stock is ₹40,000, Net Purchases are ₹1,80,000, Direct Expenses are ₹15,000, and Closing Stock is ₹35,000. What is the Cost of Goods Sold?",
    "₹1,70,000", "₹2,35,000", "₹2,15,000", "₹2,00,000", "D"
  ],
  [
    "Office machinery costing ₹1,20,000 has an estimated residual value of ₹20,000 and a useful life of 5 years. Under the Straight-Line Method, what annual depreciation journal entry should be recorded?",
    "₹20,000", "₹24,000", "₹28,000", "₹16,000", "A"
  ],
  [
    "Tally's Bank ledger shows a debit balance of ₹65,000. Cheques issued for ₹12,000 have not yet been presented, and cheques deposited for ₹8,000 have not yet cleared. What is the balance as per the Bank Statement?",
    "₹61,000", "₹69,000", "₹77,000", "₹57,000", "B"
  ],
  [
    "A GST-inclusive tax invoice shows a total bill value of ₹59,000 including 18% GST. What is the base taxable value of the goods?",
    "₹48,380", "₹51,200", "₹50,000", "₹49,000", "C"
  ],
  [
    "Sundry Debtors stand at ₹2,50,000 before writing off ₹10,000 as bad debts. If a 5% provision for doubtful debts is created on the remaining debtors, what is the provision amount?",
    "₹12,500", "₹11,500", "₹10,000", "₹12,000", "D"
  ],
  [
    "A trading business records Net Sales of ₹3,00,000 and earns a Gross Profit of 25% on Sales. What is the Cost of Goods Sold?",
    "₹2,25,000", "₹2,40,000", "₹2,50,000", "₹2,10,000", "A"
  ],
  [
    "An accounts executive posts 135 vouchers in Tally in 45 minutes. At the same rate, how many vouchers can be posted in 2 hours?",
    "270", "315", "360", "405", "C"
  ]
];

const SET_1_VERBAL: RawRow[] = [
  [
    "Select the grammatically correct sentence for an audit confirmation email:",
    "All sales invoices for March has been reconciled with the Day Book.",
    "All sales invoices for March have been reconciled with the Day Book.",
    "All sales invoices for March is reconciling with the Day Book.",
    "All sales invoices for March was reconciled with the Day Book.",
    "B"
  ],
  [
    "Choose the appropriate preposition: 'The payment received from the customer was adjusted _____ the oldest outstanding invoice.'",
    "over", "into", "against", "beside", "C"
  ],
  [
    "Identify the correct passive voice for: 'The senior accountant backed up the Tally company data before year-end closing.'",
    "The Tally company data was backed up by the senior accountant before year-end closing.",
    "The Tally company data is backed up by the senior accountant before year-end closing.",
    "The Tally company data were backed up by the senior accountant before year-end closing.",
    "The Tally company data has backed up by the senior accountant before year-end closing.",
    "A"
  ],
  [
    "Fill in the blank with the most appropriate professional word: 'Please find _____ the signed Profit and Loss statement for Q4.'",
    "attaching", "attached", "attachment", "attaches", "B"
  ],
  [
    "Choose the sentence with no grammatical error:",
    "Neither the purchase ledger nor the supplier ledgers show any discrepancy.",
    "Neither the purchase ledger nor the supplier ledgers shows any discrepancy.",
    "Neither the purchase ledger or the supplier ledgers show any discrepancy.",
    "Neither the purchase ledger nor the supplier ledger show any discrepancy.",
    "A"
  ],
  [
    "In formal accounting correspondence, what does 'remittance advice' refer to?",
    "A warning issued to an employee for late attendance",
    "A quotation sent before receiving a purchase order",
    "A request for a bank loan extension",
    "A notice sent by a customer confirming that a payment has been dispatched",
    "D"
  ],
  [
    "Complete the sentence correctly: 'Before altering the financial year settings, ensure that every pending voucher _____ verified.'",
    "are", "has been", "have been", "were", "B"
  ],
  [
    "Identify the segment with a grammatical error: 'The accounts team / have submitted / the revised Balance Sheet / to the auditor.'",
    "have submitted", "The accounts team", "the revised Balance Sheet", "to the auditor", "A"
  ],
  [
    "Select the best word to complete the email: 'We kindly request you to _____ the overdue balance of ₹42,500 at the earliest.'",
    "dissolve", "repeal", "settle", "postpone", "C"
  ],
  [
    "Choose the correct conjunction: 'The Credit Note could not be issued _____ the returned goods had not yet been inspected by the storekeeper.'",
    "although", "because", "unless", "despite", "B"
  ]
];

const SET_1_PROFESSIONAL: RawRow[] = [
  ["Which statement shows the financial position of a business?", "Cash book", "Balance Sheet", "Sales Register", "Day Book", "B"],
  ["The basic accounting equation is:", "Assets = Income + Expenses", "Capital = Assets + Sales", "Assets = Capital + Liabilities", "Liabilities = Sales - Purchases", "C"],
  ["What is a company in Tally?", "A set of business data maintained separately", "A printer setting", "A single ledger entry", "A stock item only", "A"],
  ["What should you do before altering important company settings?", "Delete all vouchers", "Take a backup", "Switch off the monitor", "Clear all ledgers", "B"],
  ["A customer who owes money is generally classified under:", "Sundry Debtors", "Sundry Creditors", "Direct Expenses", "Fixed Assets", "A"],
  ["A supplier to whom money is payable is generally classified under:", "Capital Account", "Sundry Creditors", "Bank Accounts", "Indirect Income", "B"],
  ["Which voucher records cash deposited into bank or withdrawn from bank?", "Sales", "Journal", "Contra", "Credit Note", "C"],
  ["Which voucher is commonly used for non-cash adjustment entries?", "Receipt", "Journal", "Sales", "Contra", "B"],
  ["Which voucher is generally used when goods are returned to a supplier?", "Receipt", "Credit Note", "Debit Note", "Sales", "C"],
  ["When goods are sold on credit, which account is generally debited?", "Sales", "Customer ledger", "Cash", "Purchase", "B"]
];

// ============================================================================
// SET 2 (30 Questions: 10 Aptitude + 10 Verbal/Grammar + 10 Tally Professional)
// ============================================================================
const SET_2_APTITUDE: RawRow[] = [
  [
    "Under FIFO valuation, a store receives 100 units @ ₹50 each followed by 80 units @ ₹60 each. If 130 units are sold, what is the value of the 50 units in Closing Stock?",
    "₹3,000", "₹2,500", "₹2,750", "₹2,800", "A"
  ],
  [
    "A company's Output IGST liability for the month is ₹84,000. Eligible Input Tax Credit available is ₹30,000 (IGST), ₹18,000 (CGST), and ₹18,000 (SGST). How much net GST must be paid in cash?",
    "₹36,000", "₹18,000", "₹54,000", "₹24,000", "B"
  ],
  [
    "A business receives a consultancy invoice of ₹80,000 (excluding tax) subject to 10% TDS. What net amount is payable to the consultant?",
    "₹88,000", "₹70,000", "₹72,000", "₹78,000", "C"
  ],
  [
    "A wholesale supplier quotes a list price of ₹80,000 with successive trade discounts of 10% and 5%. What is the net purchase price?",
    "₹68,000", "₹72,000", "₹69,200", "₹68,400", "D"
  ],
  [
    "Office computers purchased for ₹60,000 are depreciated at 20% per annum under the Written-Down-Value (WDV) method. What is their book value after 2 years?",
    "₹38,400", "₹36,000", "₹40,000", "₹48,000", "A"
  ],
  [
    "A company has Current Assets of ₹3,60,000 and maintains a Current Ratio of 2.4 : 1. What are its Current Liabilities?",
    "₹1,80,000", "₹1,50,000", "₹1,20,000", "₹2,00,000", "B"
  ],
  [
    "The bank statement shows a favourable balance of ₹42,500. Bank charges of ₹500 and a direct customer deposit of ₹4,000 have not yet been entered in Tally. What was the Bank ledger balance in Tally before reconciliation?",
    "₹46,000", "₹38,000", "₹39,000", "₹47,000", "C"
  ],
  [
    "A trader purchases 250 stock items at ₹120 per unit, incurs taxable freight of ₹2,000 on the invoice, and pays 12% IGST. What is the total invoice value?",
    "₹33,600", "₹35,600", "₹34,840", "₹35,840", "D"
  ],
  [
    "In a Trial Balance, total debits exceed total credits by ₹4,500 because a credit entry was mistakenly posted to the debit side of a ledger. What was the exact amount of that single misposted entry?",
    "₹2,250", "₹4,500", "₹9,000", "₹1,500", "A"
  ],
  [
    "Annual office rent of ₹1,44,000 is paid on 1st July for 12 months. When closing the books on 31st March, what amount should be recorded as Prepaid Rent?",
    "₹48,000", "₹24,000", "₹36,000", "₹12,000", "C"
  ]
];

const SET_2_VERBAL: RawRow[] = [
  [
    "Choose the grammatically correct sentence for a GST compliance update:",
    "Each of the tax invoices have been verified against GSTR-1.",
    "Each of the tax invoices has been verified against GSTR-1.",
    "Each of the tax invoices were verified against GSTR-1.",
    "Each of the tax invoices are verifying against GSTR-1.",
    "B"
  ],
  [
    "Select the correct preposition: 'The discrepancy _____ the Cash Book and the Bank Statement was caused by two unpresented cheques.'",
    "among", "within", "between", "through", "C"
  ],
  [
    "Choose the word closest in meaning to 'reconcile' in accounting communication:",
    "Harmonize and match two sets of financial records",
    "Cancel all pending purchase orders permanently",
    "Estimate next year's advertising budget",
    "Transfer inventory between two godowns",
    "A"
  ],
  [
    "Complete the professional email correctly: 'Had the supplier provided a valid GSTIN earlier, we _____ claimed the Input Tax Credit in last month's return.'",
    "will have", "could have", "can have", "shall have", "B"
  ],
  [
    "Identify the correctly punctuated professional sentence:",
    "Please review the Stock Summary; however, do not alter the opening balances without approval.",
    "Please review the Stock Summary, however do not alter the opening balances without approval.",
    "Please review the Stock Summary however; do not alter the opening balances without approval.",
    "Please review, the Stock Summary, however, do not alter the opening balances without approval.",
    "A"
  ],
  [
    "Select the appropriate phrase to complete the audit note: 'The closing inventory figures are _____ physical verification conducted on 31st March.'",
    "in conflict for", "on behalf at", "by means to", "in accordance with", "D"
  ],
  [
    "Choose the correct verb form: 'A detailed summary of outstanding receivables and payables _____ sent to the Finance Manager every Monday.'",
    "are", "is", "were", "have been", "B"
  ],
  [
    "Which sentence uses the most professional tone for requesting a missing tax invoice from a vendor?",
    "Kindly share a copy of Tax Invoice #408 so we may complete our monthly GST reconciliation.",
    "Send Invoice #408 right now because you forgot it again.",
    "Why haven't you given Invoice #408 for our GST filing yet?",
    "We won't talk to you until Invoice #408 shows up today.",
    "A"
  ],
  [
    "Fill in the blank: 'The internal auditor noticed that bank charges had been _____ omitted from the March vouchers.'",
    "inadvertent", "inadvertence", "inadvertently", "inadvertentlyly", "C"
  ],
  [
    "Convert to indirect speech: The Finance Head said, 'We must finalize the Trial Balance by Friday.'",
    "The Finance Head said that they may finalize the Trial Balance by Friday.",
    "The Finance Head said that they had to finalize the Trial Balance by Friday.",
    "The Finance Head told that we are finalizing the Trial Balance by Friday.",
    "The Finance Head said that they have finalized the Trial Balance by Friday.",
    "B"
  ]
];

const SET_2_PROFESSIONAL: RawRow[] = [
  ["A stock item in Tally represents:", "A customer account", "An individual inventory item", "A tax ledger", "A bank account", "B"],
  ["A stock journal is commonly used for:", "Stock transfer or manufacturing-related stock movement", "Recording salary only", "Recording bank interest only", "Creating a customer", "A"],
  ["IGST is generally applicable to:", "Intra-state supplies", "Inter-state supplies", "Cash withdrawals", "Employee reimbursements", "B"],
  ["A GSTIN in India contains how many characters?", "10", "12", "15", "18", "C"],
  ["Input Tax Credit generally refers to:", "Credit of eligible tax paid on business inputs", "A discount from a supplier", "A cash withdrawal", "A salary deduction", "A"],
  ["For an intra-state taxable sale, the tax is generally split into:", "CGST and SGST", "IGST and customs duty", "TDS and income tax", "VAT and service tax", "A"],
  ["For an inter-state taxable sale, the applicable GST component is generally:", "SGST only", "CGST only", "IGST", "No GST in every case", "C"],
  ["Bank reconciliation compares:", "Cash book/bank book with bank statement", "Sales with stock photographs", "Salary with attendance only", "Assets with product codes", "A"],
  ["A bank overdraft is generally:", "A bank borrowing/negative bank balance", "Cash in hand", "A sales discount", "Closing stock", "A"],
  ["The Trial Balance lists:", "Ledger balances", "Only sales invoices", "Only stock quantities", "Only employee names", "A"]
];

// ============================================================================
// SET 3 (30 Questions: 10 Aptitude + 10 Verbal/Grammar + 10 Tally Professional)
// ============================================================================
const SET_3_APTITUDE: RawRow[] = [
  [
    "The Marketing Cost Centre was allocated a quarterly budget of ₹2,50,000, while actual expenses recorded in Tally reached ₹2,85,000. What is the adverse budget variance percentage?",
    "14%", "12.28%", "15%", "17.5%", "A"
  ],
  [
    "An employee earns Basic Salary of ₹25,000, HRA of ₹10,000, and Conveyance of ₹3,000. Deductions are Provident Fund at 12% of Basic Salary and Professional Tax of ₹200. What is the Net Salary payable?",
    "₹35,000", "₹34,800", "₹33,440", "₹34,200", "B"
  ],
  [
    "In a 30-day payroll month, an employee with a gross monthly salary of ₹36,000 takes 4 days of unpaid Loss-of-Pay (LOP) leave. What is the attendance-based gross salary?",
    "₹32,400", "₹30,000", "₹31,200", "₹31,800", "C"
  ],
  [
    "A Purchase Order is raised in Tally for 500 units. Two Goods Receipt Notes have been recorded for 180 units and 215 units respectively. How many units remain pending in the Purchase Order Outstanding report?",
    "115 units", "95 units", "125 units", "105 units", "D"
  ],
  [
    "Goods costing ₹40,000 are sold at a profit markup of 20% on cost, plus 18% IGST. What is the total sales invoice amount?",
    "₹56,640", "₹54,400", "₹57,200", "₹48,000", "A"
  ],
  [
    "A firm reports Total Revenue of ₹8,00,000, Cost of Goods Sold of ₹4,80,000, Operating Expenses of ₹1,40,000, and Depreciation of ₹60,000. What is the Net Profit Margin on Revenue?",
    "12.5%", "15%", "17.5%", "22.5%", "B"
  ],
  [
    "A supplier invoice of ₹1,00,000 offers a 2% cash discount for settlement within 10 days. The buyer pays 60% of the invoice within 8 days and the remaining 40% after 30 days. What total cash is paid?",
    "₹98,000", "₹99,200", "₹98,800", "₹97,600", "C"
  ],
  [
    "Monthly factory electricity of ₹45,000 is allocated across Production, Administration, and Sales cost centres in the ratio 5 : 2 : 2. How much expense is allocated to Production?",
    "₹20,000", "₹22,500", "₹15,000", "₹25,000", "D"
  ],
  [
    "A customer purchased 40 items at ₹750 each plus 12% GST, and later returned 6 defective items. What is the total value of the Credit Note including GST?",
    "₹5,040", "₹4,500", "₹5,400", "₹4,860", "A"
  ],
  [
    "Opening Capital is ₹5,00,000, Additional Capital introduced is ₹1,00,000, Owner's Drawings are ₹70,000, and Closing Capital is ₹6,10,000. What profit was earned during the year?",
    "₹40,000", "₹1,10,000", "₹80,000", "₹90,000", "C"
  ]
];

const SET_3_VERBAL: RawRow[] = [
  [
    "Select the grammatically correct sentence for a budget variance report:",
    "The actual expenditure of the logistics unit have exceeded the quarterly budget.",
    "The actual expenditure of the logistics unit has exceeded the quarterly budget.",
    "The actual expenditure of the logistics unit are exceeding the quarterly budget.",
    "The actual expenditure of the logistics unit were exceeded the quarterly budget.",
    "B"
  ],
  [
    "Choose the best word to fill in the blank: 'Access permissions in Tally must be restricted _____ unauthorized users cannot alter finalized vouchers.'",
    "despite", "unless", "so that", "whereas", "C"
  ],
  [
    "Identify the sentence written in clear, formal business English:",
    "Salary slips for November have been generated after verifying employee attendance records.",
    "November salary slips got done somehow after looking at attendance.",
    "Me and the payroll clerk generated November salary slips yesterday.",
    "Salary slips for November is generate after checking attendance.",
    "A"
  ],
  [
    "Choose the correct preposition: 'Depreciation on office equipment is charged _____ 15% per annum.'",
    "by", "at", "with", "into", "B"
  ],
  [
    "What does 'accrued expense' mean in financial reporting?",
    "An expense incurred during the accounting period but not yet paid",
    "An expense paid two years in advance",
    "A personal withdrawal made by the proprietor",
    "A refund received from a supplier for damaged goods",
    "A"
  ],
  [
    "Select the correct passive form: 'The store manager issued a Receipt Note upon inspecting the shipment.'",
    "A Receipt Note is issued by the store manager upon inspecting the shipment.",
    "A Receipt Note has been issuing by the store manager upon inspecting the shipment.",
    "A Receipt Note were issued by the store manager upon inspecting the shipment.",
    "A Receipt Note was issued by the store manager upon inspecting the shipment.",
    "D"
  ],
  [
    "Choose the correct verb agreement: 'Not only the Trial Balance but also the Cost Centre schedules _____ ready for audit review.'",
    "is", "are", "was", "has been", "B"
  ],
  [
    "Fill in the blank with the correct word: 'Before migrating legacy records into Tally, take a full backup to prevent accidental data _____.'",
    "corruption", "corrupt", "corrupting", "corruptive", "A"
  ],
  [
    "Identify the error in the sentence: 'Every payroll voucher / must be reviewed / careful before / salary disbursement.'",
    "Every payroll voucher", "must be reviewed", "careful before", "salary disbursement", "C"
  ],
  [
    "Select the most appropriate closing line for an email submitting year-end adjustment schedules to an auditor:",
    "Fix anything yourself if you don't like the numbers.",
    "Please let us know if you require any supporting vouchers or further clarification.",
    "Don't reply to this mail because the books are closed.",
    "We hope you won't check the depreciation entries too closely.",
    "B"
  ]
];

const SET_3_PROFESSIONAL: RawRow[] = [
  ["A cost centre is used to:", "Track income or expenses by department or unit", "Create a stock unit", "Change a GSTIN", "Print a cheque", "A"],
  ["Actual expense is greater than budgeted expense. This indicates:", "An adverse expense variance", "A stock transfer", "A bank reconciliation", "A sales invoice", "A"],
  ["A credit note is commonly used to record:", "Sales return or allowance to customer", "Purchase of furniture", "Bank deposit", "Owner's drawings", "A"],
  ["Accrued income means:", "Income earned but not yet received", "Cash paid in advance", "Goods returned to supplier", "A bank loan repaid", "A"],
  ["Bad debts are amounts:", "Not expected to be recovered from debtors", "Payable to suppliers", "Invested as capital", "Received as bank interest", "A"],
  ["A receipt note is used to record:", "Receipt of goods from supplier", "Cash received from customer", "Salary paid", "Bank charges", "A"],
  ["A purchase order by itself usually records:", "An order commitment, not necessarily a completed purchase", "A completed cash payment", "A bank reconciliation", "A salary transfer", "A"],
  ["A pay head represents:", "An earning or deduction component", "A stock group", "A customer group", "A voucher number", "A"],
  ["Net salary is generally:", "Earnings minus deductions", "Sales minus purchases", "Assets minus liabilities", "Opening stock plus closing stock", "A"],
  ["An audit trail helps:", "Track changes and transaction history", "Increase internet speed", "Create stock units", "Calculate employee age", "A"]
];

// ============================================================================
// SET 4 (30 Questions: 10 Aptitude + 10 Verbal/Grammar + 10 Tally Professional)
// ============================================================================
const SET_4_APTITUDE: RawRow[] = [
  [
    "Tally's Stock Summary shows 420 units valued at ₹250 per unit, whereas physical stock verification counts 404 units. What is the monetary value of the stock shortage?",
    "₹4,000", "₹3,500", "₹4,500", "₹4,250", "A"
  ],
  [
    "A manufacturing unit consumes 35 kg of raw material per day, supplier lead time is 8 days, and minimum safety stock is 70 kg. What should be set as the Reorder Level?",
    "280 kg", "350 kg", "315 kg", "420 kg", "B"
  ],
  [
    "In a Manufacturing Journal, producing 100 finished units consumes 200 kg of raw material @ ₹80/kg, packing material worth ₹2,500, and direct wages of ₹4,500. What is the production cost per unit?",
    "₹205", "₹215", "₹230", "₹250", "C"
  ],
  [
    "A contractor submits a taxable bill of ₹2,50,000 plus 18% GST (total ₹2,95,000). If TDS at 2% is deducted on the taxable value excluding GST, what net payment is remitted to the contractor?",
    "₹2,89,100", "₹2,45,000", "₹2,92,000", "₹2,90,000", "D"
  ],
  [
    "A godown holds 60 units purchased at ₹100 each and 40 units purchased at ₹125 each. What is the Weighted Average cost per unit?",
    "₹110", "₹112.50", "₹115", "₹108", "A"
  ],
  [
    "Ravi Traders' debtor ledger has an opening debit balance of ₹32,000. During the month, credit sales were ₹58,000, sales returns were ₹4,000, and receipts were ₹51,000. What is the closing ledger balance?",
    "₹39,000 Debit", "₹35,000 Debit", "₹31,000 Debit", "₹35,000 Credit", "B"
  ],
  [
    "A company has Cash-in-Hand of ₹95,000 and a Bank Overdraft (credit balance) of ₹40,000. If ₹60,000 cash is deposited into the bank via a Contra voucher, what is the new Bank ledger balance?",
    "₹1,00,000 Overdraft", "₹35,000 Debit", "₹20,000 Debit", "₹20,000 Credit", "C"
  ],
  [
    "Goods are purchased for a GST-inclusive total of ₹44,800 where the applicable GST rate is 12%. How much total Input GST is included in the bill?",
    "₹5,376", "₹4,480", "₹4,200", "₹4,800", "D"
  ],
  [
    "Average inventory is ₹1,50,000 and the Inventory Turnover Ratio is 6 times. If goods are sold at a Gross Profit of 20% on Cost, what are Total Sales?",
    "₹10,80,000", "₹9,00,000", "₹11,25,000", "₹9,60,000", "A"
  ],
  [
    "Two accounts associates are reconciling 480 bank transactions together. Associate A reconciles 30 entries per hour and Associate B reconciles 50 entries per hour. How long will they take together?",
    "5 hours", "8 hours", "6 hours", "7.5 hours", "C"
  ]
];

const SET_4_VERBAL: RawRow[] = [
  [
    "Choose the grammatically correct sentence for a voucher narration policy:",
    "Clear narrations helps auditors understand the purpose of every journal entry.",
    "Clear narrations help auditors understand the purpose of every journal entry.",
    "Clear narrations is helping auditors understand the purpose of every journal entry.",
    "Clear narrations has helped auditors understood the purpose of every journal entry.",
    "B"
  ],
  [
    "Select the right preposition: 'TDS must be deducted at source and deposited _____ the government within the prescribed due date.'",
    "onto", "among", "with", "across", "C"
  ],
  [
    "Choose the correct golden-rule wording used in standard accounting English:",
    "Debit expenses and losses, credit incomes and gains.",
    "Debit expenses and losses, credited incomes and gain.",
    "Debiting expense and loss, credits income and gains.",
    "Debits expenses and loss, credit incoming and gaining.",
    "A"
  ],
  [
    "Complete the sentence professionally: 'Although the Trial Balance was arithmetically balanced, two compensating errors _____ discovered during the ledger audit.'",
    "was", "were", "has been", "is", "B"
  ],
  [
    "Fill in the blank: 'Before printing the final tax invoices, use Print Preview to _____ that HSN codes and tax rates appear accurately.'",
    "verify", "verification", "verifying", "verified", "A"
  ],
  [
    "Which term describes an inventory item that sells very rarely over an extended accounting period?",
    "Fast-liquidating asset", "Accrued liability", "Prepaid revenue", "Slow-moving stock", "D"
  ],
  [
    "Identify the correct conditional sentence:",
    "If physical stock is lower than book stock, a shortage adjustment would have record yesterday.",
    "If physical stock is lower than book stock, the discrepancy must be investigated and recorded.",
    "If physical stock were lower than book stock, the discrepancy is investigate tomorrow.",
    "If physical stock was lower than book stock, the discrepancy will been recorded.",
    "B"
  ],
  [
    "Select the sentence with appropriate professional email phrasing for exporting reports:",
    "I have exported the Q3 GST reconciliation report to Excel and attached it for your review.",
    "Here is the Excel file I dumped out of Tally, check it yourself.",
    "I exported Q3 GST report and you better look at it fast.",
    "The Q3 GST report are exported in Excel by me for checking.",
    "A"
  ],
  [
    "Spot the error in the sentence: 'Neither the HSN classification / nor the SAC code / were entered / in the service master.'",
    "Neither the HSN classification", "nor the SAC code", "were entered", "in the service master", "C"
  ],
  [
    "Choose the best word to complete the compliance note: 'Maintaining accurate tax ledgers is essential for statutory _____.'",
    "complacent", "compliance", "compliant", "complying", "B"
  ]
];

const SET_4_PROFESSIONAL: RawRow[] = [
  ["Electricity bill paid in cash is recorded as:", "Electricity expense Dr, Cash Cr", "Cash Dr, Electricity Cr", "Sales Dr, Cash Cr", "Capital Dr, Bank Cr", "A"],
  ["Under FIFO, issues are generally valued using:", "The earliest available purchase costs first", "The latest sales price first", "The highest selling price only", "The average tax rate", "A"],
  ["A stock shortage occurs when:", "Physical stock is less than book stock", "Physical stock exceeds book stock", "Sales equal purchases", "Cash equals capital", "A"],
  ["A manufacturing journal may record:", "Consumption of raw materials and production of finished goods", "Only cash receipts", "Only salary deductions", "Only bank charges", "A"],
  ["TDS stands for:", "Tax Deducted at Source", "Total Debit Statement", "Tax Deposit Slip", "Trade Discount Summary", "A"],
  ["HSN is used to:", "Classify goods for taxation", "Identify employees", "Number bank cheques", "Measure stock weight", "A"],
  ["SAC is associated with classification of:", "Services", "Fixed assets only", "Employees", "Bank branches", "A"],
  ["A master in Tally refers to:", "Reusable setup information such as ledgers and stock items", "Only printed reports", "A bank cheque", "A physical warehouse only", "A"],
  ["The rule for a real account is:", "Debit what comes in, credit what goes out", "Debit the receiver, credit the giver", "Debit all expenses, credit all incomes", "Debit capital, credit assets", "A"],
  ["If total debits equal total credits, it proves that:", "The books are arithmetically balanced, but not necessarily error-free", "No errors of any kind exist", "All transactions are genuine", "There is no closing stock", "A"]
];

function buildCategoryQuestions(rows: RawRow[], category: string, setNumber: number) {
  return rows.map(([question_text, option_a, option_b, option_c, option_d, correct_answer]) => ({
    department: 'Non-IT',
    position: 'Tally',
    category,
    difficulty: 'Hard',
    type: 'MCQ',
    question_text,
    option_a,
    option_b,
    option_c,
    option_d,
    correct_answer,
    explanation: '',
    status: 'ACTIVE',
    set_number: setNumber
  }));
}

function buildFullSet(
  aptitude: RawRow[],
  verbal: RawRow[],
  professional: RawRow[],
  setNumber: number
) {
  return [
    ...buildCategoryQuestions(aptitude, 'Aptitude', setNumber),
    ...buildCategoryQuestions(verbal, 'English & Grammar', setNumber),
    ...buildCategoryQuestions(professional, 'Professional Knowledge', setNumber)
  ];
}

export const TALLY_QUESTIONS = [
  ...buildFullSet(SET_1_APTITUDE, SET_1_VERBAL, SET_1_PROFESSIONAL, 1),
  ...buildFullSet(SET_2_APTITUDE, SET_2_VERBAL, SET_2_PROFESSIONAL, 2),
  ...buildFullSet(SET_3_APTITUDE, SET_3_VERBAL, SET_3_PROFESSIONAL, 3),
  ...buildFullSet(SET_4_APTITUDE, SET_4_VERBAL, SET_4_PROFESSIONAL, 4)
];

export async function ensureTallySeeded(prisma: any): Promise<void> {
  try {
    const existingPos = await prisma.position.findUnique({
      where: { position_name: TALLY_POSITION.position_name }
    });

    if (!existingPos) {
      await prisma.position.create({ data: TALLY_POSITION });
    } else if (
      existingPos.department_type !== 'Non-IT' ||
      existingPos.status !== 'ACTIVE' ||
      existingPos.pass_mark === 25
    ) {
      await prisma.position.update({
        where: { id: existingPos.id },
        data: {
          department_type: 'Non-IT',
          status: 'ACTIVE',
          pass_mark: existingPos.pass_mark === 25 ? 15 : existingPos.pass_mark
        }
      });
    }

    const activeQuestions = await prisma.question.findMany({
      where: {
        position: 'Tally',
        status: 'ACTIVE',
        type: 'MCQ'
      }
    });

    const isProperlyFormatted =
      activeQuestions.length === 120 &&
      !activeQuestions.some((q: any) => String(q.question_text).includes("doesn't cause excess debits")) &&
      [1, 2, 3, 4].every(setNum => {
        const setQs = activeQuestions.filter((q: any) => q.set_number === setNum);
        const apt = setQs.filter((q: any) => q.category === 'Aptitude').length;
        const ver = setQs.filter((q: any) => q.category === 'English & Grammar').length;
        const pro = setQs.filter((q: any) => q.category === 'Professional Knowledge').length;
        return setQs.length === 30 && apt === 10 && ver === 10 && pro === 10;
      });

    if (isProperlyFormatted) return;

    if (typeof prisma.question.deleteMany === 'function') {
      try {
        await prisma.question.deleteMany({ where: { position: 'Tally' } });
      } catch {
        await prisma.question.updateMany({
          where: { position: 'Tally' },
          data: { status: 'INACTIVE' }
        });
      }
    } else {
      await prisma.question.updateMany({
        where: { position: 'Tally' },
        data: { status: 'INACTIVE' }
      });
    }

    await prisma.question.createMany({
      data: TALLY_QUESTIONS,
      skipDuplicates: true
    });
  } catch (err) {
    console.error('[TallySeed] Failed to seed Tally position/questions:', err);
  }
}
