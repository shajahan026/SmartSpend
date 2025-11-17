namespace SmartSpend.Api.Models
{
    public class Expense
    {
        public int ExpenseId { get; set; }
        public int UserId { get; set; } = 1;
        public decimal Amount { get; set; }
        public string Currency { get; set; } = "EUR";
        public DateTime ExpenseDate { get; set; } = DateTime.UtcNow;
        public string? Description { get; set; }
        public bool HasReceipt { get; set; } = false;
        public string? ReceiptPath { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
