using System.ComponentModel.DataAnnotations;

namespace InventoryService.Models
{
    public class Product
    {
        public Guid Id { get; set; }

        [Required]
        public string Name { get; set; }

        public string SKU { get; set; }

        public decimal Price { get; set; }

        public int Stock { get; set; }

        [Timestamp]
        public byte[] RowVersion { get; set; }
    }
}