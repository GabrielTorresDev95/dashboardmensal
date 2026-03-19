import fastapi
import fastapi.middleware.cors
from pydantic import BaseModel
from datetime import datetime
from typing import Optional
import uuid

app = fastapi.FastAPI()

app.add_middleware(
    fastapi.middleware.cors.CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modelos de dados
class Transaction(BaseModel):
    id: str
    description: str
    amount: float
    type: str  # "income" ou "expense"
    category: str
    date: str
    
class TransactionCreate(BaseModel):
    description: str
    amount: float
    type: str
    category: str
    date: Optional[str] = None

# Armazenamento em memória (em produção, use um banco de dados)
transactions: list[Transaction] = [
    # Dados de exemplo
    Transaction(id="1", description="Salário", amount=5000.00, type="income", category="Salário", date="2026-03-01"),
    Transaction(id="2", description="Freelance", amount=1500.00, type="income", category="Renda Extra", date="2026-03-05"),
    Transaction(id="3", description="Aluguel", amount=1200.00, type="expense", category="Moradia", date="2026-03-05"),
    Transaction(id="4", description="Supermercado", amount=650.00, type="expense", category="Alimentação", date="2026-03-10"),
    Transaction(id="5", description="Internet", amount=120.00, type="expense", category="Serviços", date="2026-03-10"),
    Transaction(id="6", description="Energia", amount=180.00, type="expense", category="Serviços", date="2026-03-12"),
    Transaction(id="7", description="Academia", amount=99.00, type="expense", category="Saúde", date="2026-03-15"),
    Transaction(id="8", description="Restaurante", amount=250.00, type="expense", category="Alimentação", date="2026-03-18"),
    Transaction(id="9", description="Transporte", amount=300.00, type="expense", category="Transporte", date="2026-03-20"),
    Transaction(id="10", description="Lazer", amount=200.00, type="expense", category="Lazer", date="2026-03-22"),
]

@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}

@app.get("/transactions")
async def get_transactions() -> list[Transaction]:
    return sorted(transactions, key=lambda x: x.date, reverse=True)

@app.post("/transactions")
async def create_transaction(transaction: TransactionCreate) -> Transaction:
    new_transaction = Transaction(
        id=str(uuid.uuid4()),
        description=transaction.description,
        amount=transaction.amount,
        type=transaction.type,
        category=transaction.category,
        date=transaction.date or datetime.now().strftime("%Y-%m-%d")
    )
    transactions.append(new_transaction)
    return new_transaction

@app.delete("/transactions/{transaction_id}")
async def delete_transaction(transaction_id: str) -> dict[str, str]:
    global transactions
    transactions = [t for t in transactions if t.id != transaction_id]
    return {"status": "deleted"}

@app.get("/summary")
async def get_summary() -> dict:
    total_income = sum(t.amount for t in transactions if t.type == "income")
    total_expense = sum(t.amount for t in transactions if t.type == "expense")
    balance = total_income - total_expense
    
    # Gastos por categoria
    expenses_by_category: dict[str, float] = {}
    for t in transactions:
        if t.type == "expense":
            if t.category in expenses_by_category:
                expenses_by_category[t.category] += t.amount
            else:
                expenses_by_category[t.category] = t.amount
    
    # Receitas por categoria
    income_by_category: dict[str, float] = {}
    for t in transactions:
        if t.type == "income":
            if t.category in income_by_category:
                income_by_category[t.category] += t.amount
            else:
                income_by_category[t.category] = t.amount
    
    return {
        "total_income": total_income,
        "total_expense": total_expense,
        "balance": balance,
        "expenses_by_category": expenses_by_category,
        "income_by_category": income_by_category,
        "transaction_count": len(transactions)
    }

@app.get("/categories")
async def get_categories() -> dict[str, list[str]]:
    return {
        "income": ["Salário", "Renda Extra", "Investimentos", "Outros"],
        "expense": ["Moradia", "Alimentação", "Transporte", "Serviços", "Saúde", "Lazer", "Educação", "Outros"]
    }
